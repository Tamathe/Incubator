"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { StudioFriday } from "@/lib/studio";
import Link from "next/link";
import SpeakerPortraits from "./SpeakerPortraits";
import styles from "./Studio.module.css";

const names = new Intl.ListFormat("en-US");
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", timeZone: "UTC" });
const longDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function dateText(event: StudioFriday, full = false) {
  return (full ? longDate : shortDate).format(new Date(event.date + "T12:00:00Z"));
}

function byline(event: StudioFriday) {
  return names.format(event.speakers.map((person) => person.name)) || "AI Incubator";
}

type Props = {
  events: StudioFriday[];
  nextIndex: number;
  children: ReactNode;
};

export default function OpenStudio({ events, nextIndex, children }: Props) {
  const next = events[nextIndex];
  const highlights = events.slice(Math.max(0, nextIndex)).filter((item) => item.speakers.length).slice(0, 3);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const listScroll = useRef(0);
  const [panel, setPanel] = useState<"list" | StudioFriday | null>(null);
  const selected = panel && panel !== "list" ? panel : null;

  useEffect(() => {
    const node = dialog.current;
    if (!node || !panel) return;
    if (!node.open) node.showModal();
    heading.current?.focus({ preventScroll: true });
    node.scrollTop = panel === "list" ? listScroll.current : 0;
  }, [panel]);

  // Leave real links available before hydration and for opening a new tab.
  function open(e: MouseEvent<HTMLAnchorElement>, destination: "list" | StudioFriday) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || !dialog.current?.showModal) return;
    e.preventDefault();
    listScroll.current = 0;
    setPanel(destination);
  }

  return (
    <>
      <header className={"studio-shell " + styles.intro} id="about">
        <div className={styles.copy}>
          <p className={styles.kicker}>AI Incubator <span>/</span> Lexington, Kentucky</p>
          <h1>Learn AI by working on something real.</h1>
          <p className={styles.lead}>
            On Fridays, UK students, faculty and staff show each other what they’re trying and where they got stuck. You’re welcome to just listen.
          </p>
          {next && (
            <div className={styles.next}>
              <time className={styles.kicker} dateTime={next.date}>{dateText(next, true)} · Noon–12:50 ET · Teams</time>
              <strong>{next.shortTitle}</strong>
            </div>
          )}
          <div className={styles.actions}>
            {next ? (
              <a className={styles.primary} href={"/fridays#" + next.id} aria-haspopup="dialog" onClick={(e) => open(e, next)}>
                {next.speakers.length ? "See the next Friday" : "See the kickoff"}
              </a>
            ) : <a className={styles.primary} href="#join">Get new dates</a>}
            <Link className={styles.link} href="/fridays#schedule"
              aria-haspopup="dialog" onClick={(e) => open(e, "list")}>
              Spring schedule
            </Link>
          </div>
        </div>
        {children}
      </header>

      <section className={"studio-shell " + styles.guests} id="fridays" aria-labelledby="studio-guests">
        <div className={styles.topline}>
          <h2 id="studio-guests">{next ? "Who’s coming this spring" : "Spring conversations"}</h2>
          <Link href="/fridays#schedule" className={styles.link}
            aria-haspopup="dialog" onClick={(e) => open(e, "list")}>
            Full lineup <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={styles.highlights}>
          {highlights.map((event) => (
            <a key={event.id} href={"/fridays#" + event.id} aria-haspopup="dialog" onClick={(e) => open(e, event)}>
              <SpeakerPortraits people={event.speakers} size="feature" />
              <span>
                <time className={styles.kicker} dateTime={event.date}>{dateText(event)}</time>
                <strong>{event.shortTitle}</strong>
                <span className={styles.names}>{byline(event)}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <dialog className={styles.picker} ref={dialog} aria-labelledby="studio-panel-title" onClose={() => setPanel(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className={styles.bar}>
          <span className={styles.kicker}>AI Incubator <span>/</span> Spring 2027</span>
          <button type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        </div>
        <div className={styles.sheet}>
          <p className={styles.kicker}>{selected ? dateText(selected, true) : "Spring 2027"} · Microsoft Teams</p>
          <h2 id="studio-panel-title" tabIndex={-1} ref={heading}>{selected?.title ?? "Pick a Friday."}</h2>
          {selected ? (
            <>
              <SpeakerPortraits people={selected.speakers} size="detail" />
              <p><strong>{byline(selected)}</strong><br />Noon to 12:50 p.m. Eastern</p>
              <p>{selected.description}</p>
              <div className={styles.actions}>
                {next && selected.date >= next.date && (
                  <a className={styles.primary} href={"/api/calendar/spring-2027.ics?session=" + selected.id}>Add to calendar</a>
                )}
                <a className={styles.link} href={"/fridays#" + selected.id}>
                  {selected.speakers.length > 1 ? "Meet the speakers" : selected.speakers.length ? "Meet the speaker" : "Kickoff details"}
                </a>
                <a className={styles.link} href="/fridays#join">How to join</a>
              </div>
              <button className={styles.back} type="button" onClick={() => setPanel("list")}>← All Fridays</button>
            </>
          ) : (
            <>
              <p>Noon to 12:50 p.m. Eastern. Come for one conversation or come back every week.</p>
              <p className={styles.note}>Booked dates only. Topics are working summaries. Select a date for details.</p>
              {events.map((event) => (
                <button key={event.id} type="button" className={styles.row} data-session={event.id}
                  onClick={() => { listScroll.current = dialog.current?.scrollTop ?? 0; setPanel(event); }}>
                  <time className={styles.kicker} dateTime={event.date}>{dateText(event)}</time>
                  <SpeakerPortraits people={event.speakers} />
                  <span className={styles.summary}><strong>{event.shortTitle}</strong><small>{byline(event)}</small></span>
                </button>
              ))}
              <div className={styles.actions}>
                <a href="/fridays#schedule" className={styles.link}>Explore speaker profiles</a>
                <a href="/api/calendar/spring-2027.ics" className={styles.link}>Download spring dates</a>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
