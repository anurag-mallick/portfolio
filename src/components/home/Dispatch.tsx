"use client";

import { useState } from "react";

const partners = [
  { name: "Partner A", cost: 42, days: 5, remote: true },
  { name: "Partner B", cost: 58, days: 3, remote: true },
  { name: "Partner C", cost: 76, days: 2, remote: false },
  { name: "Partner D", cost: 110, days: 1, remote: false },
];
const span = (v: number, min: number, max: number) => (max - v) / (max - min);

export function Dispatch() {
  const [speed, setSpeed] = useState(50);
  const [remote, setRemote] = useState(false);

  const ranked = partners
    .map((p) => {
      const w = speed / 100;
      const score = Math.round(100 * (w * span(p.days, 1, 5) + (1 - w) * span(p.cost, 42, 110)));
      return { ...p, score, able: !remote || p.remote };
    })
    .sort((a, b) => Number(b.able) - Number(a.able) || b.score - a.score);
  const best = ranked[0];

  return (
    <article className="try">
      <h3>Choose a courier for an order</h3>
      <p>Every order has a cheapest partner and a fastest one. The right pick depends on what the customer was promised and who can reach the address.</p>
      <label htmlFor="speed">What matters more <output htmlFor="speed">{speed < 35 ? "Cost" : speed > 65 ? "Speed" : "Balance"}</output></label>
      <input id="speed" type="range" min={0} max={100} step={5} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
      <label className="check" htmlFor="remote">
        <input id="remote" type="checkbox" checked={remote} onChange={(e) => setRemote(e.target.checked)} />
        Deliver to a remote pincode
      </label>
      <ul className="ranking">
        {/* Rows keep their place in the document and slide to their rank, so dragging stays smooth. */}
        {[...ranked].sort((a, b) => a.name.localeCompare(b.name)).map((p) => (
          <li key={p.name} className={p === best ? "best" : p.able ? "" : "off"} style={{ translate: `0 ${ranked.indexOf(p) * 100}%` }}>
            <span>{p.name}</span>
            <span>₹{p.cost}, {p.days} {p.days === 1 ? "day" : "days"}</span>
            <span className="score"><i style={{ width: p.able ? `${Math.max(p.score, 2)}%` : 0 }} /></span>
            <b>{p.able ? p.score : "No service"}</b>
          </li>
        ))}
      </ul>
      <p className="verdict" role="status">{best.name} takes this order: ₹{best.cost}, delivered in {best.days} {best.days === 1 ? "day" : "days"}.</p>
    </article>
  );
}
