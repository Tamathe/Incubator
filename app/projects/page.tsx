import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import StoryVideo from "@/components/StoryVideo";
import { projectQuestions } from "@/content/project-questions";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects and student work · AI Incubator",
  description: "See how UK students built an outreach website and a tutor, then explore research questions from across the Incubator.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const questions = [...projectQuestions].sort((a, b) => b.updated.localeCompare(a.updated));
  return (
    <>
      <Nav active="projects" />
      <main className={styles.page}>
        <header className={"container " + styles.intro}>
          <div>
            <p className={styles.label}>Student projects</p>
            <h1>What students built.</h1>
            <p>Chaelyn McGuire built a website to help her sorority organize outreach. Hunter Colson, Matthew Bernard and Alex Dripchak built a tutor that asks students to explain their reasoning.</p>
            <div className={styles.actions}>
              <Link className="studio-button studio-button-primary" href="/sessions#resources">Watch the demos</Link>
              <a href="#project-list">Explore project questions ↓</a>
            </div>
          </div>
          <StoryVideo id="chaelyn-interview" label="Chaelyn McGuire discussing her outreach site"
            video="/media/join/chaelyn-interview.mp4" poster="/media/join/chaelyn-interview-poster.jpg" />
        </header>
        <section className={"container " + styles.collection} id="project-list" aria-labelledby="questions">
          <div className={styles.heading}>
            <h2 id="questions">Questions from past projects</h2>
            <p>Each date marks the last project note. Ask the organizers what’s changed or how you might get involved.</p>
          </div>
          <div className={styles.grid}>{questions.map((project) => <ProjectCard project={project} key={project.id} />)}</div>
        </section>
        <div className={"container " + styles.end}>
          <h2>What are you working on?</h2>
          <Link className="studio-button studio-button-primary" href="/fridays#interest">Bring a question</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
