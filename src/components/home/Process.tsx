"use client";

import { useState } from "react";
import { loop } from "@/lib/data/work";
import { technicalSkills } from "@/lib/data/skills";
import { withTransition } from "@/lib/transition";
import { LoopArt } from "./LoopArt";

export function Process() {
  const [at, setAt] = useState(0);
  const step = loop[at];
  return (
    <section className="band process" id="process">
      <h2>How I run a product</h2>
      <div className="loop">
        <div className="steps" role="group" aria-label="Steps">
          {loop.map((l, i) => (
            <button key={l.id} type="button" aria-pressed={i === at} aria-controls="loop-step" onClick={() => withTransition(() => setAt(i))}>
              <strong>{l.name}</strong>
              <span>{l.line}</span>
            </button>
          ))}
        </div>
        <div className="step" id="loop-step" aria-live="polite">
          <LoopArt id={step.id} />
          <dl>{step.proof.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
      <p className="tools"><strong>Tools I use:</strong> {technicalSkills.map((t) => t.name).join(", ")}</p>
    </section>
  );
}
