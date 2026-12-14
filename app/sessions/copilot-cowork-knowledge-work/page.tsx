import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Copilot Cowork for Knowledge Work · AI Incubator",
  description: "Session outline from Andrew Peng and Tama Thé’s July 31 workshop on context, instructions and source material.",
  alternates: { canonical: "/sessions/copilot-cowork-knowledge-work" },
};

export default function WorkshopOutline() {
  return (
    <>
      <Nav active="sessions" />
      <main className={styles.page}>
        <p className={styles.label}>Past session · July 31, 2026</p>
        <h1>Copilot Cowork for Knowledge Work</h1>
        <p>Andrew Peng and Tama Thé</p>
        <h2>Session outline</h2>
        <p>How can you pick up a project without explaining it all over again? This workshop introduced three things you can give an AI tool before you ask it to draft anything.</p>
        <ul>
          <li><strong>Context.</strong> Who will use the result, and what decision do they need to make?</li>
          <li><strong>Instructions.</strong> What should the tool do, and what should it leave for you to check?</li>
          <li><strong>Source material.</strong> Which files should it use, and what should it flag if the sources disagree?</li>
        </ul>
        <p>No public recording is available on this page.</p>
        <div className={styles.actions}>
          <Link href="/sessions#resources">Watch student demos</Link>
          <Link href="/fridays#schedule">See upcoming Fridays →</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
