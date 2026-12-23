import { flushSync } from "react-dom";

/** Runs a state change inside a view transition where the browser supports it. */
export function withTransition(update: () => void) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) return update();
  document.startViewTransition(() => flushSync(update));
}
