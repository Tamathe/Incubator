import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SpeakerSignup from "./SpeakerSignup";
import styles from "./speaker.module.css";

export const metadata = {
  title: "Speak on a Friday · AI Incubator",
  description: "Available dates for the AI Incubator’s Spring 2027 Speaker Series.",
  alternates: { canonical: "/speak" },
};

export default function SpeakPage() {
  return (
    <>
      <Nav active="fridays" />
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.term}>Spring 2027 · Microsoft Teams</p>
          <h1>Speak on a Friday</h1>
          <p>We meet from <strong>noon to 12:50 p.m. Eastern</strong>. You can give a talk or demo, or we can interview you.</p>
          <p>Only one person needs to sign up for a group.</p>
        </header>
        <SpeakerSignup />
        <div className={styles.links}>
          <Link href="/fridays#schedule">Speaker schedule</Link>
          <Link href="/fridays#interest">Ask a question</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
