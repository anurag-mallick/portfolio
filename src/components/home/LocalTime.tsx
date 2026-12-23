"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });

function subscribe(tick: () => void) {
  const id = setInterval(tick, 10_000);
  return () => clearInterval(id);
}

/** Empty in the static HTML, then the current time in Bangalore. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => "");
  return <p className="clock">{time ? `It is ${time} in Bangalore.` : "Based in Bangalore."}</p>;
}
