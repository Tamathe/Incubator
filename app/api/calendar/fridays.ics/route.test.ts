import { expect, it } from "vitest";
import { fridaySeries } from "@/content/fridays";
import { GET } from "./route";

it("keeps the existing calendar URL aligned with every confirmed spring date", async () => {
  const response = await GET();
  expect(response.headers.get("content-type")).toContain("text/calendar");
  expect(response.headers.get("content-disposition")).toBe('attachment; filename="aiincubator-fridays.ics"');
  const ics = await response.text();
  const dates = [{ ...fridaySeries.kickoff, kind: "roundtable" }, ...fridaySeries.sessions];
  expect(dates).toHaveLength(11);
  expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(dates.length);
  for (const event of dates) {
    expect(ics).toContain("DTSTART;TZID=America/New_York:" + event.date.replaceAll("-", "") + "T120000");
    expect(ics).toContain("UID:" + event.date + "-" + event.kind + "-0@aiincubator.uky.edu");
  }
  expect(ics).not.toMatch(/20261225T|20270326T|20270423T/);
});
