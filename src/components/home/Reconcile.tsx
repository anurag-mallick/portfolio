"use client";

import { useState } from "react";

const rows = [
  { ref: "1041", due: 48200, paid: 48200, why: "Exact match", real: false },
  { ref: "1042", due: 31750, paid: 31749, why: "Rounding", real: false },
  { ref: "1043", due: 52900, paid: 52875, why: "Bank fee", real: false },
  { ref: "1044", due: 27400, paid: 27220, why: "Overtime left out", real: true },
  { ref: "1045", due: 64100, paid: 63650, why: "Wrong tax slab", real: true },
];
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function Reconcile() {
  const [limit, setLimit] = useState(200);
  const judged = rows.map((r) => ({ ...r, gap: r.due - r.paid, clear: r.due - r.paid <= limit }));
  const missed = judged.filter((r) => r.clear && r.real).length;
  const noise = judged.filter((r) => !r.clear && !r.real).length;

  const verdict = missed
    ? `${missed} underpaid ${missed === 1 ? "person slips" : "people slip"} through. Lower the tolerance.`
    : noise
      ? `Nothing is missed, but the team checks ${noise} harmless ${noise === 1 ? "difference" : "differences"} by hand. Raise it a little.`
      : "Balanced: both real errors go to review and nothing harmless does.";

  return (
    <article className="try">
      <h3>Reconcile a payroll run</h3>
      <p>How large a difference should the system ignore? Too strict wastes the team&apos;s time. Too loose hides people who were underpaid.</p>
      <label htmlFor="tolerance">Ignore differences up to <output htmlFor="tolerance">{inr(limit)}</output></label>
      <input id="tolerance" type="range" min={0} max={500} step={5} value={limit} onChange={(e) => setLimit(Number(e.target.value))} />
      <ul className="ledger">
        {judged.map((r) => (
          <li key={r.ref} className={r.clear ? (r.real ? "miss" : "ok") : "review"}>
            <span>Payslip {r.ref}</span>
            <span>{r.gap ? `${inr(r.gap)} short` : "No gap"}</span>
            <span>{r.why}</span>
            <b>{r.clear ? (r.real ? "Missed" : "Cleared") : "Review"}</b>
          </li>
        ))}
      </ul>
      <p className={missed ? "verdict bad" : "verdict"} role="status">{verdict}</p>
    </article>
  );
}
