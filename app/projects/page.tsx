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
  description: "Student projects and past research at the AI Incubator, including a fundraising website and the Socratic Tutor.",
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
            <h1>Student projects</h1>
            <p>Chaelyn McGuire built a fundraising site for her sorority. Hunter Colson, Matthew Bernard and Alex Dripchak built the Socratic Tutor.</p>
            <div className={styles.actions}>
              <Link className="studio-button studio-button-primary" href="/sessions#resources">Watch the demos</Link>
              <a href="#project-list">Past projects ↓</a>
            </div>
          </div>
          <StoryVideo id="chaelyn-interview" label="Chaelyn McGuire discussing her outreach site"
            video="/media/join/chaelyn-interview.mp4" poster="/media/join/chaelyn-interview-poster.jpg" />
        </header>
        <section className={"container " + styles.collection} id="project-list" aria-labelledby="questions">
          <div className={styles.heading}>
            <h2 id="questions">Past projects</h2>
          </div>
          <div className={styles.grid}>{questions.map((project) => <ProjectCard project={project} key={project.id} />)}</div>
        </section>
        <div className={"container " + styles.end}>
          <Link className="studio-button studio-button-primary" href="/fridays#interest">Ask about a project</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
