"use client";

import { useState } from "react";
import { coreCompetencies, technicalSkills } from "@/lib/data/skills";

const groups = [
  { name: "Product", items: coreCompetencies },
  { name: "Tools", items: technicalSkills },
];

export function Skills() {
  const [picked, setPicked] = useState(coreCompetencies[0].name);
  const skill = [...coreCompetencies, ...technicalSkills].find((s) => s.name === picked)!;
  const Icon = skill.icon;
  return (
    <div className="skills">
      <div>
        {groups.map((g) => (
          <div key={g.name} className="group" role="group" aria-label={g.name}>
            <h3>{g.name}</h3>
            <div className="chips">
              {g.items.map((s) => (
                <button key={s.name} type="button" aria-pressed={s.name === picked} aria-controls="skill-story" onClick={() => setPicked(s.name)}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="story" id="skill-story" aria-live="polite">
        <Icon size={40} strokeWidth={1.75} aria-hidden />
        <h3>{skill.name}</h3>
        <p>{skill.story}</p>
      </div>
    </div>
  );
}
