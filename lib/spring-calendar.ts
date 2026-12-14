import { fridaySeries } from "@/content/fridays";
import { buildIcsCalendar, type IcsEvent } from "@/lib/ics";

export function springCalendar(sessionId: string | null, filename: string) {
  const sessions = [
    { ...fridaySeries.kickoff, kind: "roundtable" as const, speakerIds: [] as string[] },
    ...fridaySeries.sessions,
  ];
  const selected = sessionId ? sessions.filter((session) => session.id === sessionId) : sessions;
  if (!selected.length) return new Response("Session not found.", { status: 404 });
  const events: IcsEvent[] = selected.map((session) => {
    const [year, month, day] = session.date.split("-").map(Number);
    const names = session.speakerIds.map((id) => fridaySeries.speakers.find((speaker) => speaker.id === id)!.name);
    return {
      uid: `${session.date}-${session.kind}-0@aiincubator.uky.edu`,
      start: new Date(year, month - 1, day, 12, 0),
      end: new Date(year, month - 1, day, 12, 50),
      summary: session.title,
      description: [session.description, names.length ? "Speakers: " + names.join(", ") : "AI Incubator", "Topics are working summaries.", "Details: https://ukyincubator.com/fridays#" + session.id, "Get the Teams link by email: https://ukyincubator.com/fridays#join"].join("\n"),
      location: "Online on Microsoft Teams",
    };
  });
  return new Response(buildIcsCalendar(events), { headers: {
    "content-type": "text/calendar; charset=utf-8",
    "content-disposition": `attachment; filename="${filename}"`,
    "cache-control": "public, max-age=300",
  } });
}

