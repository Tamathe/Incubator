import { NextResponse } from "next/server";
import { loadFridaySlots, springFridayPolicy } from "@/lib/friday-booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const slots = (await loadFridaySlots()).filter((slot) => springFridayPolicy(slot.date) === "open");
  return NextResponse.json(
    { slots },
    {
      headers: {
        "cache-control": "no-store",
      },
    },
  );
}
