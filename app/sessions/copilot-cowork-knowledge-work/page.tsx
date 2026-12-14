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
        <p className={styles.label}>July 31, 2026</p>
        <h1>Copilot Cowork for Knowledge Work</h1>
        <p>Andrew Peng and Tama Thé</p>
        <h2>Setting up a project in Copilot</h2>
        <ul>
          <li>Tell Copilot who will read the draft and what decision they need to make.</li>
          <li>Specify which parts Copilot should draft and which you want to review yourself.</li>
          <li>Attach the source files and ask Copilot to flag any discrepancies.</li>
        </ul>
        <p>There’s no public recording of this workshop.</p>
        <div className={styles.actions}>
          <Link href="/sessions#resources">Watch student demos</Link>
          <Link href="/fridays#schedule">Friday schedule →</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
