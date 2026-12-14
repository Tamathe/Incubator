import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SpeakerSignup from "./SpeakerSignup";
import styles from "./speaker.module.css";

export const metadata = {
  title: "Speak on a Friday · AI Incubator",
  description: "Reserve a spring Friday for a demonstration, talk or guided conversation with the AI Incubator.",
  alternates: { canonical: "/speak" },
};

export default function SpeakPage() {
  return (
    <>
      <Nav active="fridays" />
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.term}>Spring 2027 · Microsoft Teams</p>
          <h1>Choose a Friday to speak.</h1>
          <p>Show us something you’ve tried, give a talk or let us ask the questions. We meet on Fridays from <strong>noon to 12:50 p.m. Eastern</strong>.</p>
          <p>Speaking together? Reserve one date for your whole group.</p>
        </header>
        <SpeakerSignup />
        <div className={styles.links}>
          <Link href="/fridays#schedule">Meet the spring speakers</Link>
          <Link href="/fridays#interest">Ask a question without booking</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
