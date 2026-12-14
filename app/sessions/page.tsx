import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StudentResources from "@/components/StudentResources";
import CommercialPlayer from "@/components/CommercialPlayer";
import StoryVideo from "@/components/StoryVideo";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Student demos and workshops · AI Incubator",
  description: "Watch short student project stories, a coding workshop and the Incubator film. See upcoming Fridays on Teams.",
  alternates: { canonical: "/sessions" },
};

export default function Sessions() {
  return (
    <>
      <Nav active="sessions" />
      <main className={styles.page}>
        <header className={"container " + styles.hero}>
          <div>
            <p className={styles.label}>On demand</p>
            <h1>Watch the students at work.</h1>
            <p>Start with a 17-second look at a tutoring prototype or follow Alex through a full coding workshop.</p>
            <div className={styles.actions}>
              <a className="studio-button studio-button-primary" href="#resources">Choose a video</a>
              <Link href="/fridays#schedule">See upcoming Fridays →</Link>
            </div>
          </div>
          <StoryVideo id="showcase-presenter" video="/media/story/01-student-presenter.mp4"
            poster="/media/story/01-student-presenter.jpg" label="Student presenting at the showcase" />
        </header>
        <section className={"container " + styles.resources} id="resources" aria-labelledby="videos">
          <h2 id="videos">Student demos and workshops</h2>
          <StudentResources />
          <div className={styles.more}>
            <div>
              <p className={styles.label}>Inside the Incubator</p>
              <h2>Meet the group.</h2>
              <CommercialPlayer />
            </div>
            <div>
              <p className={styles.label}>Session outline · July 31, 2026</p>
              <h2>Copilot Cowork for Knowledge Work</h2>
              <Link href="/sessions/copilot-cowork-knowledge-work">Read the outline →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
