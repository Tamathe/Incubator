import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fridaySeries } from "@/content/fridays";
import { GET } from "./route";

const request = (suffix = "") => new Request("https://ukyincubator.com/api/calendar/spring-2027.ics" + suffix);
const unfold = (text: string) => text.replace(/\r\n /g, "");

describe("spring 2027 speaker calendar", () => {
  it("exports only the ten booked speaker sessions and kickoff", async () => {
    const response = await GET(request());
    const raw = await response.text();
    const text = unfold(raw);
    expect(response.status).toBe(200);
    for (const line of raw.split("\r\n")) {
      expect(Buffer.byteLength(line, "utf8")).toBeLessThanOrEqual(75);
    }
    expect(response.headers.get("content-type")).toContain("text/calendar");
    expect(text.match(/BEGIN:VEVENT/g)).toHaveLength(11);
    expect(text).toContain("20270115T120000");
    expect(text).not.toMatch(/20270326T|20270423T|20270212T|20270319T/);
    expect(text).toContain("https://ukyincubator.com/fridays#join");
    expect(text).not.toMatch(/https?:\/\/teams\./);
    expect(text).toContain("Sarah Kercsmar");
    expect(text).toContain("Brittani Moberly");
    expect(text).toContain("Katherine Woods");
  });
  it.each([["architecture-robotics", "20270122"], ["healthcare-leaders", "20270416"]])("keeps noon Eastern and 50 minutes across DST for %s", async (id, date) => {
    const text = unfold(await (await GET(request("?session=" + id))).text());
    expect(text.match(/BEGIN:VEVENT/g)).toHaveLength(1);
    expect(text).toContain("TZID:America/New_York");
    expect(text).toContain("DTSTART;TZID=America/New_York:" + date + "T120000");
    expect(text).toContain("DTEND;TZID=America/New_York:" + date + "T125000");
    expect(text).toContain("https://ukyincubator.com/fridays#" + id);
  });
  it("rejects unknown session IDs without reflecting input into headers", async () => {
    const response = await GET(request("?session=unannounced-session"));
    expect(response.status).toBe(404);
    expect(response.headers.get("content-disposition")).toBeNull();
  });
  it("keeps portraits, speaker references, dates and source links valid", () => {
    const ids = fridaySeries.speakers.map((s) => s.id);
    expect(new Set(ids).size).toBe(13);
    expect(new Set(fridaySeries.sessions.map((s) => s.id)).size).toBe(10);
    expect(new Set(fridaySeries.sessions.map((s) => s.date)).size).toBe(10);
    expect(fridaySeries.sessions.map((s) => s.date)).toEqual(fridaySeries.sessions.map((s) => s.date).sort());
    expect(new Set(fridaySeries.sessions.flatMap((s) => s.speakerIds))).toEqual(new Set(ids));
    for (const session of fridaySeries.sessions) {
      expect(new Date(session.date + "T12:00:00Z").getUTCDay()).toBe(5);
      expect(session.categories.length).toBeGreaterThan(0);
      for (const id of session.speakerIds) expect(ids).toContain(id);
    }
    for (const speaker of fridaySeries.speakers) {
      expect(existsSync(join(process.cwd(), "public", speaker.image))).toBe(true);
      expect(speaker.links.length).toBeGreaterThan(0);
      for (const link of speaker.links) expect(new URL(link.href).protocol).toBe("https:");
    }
  });
});

