import Image from "next/image";
import Link from "next/link";
import type { ProjectQuestion } from "@/content/project-questions";
import styles from "./ProjectCard.module.css";

const noteDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function ProjectCard({ project }: { project: ProjectQuestion }) {
  return (
    <article className={styles.card} id={project.id} data-id={project.id}>
      <figure>
        <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 720px) 100vw, (max-width: 1140px) 50vw, 33vw"
          />
        <figcaption>Concept image</figcaption>
      </figure>
      <p className={styles.date}>Project note · <time dateTime={project.updated}>{noteDate.format(new Date(project.updated + "T12:00:00Z"))}</time></p>
      <h3>{project.name}</h3>
      <p className={styles.question}>{project.question}</p>
      <Link href={"/fridays?project=" + encodeURIComponent(project.id) + "#interest"} aria-label={"Ask about " + project.name}>
        Ask about this project <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
