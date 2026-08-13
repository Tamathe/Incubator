import { describe, expect, it } from "vitest";
import { recentAttendanceCutoff } from "./recent-attendance";

describe("recentAttendanceCutoff", () => {
  it("uses a rolling two-calendar-month window", () => {
    expect(
      recentAttendanceCutoff(new Date("2026-08-13T12:00:00.000Z")).toISOString(),
    ).toBe("2026-06-13T12:00:00.000Z");
  });
});
