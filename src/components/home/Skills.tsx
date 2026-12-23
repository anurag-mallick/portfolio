"use client";

import { useState } from "react";
import { coreCompetencies, technicalSkills } from "@/lib/data/skills";

export function Skills() {
  const [picked, setPicked] = useState(coreCompetencies[0].name);
  const skill = coreCompetencies.find((s) => s.name === picked)!;
  const Icon = skill.icon;
  return (
    <div className="skills">
      <div className="chips" role="group" aria-label="Skills">
        {coreCompetencies.map((s) => (
          <button key={s.name} type="button" aria-pressed={s.name === picked} aria-controls="skill-story" onClick={() => setPicked(s.name)}>
            {s.name}
          </button>
        ))}
      </div>
      <div className="story" id="skill-story" aria-live="polite">
        <Icon size={40} strokeWidth={1.75} aria-hidden />
        <h3>{skill.name}</h3>
        <p>{skill.story}</p>
      </div>
      <div className="tools">
        <h3>Tools</h3>
        <ul>{technicalSkills.map((t) => <li key={t.name}>{t.name}</li>)}</ul>
      </div>
    </div>
  );
}
