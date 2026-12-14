import { springCalendar } from "@/lib/spring-calendar";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("session");
  return springCalendar(id, "ai-incubator-" + (id ?? "spring-2027") + ".ics");
}
