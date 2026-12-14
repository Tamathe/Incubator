import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ForbesFeature from "@/components/ForbesFeature";
import JoinIncubator from "@/components/JoinIncubator";
import Nav from "@/components/Nav";
import StoryChapter from "@/components/StoryChapter";
import OpenStudio from "@/components/studio/OpenStudio";
import StudentReel from "@/components/studio/StudentReel";
import styles from "@/components/studio/Studio.module.css";
import { nextFridayIndex, studioFridays } from "@/lib/studio";
import { projectQuestions } from "@/content/project-questions";
import { studentVideos } from "@/content/student-videos";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FEATURED_STORIES = [
  {
    id: "virtual-clinic",
    image: "/media/research/virtual-clinic-concept.png",
    imageAlt: "Concept illustration for the Virtual Clinic project",
  },
  {
    id: "dr-retinopathy-rural-ky",
    image: "/media/research/retinopathy-concept.png",
    imageAlt: "Portable retinal camera beside a retinal image",
  },
  {
    id: "whole-blood-drone",
    image: "/media/research/blood-drone-concept.png",
    imageAlt: "Drone carrying an insulated container with test instrumentation",
  },
] as const;

const STUDENT_STORIES = [
  {
    id: "philanthropy-outreach-site",
    chapterId: "chaelyn-build",
    title: "Chaelyn built a site for her sorority.",
    body: "Chaelyn McGuire wanted a way to organize outreach and raise money for survivors of domestic abuse. She built a website to help her sorority do both.",
    media: "/media/studio-reel/03-chaelyn",
  },
  {
    id: "student-demo",
    chapterId: "andrew-demo",
    title: "How do you show someone what a drone can do?",
    body: "Andrew Peng brought one to a campus showcase. Here’s a look at his demo.",
    media: "/media/story/10-andrew-peng-drone-demo",
  },
  {
    id: "socratic-tutor",
    chapterId: "hunter-tutor",
    title: "A tutor that asks you to explain.",
    body: "Hunter Colson, Matthew Bernard and Alex Dripchak built the Socratic Tutor. It answers a student’s question with another question to get them talking through their reasoning.",
    media: "/media/studio-reel/05-hunter",
  },
  {
    id: "vibe-coding-workshop",
    chapterId: "alex-workshop",
    title: "Watch Alex code with AI.",
    body: "In this recorded workshop, Alex Dripchak shows how he uses AI to write and test code.",
    media: "/media/story/07-alex-vibecoding",
  },
] as const;

function getFeaturedStories() {
  return FEATURED_STORIES.flatMap((story) => {
    const project = projectQuestions.find((item) => item.id === story.id);
    return project ? [{ story, project }] : [];
  });
}

export default function HomePage() {
  const featured = getFeaturedStories();
  return (
    <>
      <Nav active="overview" />
      <main className="studio-home">
        <OpenStudio events={studioFridays} nextIndex={nextFridayIndex(new Date())}>
          <StudentReel />
        </OpenStudio>

        <section id="student-work" aria-label="Student work" className="studio-student-work-stories">
          {STUDENT_STORIES.map((story, index) => {
            const work = studentVideos.find((item) => item.id === story.id);
            return (
              <StoryChapter
                id={story.chapterId}
                key={story.id}
                side={index % 2 ? "right" : "left"}
                variant="proof"
                title={story.title}
                body={story.body}
                sourceCredit={work?.videoCredit ?? "Student work"}
                video={story.media + ".mp4"}
                poster={story.media + ".jpg"}
                primaryLink={work?.videoUrl ? {
                  href: work.videoUrl,
                  label: (work.videoLabel ?? "Watch on YouTube") + (work.videoDuration ? " (" + work.videoDuration + ")" : ""),
                  external: true,
                } : { href: "/fridays#interest", label: "Share what you’re working on" }}
              />
            );
          })}
        </section>

        <ForbesFeature />

        <section className="studio-builds" id="work" aria-labelledby="builds-title">
          <div className="studio-shell studio-builds-intro">
            <div>
              <h2 id="builds-title">Questions from past projects</h2>
            </div>
          </div>

          <div className="studio-shell studio-build-gallery">
            {featured.map(({ story, project }) => (
              <article
                className="studio-research-card"
                data-project={project.id}
                key={project.id}
              >
                <figure className="studio-research-image">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 900px) 88vw, 30vw"
                  />
                </figure>

                <div className="studio-research-copy">
                  <h3><Link href={`/projects#${project.id}`}>{project.name}</Link></h3>
                  <p className="studio-research-question">{project.question}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="studio-shell studio-portfolio-link">
            <Link href="/projects">
              Explore the projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <StoryChapter
          id="come-this-friday"
          side="left"
          tone="final"
          variant="anchor"
          title="Come to a Friday."
          body="Bring something you’re working on, ask a question or just listen. Sign up for the Teams link and session updates."
          video="/media/story/01-student-presenter.mp4"
          poster="/media/story/01-student-presenter.jpg"
        >
          <div className={styles.signup} id="join">
            <JoinIncubator />
          </div>
        </StoryChapter>
      </main>

      <Footer />
    </>
  );
}
