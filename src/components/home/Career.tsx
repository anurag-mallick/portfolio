"use client";

import { useState } from "react";
import { roles } from "@/lib/data/areas";
import { Rich } from "./Rich";

export function Career() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <section className="band career" id="career">
      <h2>Career</h2>
      <ol className="roles">
        {roles.map((r) => {
          const list = open[r.id] ? r.achievements : r.achievements.slice(0, 3);
          const more = r.achievements.length - 3;
          return (
            <li key={r.id} id={r.id}>
              <p className="when">{r.period.replace(" - ", " – ")}</p>
              <div>
                <h3>{r.role.replace(" - ", ", ")}</h3>
                <p className="org">{r.company} <span>{r.location}</span></p>
              </div>
              <div className="what">
                <p>{r.description}</p>
                {list.length > 0 && <ul>{list.map((a) => <li key={a}><Rich text={a} /></li>)}</ul>}
                {more > 0 && (
                  <button type="button" className="more" aria-expanded={!!open[r.id]} onClick={() => setOpen({ ...open, [r.id]: !open[r.id] })}>
                    {open[r.id] ? "Show fewer" : `Show ${more} more`}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
