import Link from "next/link";
import { site } from "@/lib/site";
import { Brand, Nav } from "./Nav";
import { Palette } from "./Palette";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="top">
      <Brand />
      <Nav />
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
        <Link href="/resume">Resume</Link>
        <Link href="/apps">Lab</Link>
      </nav>
    </footer>
  );
}
