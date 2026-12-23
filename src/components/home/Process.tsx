import { loop } from "@/lib/data/work";
import { technicalSkills } from "@/lib/data/skills";

export function Process() {
  return (
    <section className="band process" id="process">
      <h2>How I run a product</h2>
      <ol className="steps">
        {loop.map((l) => (
          <li key={l.id}>
            <h3>{l.name}</h3>
            <p className="line">{l.line}</p>
            <dl>{l.proof.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </li>
        ))}
      </ol>
      <p className="tools"><strong>Tools I use:</strong> {technicalSkills.map((t) => t.name).join(", ")}</p>
    </section>
  );
}
