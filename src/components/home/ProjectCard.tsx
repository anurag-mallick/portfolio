import { Plus } from "lucide-react";
import type { projects } from "@/lib/data/work";
import { ProjectArt } from "./ProjectArt";

export function ProjectCard({ p }: { p: (typeof projects)[number] }) {
  return (
    <li id={p.id}>
      <details name="project">
        <summary>
          <ProjectArt id={p.id} />
          <span className="lead"><strong>{p.title}</strong>{p.text}</span>
          <span className="nums">{p.results.map(([v, l]) => <span key={l}><b>{v}</b> {l}</span>)}</span>
          <span className="sign"><Plus size={20} aria-hidden /><span className="shut">Read the story</span><span className="opened">Close the story</span></span>
        </summary>
        <div className="tale">
          <div><h4>The problem</h4><p>{p.problem}</p></div>
          <div><h4>What I did</h4><ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul></div>
          <div><h4>What changed</h4><p>{p.outcome}</p></div>
        </div>
      </details>
    </li>
  );
}
