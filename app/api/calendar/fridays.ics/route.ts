import { springCalendar } from "@/lib/spring-calendar";

export const runtime = "nodejs";

// Retain existing calendar links without creating events for empty or skipped weeks.
export async function GET() {
  return springCalendar(null, "aiincubator-fridays.ics");
}
