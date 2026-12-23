import type { ReactNode } from "react";
import type { areas } from "@/lib/data/areas";
import { changes, figures, projects } from "@/lib/data/work";
import { HeroArt } from "./HeroArt";
import { ProjectCard } from "./ProjectCard";

/** One area of work: its own colour, picture, figures, before-and-after bars and projects. */
export function Chapter({ area, children }: { area: (typeof areas)[number]; children?: ReactNode }) {
  const work = projects.filter((p) => p.area === area.id);
  return (
    <section className="chapter" id={area.id} data-area={area.id} aria-labelledby={`${area.id}-title`}>
      <div className="lead-in">
        <div className="stage">
          <div>
            <h2 id={`${area.id}-title`}>{area.label}</h2>
            <p>{area.intro}</p>
            <dl className="figures">
              {figures[area.id].map((f) => <div key={f.label}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}
            </dl>
          </div>
          <HeroArt area={area.id} />
        </div>
      </div>
      <div className="detail">
        <ul className="changes">
          {changes.filter((c) => c.area === area.id).map((c) => (
            <li key={c.what}>
              <h3>{c.what}</h3>
              <p>{c.where}</p>
              <div className="bar"><i style={{ width: `${c.a}%` }} /><span>Before: {c.from}</span></div>
              <div className="bar after"><i style={{ width: `${c.b}%` }} /><b>After: {c.to}</b></div>
            </li>
          ))}
        </ul>
        {work.length > 0 && <ul className={`projects n${work.length}`}>{work.map((p) => <ProjectCard key={p.id} p={p} />)}</ul>}
        {children}
      </div>
    </section>
  );
}
