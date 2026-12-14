import Image from "next/image";
import type { StudioSpeaker } from "@/lib/studio";
import styles from "./Studio.module.css";

type PortraitProps = {
  people: StudioSpeaker[];
  size?: "compact" | "feature" | "detail" | "wall";
  priority?: boolean;
};

export default function SpeakerPortraits({ people, size = "compact", priority = false }: PortraitProps) {
  if (!people.length) return null;
  return (
    <span className={styles.portraits} data-size={size}>
      {people.map((person) => (
        <Image
          key={person.id}
          src={person.image}
          alt={person.name}
          width={240}
          height={240}
          sizes={size === "compact" ? "66px" : "140px"}
          priority={priority}
        />
      ))}
    </span>
  );
}
