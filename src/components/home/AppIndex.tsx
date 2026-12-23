"use client";

import Link from "next/link";
import { useState } from "react";
import { allApps } from "@/lib/data/apps";

const categories = ["All", ...Array.from(new Set(allApps.map((a) => a.category)))];

export function AppIndex() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const list = allApps.filter(
    (a) =>
      (category === "All" || a.category === category) &&
      (!q || `${a.title} ${a.description} ${a.tech}`.toLowerCase().includes(q)),
  );
  return (
    <>
      <div className="finder">
        <input id="lab-search" type="search" aria-label="Search the lab" placeholder="Search, for example payroll" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="chips" role="group" aria-label="Category">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>
      <p className="count" role="status">{list.length === 0 ? "Nothing matches. Try another word or choose All." : `${list.length} of ${allApps.length}`}</p>
      <ul className="applist">
        {list.map((a) => (
          <li key={a.link}>
            <Link href={a.link}>
              <span className="glyph" aria-hidden="true">{a.icon}</span>
              <h2>{a.title}</h2>
              <p>{a.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
