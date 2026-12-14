import Link from "next/link";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

type NavKey = "overview" | "fridays" | "projects" | "sessions";

interface NavProps {
  active?: NavKey;
  tone?: "default" | "overlay";
}

export default function Nav({ active, tone = "default" }: NavProps) {
  const cls = (key: NavKey) => (active === key ? "active" : undefined);

  return (
    <nav className={`nav ${tone === "overlay" ? "nav-overlay" : ""}`}>
      <div className="nav-inner">
        <Link
          className="nav-brand"
          href="/"
          aria-label="AI Incubator home"
        >
          <Logo
            alt=""
            className="nav-logo"
            src="/ai-at-uk-incubator-logo.png"
            sizes="(max-width: 700px) 137px, 177px"
          />
        </Link>

        <div className="nav-links">
          <Link href="/projects" className={cls("projects")} aria-current={active === "projects" ? "page" : undefined}>Projects</Link>
          <Link href="/sessions" className={cls("sessions")} aria-current={active === "sessions" ? "page" : undefined}>Sessions</Link>
          <Link href="/fridays" className={cls("fridays")} aria-current={active === "fridays" ? "page" : undefined}>Fridays</Link>
          <Link
            href="/fridays#join"
            className="btn primary sm"
          >
            Join the Incubator <span className="arrow">→</span>
          </Link>
        </div>

        <MobileNav active={active} />
      </div>
    </nav>
  );
}
