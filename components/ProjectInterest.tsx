"use client";

import { useState, type FormEvent } from "react";
import styles from "./ProjectInterest.module.css";

export default function ProjectInterest({ projectName }: { projectName?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "failed">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    const problem = String(form.get("problem") ?? "").trim();
    if (!problem) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/pitch", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          submitterName: form.get("name"), submitterEmail: form.get("email"),
          problem, affected: projectName ? "Project inquiry: " + projectName : "General Incubator question",
          website: form.get("website"),
        }),
      });
      setStatus(response.ok ? "saved" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "saved") return (
    <p role="status">Thanks. The organizers have your question. No meeting date or project role has been reserved.</p>
  );
  return (
    <form className={styles.form} onSubmit={submit}>
      <label>Your name<input required name="name" autoComplete="name" pattern=".*\S.*" maxLength={200} /></label>
      <label>Email<input required name="email" type="email" autoComplete="email" maxLength={254} /></label>
      <input name="website" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label htmlFor="pitch-problem">What would you like to ask or try?
        <textarea id="pitch-problem" name="problem" rows={4} required maxLength={2000}
          defaultValue={projectName ? "I’d like to ask about " + projectName + ". " : ""}
          onInput={(event) => event.currentTarget.setCustomValidity(event.currentTarget.value.trim() ? "" : "Please enter a question.")} />
      </label>
      <p>Leave out patient details and confidential material. <a href="/privacy">Privacy and contact</a></p>
      <button className="studio-button studio-button-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send question"}
      </button>
      {status === "failed" && <p role="alert">We couldn’t save your question. Try again or <a href="mailto:incubator@uky.edu">email the organizers</a>.</p>}
    </form>
  );
}
