import Image from "next/image";
import { studentVideos } from "@/content/student-videos";
import styles from "./StudentResources.module.css";

export default function StudentResources() {
  return (
    <div className={styles.grid}>
      {studentVideos.map((work) => (
        <article className={styles.card} key={work.id}>
          <Image src={work.image} alt={work.imageAlt} width={640} height={360} sizes="(max-width: 720px) 100vw, 33vw" className={styles.image} />
          <div className={styles.copy}>
            <p className={styles.format}>{work.format}</p>
            <h3>{work.title}</h3>
            <p>{work.summary}</p>
            <p>{work.person}</p>
            {work.videoUrl && <a href={work.videoUrl} target="_blank" rel="noopener noreferrer">
              {work.videoLabel ?? "Watch the video"}{work.videoDuration ? ` (${work.videoDuration})` : ""} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
            </a>}
          </div>
        </article>
      ))}
    </div>
  );
}
