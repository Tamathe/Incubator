import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link
              className="nav-brand"
              href="/"
              style={{ marginBottom: 14 }}
              aria-label="AI Incubator home"
            >
              <Logo
                alt=""
                className="footer-logo"
                src="/ai-at-uk-incubator-logo.png"
                sizes="186px"
              />
            </Link>
          </div>
          <div>
            <h2>AI Incubator</h2>
            <ul>
              <li><Link href="/#student-work">Student work</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/fridays">Fridays</Link></li>
              <li><Link href="/sessions">Sessions</Link></li>
              <li><Link href="/fridays#join">Join the Incubator</Link></li>
              <li><Link href="/fridays#interest">Ask a question</Link></li>
              <li><Link href="/speak">Speak on a Friday</Link></li>
              <li><Link href="/privacy">Privacy and contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>
            &copy; {new Date().getFullYear()} AI@UK Incubator · An independent community of UK students, faculty and staff
          </span>
        </div>
      </div>
    </footer>
  );
}
