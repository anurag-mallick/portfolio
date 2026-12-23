"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { allApps } from "@/lib/data/apps";
import { areas, roles } from "@/lib/data/areas";
import { technicalSkills } from "@/lib/data/skills";
import { articles, loop, projects } from "@/lib/data/work";
import { site } from "@/lib/site";
import { flipTheme } from "./ThemeToggle";

interface Entry {
  label: string;
  kind: string;
  find?: string;
  href?: string;
  run?: () => void | Promise<string>;
}

const profile = `${site.name}
${site.description}
Results: €275,000+ ARR in 6 months from a new employer of record platform with 500+ clients; order mismatch cut from 20% to under 0.5%; ₹3.5+ Cr saved through contract optimisation.
${site.linkedin}
${site.url}`;

const entries: Entry[] = [
  { label: "Contact", kind: "Go to", href: "/#contact", find: "email message hire" },
  { label: "Resume", kind: "Go to", href: "/resume", find: "cv pdf word download ats" },
  { label: "LinkedIn", kind: "Open", href: site.linkedin },
  { label: "GitHub", kind: "Open", href: site.github },
  {
    label: "Copy a short profile",
    kind: "Action",
    find: "recruiter summary bio share",
    run: () => navigator.clipboard.writeText(profile).then(() => "Profile copied", () => "Copying was blocked by the browser"),
  },
  { label: "Switch light or dark", kind: "Action", find: "theme mode", run: flipTheme },
  ...areas.map((a) => ({ label: a.label, kind: "Area", href: `/#${a.id}`, find: a.intro })),
  ...roles.map((r) => ({ label: `${r.role.replace(" - ", ", ")}, ${r.company}`, kind: "Career", href: `/#${r.id}`, find: `${r.description} ${r.achievements.join(" ")}` })),
  ...projects.map((p) => ({ label: p.title, kind: "Work", href: `/#${p.id}`, find: `${p.kind} ${p.text}` })),
  ...loop.flatMap((l) => l.proof.map(([name, text]) => ({ label: name, kind: l.name, href: "/#process", find: text }))),
  ...technicalSkills.map((t) => ({ label: t.name, kind: "Tool", href: "/#process" })),
  ...articles.map((a) => ({ label: a.title, kind: "Article", href: a.href })),
  ...allApps.map((a) => ({ label: a.title, kind: "Lab", href: a.link, find: a.description })),
];

export function Palette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const [note, setNote] = useState("");

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return entries.slice(0, 10);
    return entries
      .map((e) => {
        const label = e.label.toLowerCase();
        const all = `${label} ${e.kind} ${e.find ?? ""}`.toLowerCase();
        if (!words.every((w) => all.includes(w))) return { e, score: 0 };
        return { e, score: label.startsWith(words[0]) ? 3 : words.every((w) => label.includes(w)) ? 2 : 1 };
      })
      .filter((r) => r.score)
      .sort((a, b) => Number(a.e.kind === "Lab") - Number(b.e.kind === "Lab") || b.score - a.score)
      .slice(0, 12)
      .map((r) => r.e);
  }, [query]);

  function open() {
    setQuery("");
    setAt(0);
    setNote("");
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function choose(e: Entry) {
    if (e.run) {
      const message = await e.run();
      if (message) setNote(message);
      else dialog.current?.close();
      return;
    }
    dialog.current?.close();
    if (e.href!.startsWith("http")) window.open(e.href, "_blank", "noopener,noreferrer");
    else {
      router.push(e.href!);
      const row = document.getElementById(e.href!.split("#")[1] ?? "")?.querySelector("details");
      if (row) row.open = true;
    }
  }

  function move(to: number) {
    const next = (to + results.length) % results.length;
    setAt(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!results.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); move(at + 1); }
    if (e.key === "ArrowUp") { e.preventDefault(); move(at - 1); }
    if (e.key === "Enter") { e.preventDefault(); void choose(results[at]); }
  }

  return (
    <>
      <button type="button" className="icon find" onClick={open} aria-label="Search the site" aria-keyshortcuts="Meta+K Control+K">
        <Search size={20} aria-hidden />
        <kbd aria-hidden="true">⌘K</kbd>
      </button>
      <dialog ref={dialog} className="palette" aria-label="Search the site" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div>
          <input
            id="palette-query" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" autoComplete="off"
            aria-activedescendant={results.length ? `palette-${at}` : undefined}
            aria-label="Search roles, projects, skills and demos" placeholder="Search roles, projects, skills and demos"
            value={query} onChange={(e) => { setQuery(e.target.value); setAt(0); setNote(""); }} onKeyDown={onKeyDown}
          />
          <ul id="palette-list" role="listbox" aria-label="Results" ref={list}>
            {results.map((e, i) => (
              <li key={`${e.kind}-${e.label}`} id={`palette-${i}`} role="option" aria-selected={i === at} onMouseMove={() => i !== at && setAt(i)} onClick={() => void choose(e)}>
                <span>{e.label}</span><em>{e.kind}</em>
              </li>
            ))}
          </ul>
          <p role="status">{note || (results.length ? "" : "Nothing matches. Try a company, a skill or a topic.")}</p>
        </div>
      </dialog>
    </>
  );
}
