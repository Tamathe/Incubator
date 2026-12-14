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

const title = "Spring 2027 Speaker Series · AI@UK Incubator";
const description = "Friday speakers and dates at the AI Incubator. Noon to 12:50 p.m. Eastern on Microsoft Teams.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/fridays" },
  openGraph: { title, description, type: "website", url: "/fridays" },
  twitter: { card: "summary_large_image", title, description },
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
            <p className={styles.eyebrow}>Fridays at the AI Incubator</p>
            <h1>Who’s using AI<br /> <span>at UK?</span></h1>
            <p className={styles.heroLead}>
              Jeff Cain’s students practice difficult conversations with AI.
              Akinbode Adedeji studies how sensors can detect gluten in food.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#schedule">See the schedule</a>
              <a className={styles.secondaryButton} href="#join">Get the Teams link</a>
            </div>
          </div>
          <div className={styles.heroPeople} aria-label="Spring speakers">
            <div className={styles.portraitWall}>
              {studioFridays.filter((item) => item.speakers.length).map((event, i) => (
                <a key={event.id} href={"#" + event.id} style={{ gridColumn: "span " + event.speakers.length }}>
                  <SpeakerPortraits people={event.speakers} size="wall" priority={i < 4} />
                </a>
              ))}
              <div className={styles.wallCaption}>
                <span>Spring 2027</span>{" "}<strong>Speaker Series</strong>
              </div>
              <a className={styles.wallLink} href="#schedule" aria-label="See all dates">↓</a>
            </div>
          </div>
        </header>

        <div className={styles.scheduleBand}>
          <div className={`container ${styles.scheduleInner}`}>
            <div><span>January–April 2027</span><strong>Fridays, noon–12:50 p.m. Eastern</strong></div>
            <div><span>Online</span><strong>Microsoft Teams</strong></div>
            <a className={styles.lightButton} href="/api/calendar/spring-2027.ics">Download spring dates</a>
          </div>
        </div>
        <div className="container">
          <section className={styles.kickoff} id="spring-kickoff" aria-labelledby="kickoff-title">
            <div className={styles.kickoffDate}><span>Jan</span><strong>15</strong></div>
            <div>
              <h2 id="kickoff-title">{fridaySeries.kickoff.title}</h2>
              <p>{fridaySeries.kickoff.description}</p>
            </div>
            <a className={styles.textLink} href="/api/calendar/spring-2027.ics?session=spring-kickoff">Add kickoff to calendar</a>
          </section>
          <SeriesLineup speakers={fridaySeries.speakers} sessions={fridaySeries.sessions} />
          <section className={styles.inviteSpeaker} id="propose">
            <div>
              <h2>Speak on a Friday</h2>
              <p>You can give a talk, show a demo or have us interview you.</p>
            </div>
            <a className={styles.secondaryButton} href="/speak">See open Fridays</a>
          </section>
        </div>

        <section className={styles.joinSection} id="join" aria-labelledby="join-title">
          <div className={`container ${styles.joinGrid}`}>
            <div>
              <h2 id="join-title">Get the Teams link</h2>
              <p>You can attend without joining the email list.</p>
              <a className={styles.textLink} href="mailto:incubator@uky.edu?subject=Friday%20meeting%20link">
                Request a one-time link
              </a>
            </div>
            <div className={styles.signup}>
              <h3>Friday emails</h3>
              <JoinIncubator />
            </div>
          </div>
        </section>

        <section className={`container ${styles.practical}`} aria-labelledby="practical-title">
          <h2 id="practical-title">Before your first Friday</h2>
          <div className={styles.faq}>
            <details>
              <summary>Do I need experience with AI?</summary>
              <p>No. You can just listen.</p>
            </details>
            <details>
              <summary>What happens during a session?</summary>
              <p>We meet on Teams for 50 minutes. You can ask the speaker questions during the session.</p>
            </details>
            <details>
              <summary>How do I save the dates?</summary>
              <p><a href="/api/calendar/spring-2027.ics">Download the spring calendar</a> or use “Add to calendar” for a single Friday. Topics may change.</p>
            </details>
            <details>
              <summary>Are recordings available?</summary>
              <p><a href="/sessions">Watch the student demos and coding workshop</a>.</p>
            </details>
          </div>
        </section>

        <section className={`container ${styles.interest}`} id="interest" aria-labelledby="interest-title">
          <h2 id="interest-title">{project ? `Ask about ${project.name}` : "Ask about a project"}</h2>
          <ProjectInterest key={project?.id ?? "general-interest"} projectName={project?.name} />
        </section>
      </main>
      <Footer />
    </>
  );
}
