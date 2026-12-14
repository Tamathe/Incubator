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
        <h2>Email updates</h2>
        <p>When you join, we save your email address on the member list and send you Incubator updates. To attend without subscribing, <a href="mailto:incubator@uky.edu?subject=Friday%20meeting%20link">ask for a meeting link</a>.</p>
        <p>To stop updates or ask about your information, <a href="mailto:incubator@uky.edu?subject=Incubator%20privacy%20request">email incubator@uky.edu</a>.</p>
        <h2>Project questions and speaker signup</h2>
        <p>Both forms save your name and email for the organizers. The project form also saves your question and the project you selected. Speaker signup records your topic and date. Asking about a project won’t add you to the email list.</p>
        <p>Keep patient information, confidential research data and other sensitive details out of both forms.</p>
        <h2>Website and linked services</h2>
        <p>When you join, the site records your IP address and browser information. Organizers need to sign in to see submissions. The site doesn’t automatically publish your name or answers.</p>
        <p>YouTube, Forbes, Microsoft Teams and other linked services have their own privacy policies.</p>
        <p><Link href="/fridays#join">Back to Friday signup</Link></p>
      </div>
    </main>
    <Footer />
  </>;
}
