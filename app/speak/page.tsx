import Nav from "@/components/Nav";
import SpeakerSignup from "./SpeakerSignup";
import styles from "./speaker.module.css";

export const metadata = { title: "Choose a Friday to speak | UK AI Incubator",
  description: "Reserve an open Friday to share your work with AI at the University of Kentucky AI Incubator." };

export default function SpeakPage() {
  return <>
    <Nav active="fridays" />
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.term}>Spring 2027 · Speaker signup</p>
        <h1>Choose a Friday to speak.</h1>
        <p>Share something you’ve tried with AI. Students and faculty from across UK meet on Teams, Fridays from <strong>noon to 12:50 p.m. Eastern</strong>.</p>
      </header>
      <SpeakerSignup />
    </main>
  </>;
}
