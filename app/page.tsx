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
    title: "Chaelyn’s fundraising site",
    body: "Chaelyn McGuire built a website to help her sorority organize outreach and raise money for survivors of domestic abuse.",
    media: "/media/studio-reel/03-chaelyn",
  },
  {
    id: "student-demo",
    chapterId: "andrew-demo",
    title: "Andrew’s drone demo",
    body: "Andrew Peng brought his drone to the student showcase.",
    media: "/media/story/10-andrew-peng-drone-demo",
  },
  {
    id: "socratic-tutor",
    chapterId: "hunter-tutor",
    title: "Socratic Tutor",
    body: "Hunter Colson, Matthew Bernard and Alex Dripchak built a tutor that asks students to explain how they got their answer.",
    media: "/media/studio-reel/05-hunter",
  },
  {
    id: "vibe-coding-workshop",
    chapterId: "alex-workshop",
    title: "Coding with AI",
    body: "Alex Dripchak shows how he uses AI to write and test code.",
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

        <figure id="group-photo" className={styles.groupPhoto}>
          <a href="/media/incubator-primary.jpg">
            <Image
              src="/media/incubator-primary.jpg"
              alt="AI Incubator students, faculty and staff together at the UK campus showcase"
              width={2400}
              height={1600}
              sizes="(max-width: 1680px) 100vw, 1680px"
              quality={88}
            />
            <span className="sr-only"> (view full size)</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
            </svg>
          </a>
        </figure>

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
                sourceCredit={work?.videoCredit}
                video={story.media + ".mp4"}
                poster={story.media + ".jpg"}
                primaryLink={work?.videoUrl ? {
                  href: work.videoUrl,
                  label: (work.videoLabel ?? "Watch on YouTube") + (work.videoDuration ? " (" + work.videoDuration + ")" : ""),
                  external: true,
                } : { href: "/fridays#interest", label: "Ask about the demo" }}
              />
            );
          })}
        </section>

        <ForbesFeature />

        <section className="studio-builds" id="work" aria-labelledby="builds-title">
          <div className="studio-shell studio-builds-intro">
            <div>
              <h2 id="builds-title">Past projects</h2>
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
              All projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <StoryChapter
          id="come-this-friday"
          side="left"
          tone="final"
          variant="anchor"
          title="Get the Friday emails"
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
