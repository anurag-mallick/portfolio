"use client";

import { Moon, Sun } from "lucide-react";

export function flipTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const next = dark ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
  };
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
  try {
    localStorage.setItem("portfolio-mode", next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function ThemeToggle() {
  return (
    <button type="button" className="icon" onClick={flipTheme} aria-label="Switch between light and dark">
      <Sun className="sun" size={20} aria-hidden />
      <Moon className="moon" size={20} aria-hidden />
    </button>
  );
}
