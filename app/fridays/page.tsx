import type { Metadata } from "next";
import SpeakerPortraits from "@/components/studio/SpeakerPortraits";
import { studioFridays } from "@/lib/studio";
import Footer from "@/components/Footer";
import JoinIncubator from "@/components/JoinIncubator";
import Nav from "@/components/Nav";
import ProjectInterest from "@/components/ProjectInterest";
import { projectQuestions } from "@/content/project-questions";
import { fridaySeries } from "@/content/fridays";
import SeriesLineup from "./SeriesLineup";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";
const description = "Meet the AI@UK Incubator's spring 2027 speakers. Explore AI in architecture, science, healthcare, social work, finance, and education. Fridays, noon–12:50 p.m. Eastern.";
export const metadata: Metadata = {
  title: "Spring 2027 Friday Speaker Series · AI Incubator", description,
  alternates: { canonical: "/fridays" },
  openGraph: { title: "Who's using AI at UK? Spring 2027 Fridays", description, type: "website", url: "/fridays", images: [{ url: "/speakers/spring-2027/series-social.jpg", width: 1200, height: 1200, alt: "AI Incubator Spring 2027 speaker series" }] },
  twitter: { card: "summary_large_image", title: "Who's using AI at UK? Spring 2027 Fridays", description, images: ["/speakers/spring-2027/series-social.jpg"] },
};
type FridaysPageProps = { searchParams: Promise<{ project?: string | string[] }> };
export default async function FridaysPage({ searchParams }: FridaysPageProps) {
  const query = await searchParams;
  const projectId = Array.isArray(query.project) ? query.project[0] : query.project;
  const project = projectId ? projectQuestions.find((item) => item.id === projectId) : undefined;
  return (
    <>
      <Nav active="fridays" />
      <main className={`community-page ${styles.page}`}>
        <header className={`container ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>AI@UK Incubator / Spring 2027</p>
            <h1>Who’s using AI<br /><span>at UK?</span></h1>
            <p className={styles.heroLead}>Where would an architect overrule AI? How does a professor use it to practice a hard conversation? Spend a Friday with the people trying it across campus.</p>
            <div className={styles.heroActions}><a className={styles.primaryButton} href="#schedule">Explore the speakers</a><a className={styles.secondaryButton} href="#join">Join the conversation</a></div>
            <p className={styles.welcome}>No AI or coding experience needed. You’re welcome to just listen.</p>
          </div>
          <div className={styles.heroPeople} aria-label="Meet the spring speakers">
            <div className={styles.portraitWall}>
              {studioFridays.filter((item) => item.speakers.length).map((event, i) => (
                <a key={event.id} href={"#" + event.id} style={{ gridColumn: "span " + event.speakers.length }}>
                  <SpeakerPortraits people={event.speakers} size="wall" priority={i < 4} />
                </a>
              ))}
              <div className={styles.wallCaption}>
                <strong>{fridaySeries.speakers.length} speakers</strong>
                <span>{fridaySeries.sessions.length} conversations</span>
              </div>
              <a className={styles.wallLink} href="#schedule" aria-label="See all dates">↓</a>
            </div>
            <p className={styles.wallNote}>Select a photo to meet the speakers.</p>
          </div>
        </header>
        <div className={styles.scheduleBand}><div className={`container ${styles.scheduleInner}`}><div><span>WHEN</span><strong>Fridays, noon–12:50 p.m.</strong><p>Eastern time · January–April 2027</p></div><div><span>WHERE</span><strong>Online on Microsoft Teams</strong><p>Presentations, demos & guided conversations</p></div><a className={styles.lightButton} href="/api/calendar/spring-2027.ics">Download spring dates</a></div></div>
        <div className="container">
          <section className={styles.kickoff} id="spring-kickoff" aria-labelledby="kickoff-title"><div className={styles.kickoffDate}><span>JAN</span><strong>15</strong></div><div><p className={styles.eyebrow}>Spring kickoff</p><h2 id="kickoff-title">{fridaySeries.kickoff.title}</h2><p>{fridaySeries.kickoff.description}</p></div><a className={styles.textLink} href="/api/calendar/spring-2027.ics?session=spring-kickoff">Save the kickoff</a></section>
          <SeriesLineup speakers={fridaySeries.speakers} sessions={fridaySeries.sessions} />
          <section className={styles.inviteSpeaker} id="propose"><div><p className={styles.eyebrow}>Speak on a Friday</p><h2>What are you trying?</h2><p>Share a project, walk us through a demo, or let us ask the questions. You don't need a polished talk.</p></div><a className={styles.secondaryButton} href="/speak">See open Fridays</a></section>
        </div>
        <section className={styles.joinSection} id="join" aria-labelledby="join-title"><div className={`container ${styles.joinGrid}`}><div><p className={styles.eyebrow}>Pull up a chair</p><h2 id="join-title">Your field belongs<br />in this conversation.</h2><p>Come for any session. Sign up for the Teams link and reminders, or ask for a one-time invitation.</p><a className={styles.textLink} href="mailto:incubator@uky.edu?subject=Friday%20meeting%20link">Ask for the meeting link<span className="sr-only"> (opens in a new tab)</span></a></div><div className={styles.signup}><h3>Stay in the loop.</h3><p>Get Friday reminders by email.</p><JoinIncubator /></div></div></section>
        <section className={`container ${styles.practical}`} aria-labelledby="practical-title"><div><p className={styles.eyebrow}>A few useful details</p><h2 id="practical-title">Come as you are.</h2></div><div className={styles.faq}><details><summary>Do I need to know anything about AI?</summary><p>No. The group brings together people with different backgrounds and levels of experience. Listening, asking questions, and making connections are all ways to participate.</p></details><details><summary>What does a Friday session feel like?</summary><p>We meet online for 50 minutes. A speaker may share a presentation, demonstrate something, or join a guided conversation. The format can vary, and there is room for discussion.</p></details><details><summary>How do I add sessions to my calendar?</summary><p>Use “Download spring dates” for all booked speaker sessions and the January 15 kickoff, or save a single session. Calendar files use Eastern time and link back to the session. <a href="#join">Get the Teams link by email</a> before you join.</p></details><details><summary>Can I explore previous sessions?</summary><p>Watch <a href="/sessions">student demos and the workshop recording</a> whenever you like.</p></details></div></section>
        <section className={`container ${styles.interest}`} id="interest" aria-labelledby="interest-title"><div><p className={styles.eyebrow}>Keep the conversation going</p><h2 id="interest-title">{project ? `Interested in ${project.name}?` : "Have a project in mind?"}</h2><p>Tell us what you want to explore or where you'd like to contribute. No presentation or meeting date is needed.</p></div><ProjectInterest key={project?.id ?? "general-interest"} projectName={project?.name} /></section>
      </main><Footer />
    </>
  );
}
