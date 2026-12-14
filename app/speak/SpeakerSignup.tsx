"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buildIcsCalendar, downloadIcs } from "@/lib/ics";
import styles from "./speaker.module.css";

const month = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "long" });
const fullDate = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "long", day: "numeric", weekday: "long" });
const asDate = (date: string) => new Date(date + "T12:00:00Z");
const endpoint = "/api/speaker-signup";

export default function SpeakerSignup() {
  const [dates, setDates] = useState<string[] | null>(null);
  const [date, setDate] = useState("");
  const [notice, setNotice] = useState("");
  const [loadError, setLoadError] = useState(false);
  const [pending, setPending] = useState(false);
  const [booked, setBooked] = useState("");
  const [reload, setReload] = useState(0);
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      setLoadError(false);
      try {
        const response = await fetch(endpoint, { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error();
        const result: { dates: string[] } = await response.json();
        setDates(result.dates);
        setDate(current => result.dates.includes(current) ? current : "");
      } catch {
        if (!controller.signal.aborted) { setLoadError(true); setDates(null); }
      }
    }
    void refresh();
    return () => controller.abort();
  }, [reload]);

  useEffect(() => { if (booked) confirmation.current?.focus(); }, [booked]);

  async function reserve(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !date) return;
    const form = new FormData(event.currentTarget);
    setPending(true); setNotice("");
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, name: form.get("name"), email: form.get("email"), topic: form.get("topic") }) });
      const result = await response.json();
      if (response.ok) setBooked(result.date);
      else {
        setNotice(result.error || "Please try again.");
        if (response.status === 409) { setDate(""); setReload(n => n + 1); }
      }
    } catch { setNotice("We couldn’t verify your reservation. Try again with the same details."); }
    finally { setPending(false); }
  }

  if (booked) {
    const label = fullDate.format(asDate(booked));
    function addToCalendar() {
      const start = new Date(booked + "T12:00:00");
      const end = new Date(booked + "T12:50:00");
      downloadIcs("UK-AI-Incubator-" + booked + ".ics", buildIcsCalendar([{
        uid: "speaker-" + booked + "@ukyincubator.com", start, end, summary: "Speak at the UK AI Incubator",
        location: "Microsoft Teams", description: "Spring 2027 speaker session. Contact Tama.The@uky.edu for meeting details or schedule changes.",
      }]));
    }
    return <section className={styles.confirm}><h2 tabIndex={-1} ref={confirmation}>Your Friday is reserved.</h2>
      <p><strong>{label}, 2027</strong><br />Noon–12:50 p.m. Eastern · Microsoft Teams</p>
      <button className="btn primary" onClick={addToCalendar}>Add to my calendar</button>
      <p>For the Teams link or a date change, email <a href="mailto:Tama.The@uky.edu">Tama Thé</a>.</p>
    </section>;
  }

  const months = new Map<string, string[]>();
  for (const option of dates ?? []) {
    const key = month.format(asDate(option));
    months.set(key, [...(months.get(key) ?? []), option]);
  }
  return <form onSubmit={reserve} className={styles.form}>
    <fieldset disabled={pending} className={styles.options}><legend>Open Fridays</legend>
      {loadError ? <p role="alert">Availability couldn’t load. <button type="button" className="btn" onClick={() => setReload(n => n + 1)}>Try again</button></p>
        : dates === null ? <p role="status">Loading open dates…</p>
        : dates.length === 0 ? <p>All speaker slots are filled or have passed. <a href="mailto:Tama.The@uky.edu">Contact Tama</a> about another opportunity.</p>
        : Array.from(months, ([label, options]) => <div key={label} className={styles.month}>
          <h3>{label}</h3><div className={styles.days}>{options.map(option => <label key={option} className={styles.day}>
            <input aria-label={fullDate.format(asDate(option))} type="radio" name="date" value={option}
              checked={date === option} required onChange={() => { setDate(option); setNotice(""); }} />
            <span>Fri {Number(option.slice(-2))}</span>
          </label>)}</div>
        </div>)}
    </fieldset>
    <fieldset disabled={pending} hidden={!dates?.length} className={styles.details}><legend>Speaker details</legend>
      <label>Your name<input name="name" autoComplete="name" maxLength={200} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label className={styles.wide}>Working talk topic<input name="topic" maxLength={300} required /></label>
      <p className={styles.wide}>Your name, email and topic go to the organizers. Please leave out confidential information.</p>
      {notice && <p role="alert" className={styles.wide}>{notice}</p>}
      <button className="btn primary" type="submit" disabled={!date || pending}>{pending ? "Reserving…" : date ? "Reserve " + fullDate.format(asDate(date)) : "Reserve my Friday"}</button>
    </fieldset>
  </form>;
}
