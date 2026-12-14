"use client";

import Link from "next/link";
import { useRef, type KeyboardEvent } from "react";

export default function MobileNav({
  active,
}: {
  active?: "overview" | "fridays" | "projects" | "sessions";
}) {
  const menuRef = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menuRef.current) menuRef.current.open = false;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !menuRef.current?.open) return;
    closeMenu();
    menuRef.current.querySelector("summary")?.focus();
  }

  return (
    <details ref={menuRef} className="nav-mobile" onKeyDown={handleKeyDown}>
      <summary aria-label="Open site navigation">Menu</summary>
      <div className="nav-mobile-panel">
        <Link
          href="/projects"
          className={active === "projects" ? "active" : undefined}
          aria-current={active === "projects" ? "page" : undefined}
          onClick={closeMenu}
        >
          Projects
        </Link>
        <Link href="/sessions" className={active === "sessions" ? "active" : undefined} aria-current={active === "sessions" ? "page" : undefined} onClick={closeMenu}>
          Sessions
        </Link>
        <Link
          href="/fridays"
          className={active === "fridays" ? "active" : undefined}
          aria-current={active === "fridays" ? "page" : undefined}
          onClick={closeMenu}
        >
          Fridays
        </Link>
        <Link
          href="/fridays#join"
          className="nav-mobile-cta"
          onClick={closeMenu}
        >
          Join the Incubator <span aria-hidden="true">→</span>
        </Link>
      </div>
    </details>
  );
}
