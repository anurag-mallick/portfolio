import Link from "next/link";
import { site } from "@/lib/site";
import { Palette } from "./Palette";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  ["Results", "/#results"],
  ["Career", "/#career"],
  ["Work", "/#work"],
  ["Skills", "/#skills"],
  ["Lab", "/apps"],
  ["Contact", "/#contact"],
];

export function Header() {
  return (
    <header className="top">
      <Link href="/" className="brand">
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <path d="M0 16H32" stroke="var(--works)" strokeWidth="9" />
          <circle cx="16" cy="16" r="8" fill="var(--bg)" stroke="var(--ink)" strokeWidth="4" />
        </svg>
        {site.name}
      </Link>
      <nav aria-label="Main">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Palette />
      <ThemeToggle />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <p>© {new Date().getFullYear()} {site.name}</p>
      <nav aria-label="Elsewhere">
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <Link href="/apps">Lab</Link>
      </nav>
    </footer>
  );
}
