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
  description: "Recordings of student demos and Alex Dripchak’s coding workshop at the AI Incubator.",
  alternates: { canonical: "/sessions" },
};

export default function Sessions() {
  return (
    <>
      <Nav active="sessions" />
      <main className={styles.page}>
        <header className={"container " + styles.hero}>
          <div>
            <h1>Student demos and workshops</h1>
            <div className={styles.actions}>
              <a className="studio-button studio-button-primary" href="#resources">Watch the videos</a>
              <Link href="/fridays#schedule">Friday schedule →</Link>
            </div>
          </div>
          <StoryVideo id="showcase-presenter" video="/media/story/01-student-presenter.mp4"
            poster="/media/story/01-student-presenter.jpg" label="Student presenting at the showcase" />
        </header>
        <section className={"container " + styles.resources} id="resources" aria-labelledby="videos">
          <h2 id="videos" className="sr-only">Recordings</h2>
          <StudentResources />
          <div className={styles.more}>
            <div>
              <h2>Incubator showcase</h2>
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
