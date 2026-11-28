import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "./route";
import { SPRING_SPEAKER_DATES } from "@/lib/friday-booking";

const pitch = vi.hoisted(() => ({
  findMany: vi.fn(), findFirst: vi.fn(), create: vi.fn(), updateMany: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: { pitch, $transaction: (run: (tx: { pitch: typeof pitch }) => unknown) => run({ pitch }) },
}));
vi.mock("@/lib/rate-limit", () => ({ checkRateLimit: () => true, getClientIp: () => "test" }));

const speaker = { date: "2027-03-05", name: "Test Speaker", email: "test@example.org", topic: "An AI project" };
function reserve(data: typeof speaker) {
  return POST(new Request("http://localhost/api/speaker-signup", { method: "POST", body: JSON.stringify(data) }));
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-13T14:00:00Z"));
  vi.stubEnv("DATABASE_URL", "postgresql://localhost/test");
  vi.resetAllMocks();
  pitch.findMany.mockResolvedValue([]);
});
afterEach(() => { vi.unstubAllEnvs(); vi.useRealTimers(); });

describe("public spring speaker signup", () => {
  it("lists the seven open dates and excludes the six published sessions", async () => {
    expect(await (await GET()).json()).toEqual({ dates: SPRING_SPEAKER_DATES.slice(5).filter(date => date !== "2027-03-12") });
    expect(SPRING_SPEAKER_DATES).toHaveLength(13);
  });
  it("removes only the held or confirmed date, including across the project's other entry points", async () => {
    pitch.findMany.mockResolvedValue([
      { scheduledFriday: new Date("2027-03-26"), bookingStatus: "confirmed", bookingHoldUntil: null },
      { scheduledFriday: new Date("2027-02-26"), bookingStatus: "requested", bookingHoldUntil: new Date("2026-11-20") },
    ]);
    expect(await (await GET()).json()).toEqual({ dates: SPRING_SPEAKER_DATES.slice(6).filter(date => !["2027-03-12", "2027-03-26"].includes(date)) });
  });
  it("never advertises availability on storage failure", async () => {
    pitch.findMany.mockRejectedValue(new Error("private error"));
    const res = await GET();
    expect(res.status).toBe(503);
    expect(JSON.stringify(await res.json())).not.toContain("private error");
  });
  it("confirms any eligible Friday including the first Friday, releasing only its expired hold", async () => {
    expect((await reserve(speaker)).status).toBe(201);
    const day = new Date(speaker.date);
    expect(pitch.updateMany.mock.calls[0][0].where).toMatchObject({ scheduledFriday: day, bookingStatus: "requested" });
    expect(pitch.create.mock.calls[0][0].data).toMatchObject({ scheduledFriday: day, bookingStatus: "confirmed", submitterEmail: speaker.email });
  });
  it("protects a claimed Friday and recovers an identical retried submission", async () => {
    pitch.create.mockRejectedValue({ code: "P2002" });
    pitch.findFirst.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: "example" });
    expect((await reserve(speaker)).status).toBe(409);
    expect((await reserve(speaker)).status).toBe(200);
    expect(pitch.findFirst.mock.calls[0][0].where).toMatchObject({ scheduledFriday: new Date(speaker.date), submitterEmail: speaker.email, problem: speaker.topic });
  });
  it.each(["2027-01-15", "2027-01-22", "2027-01-29", "2027-02-05", "2027-02-19", "2027-03-12"])("protects published session %s", async date => {
    expect((await reserve({ ...speaker, date })).status).toBe(409);
    expect(pitch.create).not.toHaveBeenCalled();
  });
  it.each(["2027-01-08", "2027-02-12", "2027-03-19", "2027-04-30", "2027-05-07"])("rejects excluded Friday %s", async date => {
    expect((await reserve({ ...speaker, date })).status).toBe(409);
    expect(pitch.create).not.toHaveBeenCalled();
  });
  it("validates contact details and closes past sessions at noon Eastern", async () => {
    expect((await reserve({ ...speaker, email: "invalid" })).status).toBe(400);
    vi.setSystemTime(new Date("2027-03-05T17:00:00Z"));
    expect((await reserve(speaker)).status).toBe(409);
    expect(pitch.create).not.toHaveBeenCalled();
  });
});

