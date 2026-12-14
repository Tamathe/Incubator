"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import type { FridayCategory, FridaySeriesSession, FridaySpeaker } from "@/content/fridays";
import styles from "./page.module.css";

const categories: FridayCategory[] = ["Design", "Science", "Health", "Education", "Business", "Community"];
function dateLabel(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
}

export default function SeriesLineup({ sessions, speakers }: {
  sessions: FridaySeriesSession[];
  speakers: FridaySpeaker[];
}) {
  const [category, setCategory] = useState<FridayCategory | "All">("All");
  const [query, setQuery] = useState("");
  const byId = new Map(speakers.map((speaker) => [speaker.id, speaker]));
  const filtered = sessions.filter((session) => {
    const people = session.speakerIds.map((id) => byId.get(id)!);
    const haystack = [session.title, session.shortTitle, session.topic, session.description, ...people.map((p) => p.name + " " + p.affiliation)].join(" ").toLowerCase();
    return (category === "All" || session.categories.includes(category)) && haystack.includes(query.trim().toLowerCase());
  });
  function reset() { setCategory("All"); setQuery(""); }
  // A direct session link still works after a visitor has narrowed the list.
  useEffect(() => {
    function showLinkedSession() {
      const id = window.location.hash.slice(1);
      if (sessions.some((s) => s.id === id) && !document.getElementById(id)) {
        reset();
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      }
    }
    window.addEventListener("hashchange", showLinkedSession);
    return () => window.removeEventListener("hashchange", showLinkedSession);
  }, [sessions]);

  return (
    <section className={styles.lineup} id="schedule" aria-labelledby="lineup-title">
      <div className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>The spring lineup</p><h2 id="lineup-title">Pick a Friday.</h2></div>
        <p>Come for one conversation or come back every week.</p>
      </div>
      <div className={styles.exploreControls}>
        <div className={styles.filters} role="group" aria-label="Filter sessions by field">
          {(["All", ...categories] as const).map((value) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{value === "All" ? "All fields" : value}</button>)}
        </div>
        <label className={styles.search}><span className="sr-only">Search speakers or topics</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search speakers or topics" /></label>
      </div>
      <div className={styles.lineupMeta}>
        <p role="status" aria-live="polite">{filtered.length} of {sessions.length} speaker sessions</p>
        <p>Topics are working summaries. Final titles and formats may change.</p>
      </div>
      {filtered.length === 0 && <div className={styles.empty}><h3>No conversations match that search.</h3><p>Try a speaker's name or explore all fields.</p><button className={styles.secondaryButton} type="button" onClick={reset}>Show all sessions</button></div>}
      <div>
        {filtered.map((session) => <article className={styles.session} id={session.id} key={session.id} aria-labelledby={session.id + "-title"}>
          <div className={styles.dateColumn}><time dateTime={session.date}><span>{dateLabel(session.date, { month: "short" })}</span><strong>{dateLabel(session.date, { day: "2-digit" })}</strong><span>Friday, 2027</span></time><span className={styles.sessionTime}>Noon-12:50<br /> Eastern</span><a href={"/api/calendar/spring-2027.ics?session=" + session.id} className={styles.calendarLink}>Add to calendar<span className="sr-only">: {session.title}</span></a></div>
          <div className={styles.sessionBody}>
            <p className={styles.topic}>{session.shortTitle}</p>
            <h3 id={session.id + "-title"}>{session.title}</h3>
            <p className={styles.sessionDescription}>{session.description}</p>
            <div className={styles.profiles} data-count={session.speakerIds.length}
              style={{ "--speakers": session.speakerIds.length } as CSSProperties}>
              {session.speakerIds.map((id) => { const speaker = byId.get(id)!; return <section className={styles.profile} key={id} aria-labelledby={session.id + "-" + id + "-name"}>
                <Image src={speaker.image} alt={speaker.name} width={560} height={560} sizes="(max-width: 600px) 45vw, (max-width: 900px) 220px, 250px" className={styles.portrait} />
                <div className={styles.profileText}><h4 id={session.id + "-" + id + "-name"}>{speaker.name}</h4><p className={styles.role}>{speaker.role}</p><p className={styles.affiliation}>{speaker.affiliation}</p><p className={styles.bio}>{speaker.bio}</p><ul className={styles.workLinks} aria-label={"Explore " + speaker.name + "'s work"}>{speaker.links.map((link) => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul></div>
              </section>; })}
            </div>
          </div>
        </article>)}
      </div>
    </section>
  );
}
