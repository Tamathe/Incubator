"use client";

import Image from "next/image";
import { useState } from "react";
import CommercialPlayer from "../CommercialPlayer";
import StoryVideo from "../StoryVideo";
import styles from "./Studio.module.css";

const scenes = [
  { clip: "02-student-demo", caption: "Students compare notes at a campus demo." },
  { clip: "06-event-crowd", caption: "Between demos at the student showcase." },
  { clip: "05-audience", caption: "A view from the audience." },
  { clip: "04-smiling-student", caption: "A student at the showcase." },
  { clip: null, caption: "Students, faculty and staff at the campus showcase." },
].map(({ clip, caption }) => ({
  caption,
  video: clip ? "/media/story/" + clip + ".mp4" : null,
  poster: clip ? "/media/story/" + clip + ".jpg" : "/media/incubator-primary.jpg",
}));

export default function StudentReel() {
  const [index, setIndex] = useState(0);
  const current = scenes[index];
  return (
    <section className={styles.reel} aria-label="Inside the Incubator">
      <div className={styles.screen}>
        {current.video ? (
          <StoryVideo key={current.video} id="showcase" label={current.caption} video={current.video} poster={current.poster} />
        ) : (
          <Image src={current.poster} fill sizes="(max-width: 860px) 100vw, 52vw" alt={current.caption} />
        )}
      </div>
      <div className={styles.frames} role="group" aria-label="Choose a scene">
        {scenes.map((scene, i) => (
          <button key={scene.poster} type="button" aria-pressed={i === index}
            aria-label={scene.caption} onClick={() => setIndex(i)}>
            <Image src={scene.poster} width={160} height={90} sizes="(max-width: 860px) 19vw, 10vw" alt="" />
          </button>
        ))}
      </div>
      <div className={styles.caption}>
        <p aria-live="polite">{current.caption}</p>
        <CommercialPlayer />
      </div>
    </section>
  );
}
