import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Privacy and contact · AI Incubator", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <>
    <Nav />
    <main className={styles.page}>
      <div className="container">
        <h1>Privacy and contact</h1>
        <p>The AI Incubator uses information you submit to organize participation and share community updates.</p>
        <h2>Joining and email updates</h2>
        <p>Joining saves your email address in the Incubator member list and subscribes that address to Incubator updates. To attend once without subscribing, <a href="mailto:incubator@uky.edu?subject=Friday%20meeting%20link">ask for a meeting link</a>.</p>
        <p>To stop updates or ask about your information, <a href="mailto:incubator@uky.edu?subject=Incubator%20privacy%20request">email incubator@uky.edu</a>. The organizers handle these requests.</p>
        <h2>Project interest and proposals</h2>
        <p>The project form saves your name, email, question and any project you selected for the organizers to review. Speaker signup also records the Friday you choose and your proposed topic. Sharing interest does not subscribe you to email updates.</p>
        <p>Please do not submit patient information, confidential research data, or other sensitive material through these forms.</p>
        <h2>Website and linked services</h2>
        <p>Member signup records the IP address and browser information supplied with the request. Administrative access to submissions is protected. Names and responses are not automatically displayed on the public site.</p>
        <p>Links to YouTube, Forbes, Microsoft Teams, and other services open their websites. Those services have their own privacy practices.</p>
        <p><Link href="/fridays#join">Back to joining the Incubator</Link></p>
      </div>
    </main>
    <Footer />
  </>;
}
