"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function flip() {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("portfolio-mode", root.dataset.theme);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }
  return (
    <button type="button" className="icon" onClick={flip} aria-label="Switch between light and dark">
      <Sun className="sun" size={20} aria-hidden />
      <Moon className="moon" size={20} aria-hidden />
    </button>
  );
}
