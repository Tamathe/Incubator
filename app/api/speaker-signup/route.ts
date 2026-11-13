import { NextResponse } from "next/server";
import { z } from "zod";
import {
  bookingDateFromIso, loadFridaySlots, springFridayPolicy, validateBookableFriday,
} from "@/lib/friday-booking";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const signup = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().toLowerCase().email().max(254),
  topic: z.string().trim().min(1).max(300),
}).strict();

function reply(data: object, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  try {
    const slots = await loadFridaySlots(new Date(), undefined, true);
    return reply({ dates: slots.filter(s => springFridayPolicy(s.date) === "open" && s.state === "available").map(s => s.date) });
  } catch {
    return reply({ error: "We couldn’t load the open Fridays. Please try again." }, 503);
  }
}

export async function POST(request: Request) {
  if (!checkRateLimit("speaker-signup:" + getClientIp(request), { max: 10, windowMs: 600_000 })) {
    return reply({ error: "Too many attempts. Please try again in a few minutes." }, 429);
  }
  const data = signup.safeParse(await request.json().catch(() => null));
  if (!data.success) return reply({ error: "Choose a Friday and enter your name, email and talk topic." }, 400);
  const { date, name, email, topic } = data.data;
  if (springFridayPolicy(date) !== "open" || validateBookableFriday(date)) {
    return reply({ error: "This Friday is no longer available. Please choose another." }, 409);
  }
  if (!process.env.DATABASE_URL) return reply({ error: "Signup is temporarily unavailable. Please try again." }, 503);
  const day = bookingDateFromIso(date);
  try {
    const { prisma } = await import("@/lib/prisma");
    const now = new Date();
    // The same unique scheduledFriday used by pitches and the admin calendar
    // makes a simultaneous second claim fail, regardless of the entry point.
    await prisma.$transaction(async tx => {
      await tx.pitch.updateMany({
        where: { scheduledFriday: day, bookingStatus: "requested", bookingHoldUntil: { lte: now } },
        data: { scheduledFriday: null, bookingStatus: "expired", bookingHoldUntil: null },
      });
      await tx.pitch.create({ data: {
        submitterName: name, submitterEmail: email, problem: topic, affected: "AI Incubator audience",
        firstBuild: "", preferredFriday: day, scheduledFriday: day,
        bookingStatus: "confirmed", status: "accepted", reviewedAt: now,
      } });
    });
    return reply({ date }, 201);
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      // A matching retry can safely recover a confirmation after a lost response.
      try {
        const { prisma } = await import("@/lib/prisma");
        const existing = await prisma.pitch.findFirst({ where: {
          scheduledFriday: day, submitterEmail: email, submitterName: name,
          problem: topic, bookingStatus: "confirmed",
        }, select: { id: true } });
        if (existing) return reply({ date });
      } catch {
        return reply({ error: "We couldn’t verify the reservation. Please try again." }, 503);
      }
      return reply({ error: "Someone has already reserved that Friday. Please choose another." }, 409);
    }
    return reply({ error: "We couldn’t save your reservation. Please try again." }, 503);
  }
}
