import { fridaySeries, type FridaySpeaker } from "@/content/fridays";

export type StudioSpeaker = Pick<FridaySpeaker, "id" | "name" | "image">;
export type StudioFriday = typeof fridaySeries.kickoff & {
  shortTitle: string;
  speakers: StudioSpeaker[];
};

const people = new Map(fridaySeries.speakers.map(({ id, name, image }) => [id, { id, name, image }]));

export const studioFridays: StudioFriday[] = [
  { ...fridaySeries.kickoff, shortTitle: fridaySeries.kickoff.title, speakers: [] },
  ...fridaySeries.sessions.map(({ id, title, shortTitle, date, description, speakerIds }) => ({
    id, title, shortTitle, date, description,
    speakers: speakerIds.map((speakerId) => {
      const person = people.get(speakerId);
      if (!person) throw new Error("Unknown speaker on " + date + ": " + speakerId);
      return person;
    }),
  })),
];

const easternTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York", hourCycle: "h23",
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
});

// The noon session is still the featured date while the meeting is in progress.
export function nextFridayIndex(now: Date) {
  const parts = Object.fromEntries(easternTime.formatToParts(now).map(({ type, value }) => [type, value]));
  const today = [parts.year, parts.month, parts.day].join("-");
  const time = parts.hour + ":" + parts.minute;
  return studioFridays.findIndex(({ date }) => date > today || (date === today && time < "12:50"));
}
