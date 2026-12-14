// Standalone ICS format and download helpers for the public calendar and signup.
export interface IcsEvent {
  /** Stable identifier, e.g. "2026-05-29-pitch-0@aiincubator.uky.edu". */
  uid: string;
  start: Date;
  end: Date;
  summary: string;
  description?: string;
  location?: string;
}

/** Escape a text field per RFC 5545 §3.3.11. */
function escapeIcsText(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Fold a content line to 75 octets per RFC 5545 §3.1. Subsequent lines start
 * with a single space. Lines are joined with CRLF.
 */
function foldLine(line: string): string {
  const encoder = new TextEncoder();
  const chunks: string[] = [];
  let current = "";
  let length = 0;
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    if (length + bytes > 75) {
      chunks.push(current);
      current = " ";
      length = 1;
    }
    current += character;
    length += bytes;
  }
  chunks.push(current);
  return chunks.join("\r\n");
}

/** Format a Date as a TZID-local string: 20260529T120000 */
function fmtLocal(d: Date): string {
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${y}${mo}${da}T${h}${mi}${s}`;
}

/** Format a Date as a UTC stamp: 20260526T143015Z */
function fmtUtc(d: Date): string {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

const VTIMEZONE_NY = [
  "BEGIN:VTIMEZONE",
  "TZID:America/New_York",
  "BEGIN:STANDARD",
  "DTSTART:19701101T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
  "TZOFFSETFROM:-0400",
  "TZOFFSETTO:-0500",
  "TZNAME:EST",
  "END:STANDARD",
  "BEGIN:DAYLIGHT",
  "DTSTART:19700308T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
  "TZOFFSETFROM:-0500",
  "TZOFFSETTO:-0400",
  "TZNAME:EDT",
  "END:DAYLIGHT",
  "END:VTIMEZONE",
].join("\r\n");

function serializeVevent(e: IcsEvent, stamp: Date): string {
  const lines = [
    "BEGIN:VEVENT",
    `UID:${e.uid}`,
    `DTSTAMP:${fmtUtc(stamp)}`,
    `DTSTART;TZID=America/New_York:${fmtLocal(e.start)}`,
    `DTEND;TZID=America/New_York:${fmtLocal(e.end)}`,
    `SUMMARY:${escapeIcsText(e.summary)}`,
  ];
  if (e.description) lines.push(`DESCRIPTION:${escapeIcsText(e.description)}`);
  if (e.location) lines.push(`LOCATION:${escapeIcsText(e.location)}`);
  lines.push("END:VEVENT");
  return lines.map(foldLine).join("\r\n");
}

function wrapVcalendar(body: string): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AI Incubator UK//Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    VTIMEZONE_NY,
    body,
    "END:VCALENDAR",
  ].join("\r\n");
}

/** Returns a full VCALENDAR string containing one VEVENT. */
export function buildIcsEvent(e: IcsEvent): string {
  return wrapVcalendar(serializeVevent(e, new Date()));
}

/** Returns a full VCALENDAR string containing N VEVENTs. */
export function buildIcsCalendar(events: IcsEvent[]): string {
  const stamp = new Date();
  const body = events.map((e) => serializeVevent(e, stamp)).join("\r\n");
  return wrapVcalendar(body);
}

/** Trigger a browser download of `.ics` data for a client. */
export function downloadIcs(filename: string, contents: string): void {
  if (typeof window === "undefined") return;
  const blob = new Blob([contents], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
