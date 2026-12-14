import { describe, expect, it } from "vitest";
import { fridaySeries } from "@/content/fridays";
import { nextFridayIndex, studioFridays } from "./studio";

describe("Open Studio Fridays", () => {
  it("keeps each confirmed date and every portrait in speaker order", () => {
    expect(studioFridays.map((event) => event.id)).toEqual([
      fridaySeries.kickoff.id, ...fridaySeries.sessions.map((event) => event.id),
    ]);
    expect(studioFridays[0].speakers).toEqual([]);
    for (const session of fridaySeries.sessions) {
      const item = studioFridays.find((event) => event.id === session.id)!;
      expect(item.speakers.map(({ id }) => id)).toEqual(session.speakerIds);
      for (const person of item.speakers) {
        expect(person.image).toEqual(fridaySeries.speakers.find(({ id }) => id === person.id)?.image);
      }
    }
    expect(studioFridays.find((event) => event.date === "2027-02-26")?.speakers.map((p) => p.name))
      .toEqual(["Jon Bronner", "Ryan Hunton"]);
    expect(studioFridays.find((event) => event.date === "2027-04-16")?.speakers.map((p) => p.name))
      .toEqual(["Sarah Kercsmar", "Brittani Moberly", "Katherine Woods"]);
  });

  it.each([
    ["2026-12-14T12:00:00Z", "spring-kickoff"],
    ["2027-01-15T17:49:59Z", "spring-kickoff"],
    ["2027-01-15T17:50:00Z", "architecture-robotics"],
    ["2027-02-12T17:00:00Z", "alzheimers-research"],
    ["2027-03-19T16:00:00Z", "global-finance"],
    ["2027-04-16T16:49:59Z", "healthcare-leaders"],
    ["2027-04-16T16:50:00Z", undefined],
  ])("features the right Friday at %s, including breaks and daylight saving", (when, expected) => {
    expect(studioFridays[nextFridayIndex(new Date(when))]?.id).toEqual(expected);
  });
});
