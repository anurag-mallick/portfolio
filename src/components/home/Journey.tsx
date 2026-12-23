"use client";

import { useState } from "react";
import { FileText, Mail } from "lucide-react";
import { lines, matches, stops, topics, type Line, type TopicId } from "@/lib/data/journey";
import { withTransition } from "@/lib/transition";
import { site } from "@/lib/site";
import { RouteMap } from "./RouteMap";

/** Renders the **bold** spans used in experience.ts. */
function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Topics({ topic, onPick }: { topic: TopicId | null; onPick: (t: TopicId | null) => void }) {
  return (
    <div className="chips" role="group" aria-label="Filter career by topic">
      <button type="button" aria-pressed={!topic} onClick={() => onPick(null)}>Everything</button>
      {topics.map((t) => (
        <button key={t.id} type="button" aria-pressed={topic === t.id} onClick={() => onPick(topic === t.id ? null : t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function Journey({ children }: { children: React.ReactNode }) {
  const [topic, setTopic] = useState<TopicId | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const shown = stops.map((s) => {
    const hits = s.item.achievements.filter((a) => matches(a, topic));
    return { ...s, hits, quiet: !!topic && hits.length === 0 };
  });
  const count = shown.reduce((n, s) => n + s.hits.length, 0);
  const lit = shown.filter((s) => !s.quiet).length;
  const label = topics.find((t) => t.id === topic)?.label.replace(/^(Payroll|Logistics|Procurement|Data)/, (w) => w.toLowerCase());

  return (
    <>
      <section className="hero" id="top">
        <div className="intro">
          <h1>I build payroll, logistics and AI products</h1>
          <p>
            Product manager in Bangalore. I started with ₹4,000+ Cr of metro rail tenders in Nagpur
            and now lead digital initiatives for payroll and finance.
          </p>
          <div className="actions">
            <a className="btn main" href="#contact"><Mail size={18} aria-hidden /> Contact me</a>
            <a className="btn" href={site.resume} target="_blank" rel="noopener noreferrer"><FileText size={18} aria-hidden /> View resume</a>
          </div>
        </div>
        <RouteMap topic={topic} />
        <RouteMap topic={topic} tall />
        <ul className="key" aria-label="Map lines">
          {(Object.keys(lines) as Line[]).map((l) => <li key={l} className={l}>{lines[l]}</li>)}
        </ul>
      </section>

      {children}

      <section className="band career" id="career">
        <div className="head">
          <h2>Career, stop by stop</h2>
          <Topics topic={topic} onPick={(t) => withTransition(() => setTopic(t))} />
          <p className="count" role="status">
            {topic ? `${count} results in ${label}, across ${lit} ${lit === 1 ? "stop" : "stops"}` : "Pick a topic to see only the work that relates to it."}
          </p>
        </div>
        <div className="ride">
        <div className="track" aria-hidden="true"><div className="car"><i /><i /><i /></div></div>
        <ol className="stops">
          {shown.map((s) => {
            const all = !!topic || !!open[s.id];
            const list = all ? s.hits : s.hits.slice(0, 3);
            const more = s.hits.length - 3;
            return (
              <li key={s.id} id={s.id} className={s.quiet ? `${s.line} quiet` : s.line} style={{ viewTransitionName: `stop-${s.id}` }}>
                <div className="when">{s.item.period}</div>
                <div className="what">
                  <h3>{s.item.role}</h3>
                  <p className="org">{s.item.company} <span>{s.item.location}</span></p>
                  {!s.quiet && <p>{s.item.description}</p>}
                  {list.length > 0 && (
                    <ul>{list.map((a) => <li key={a}><Rich text={a} /></li>)}</ul>
                  )}
                  {!topic && more > 0 && (
                    <button type="button" className="more" aria-expanded={!!open[s.id]} onClick={() => setOpen({ ...open, [s.id]: !open[s.id] })}>
                      {open[s.id] ? "Show fewer" : `Show ${more} more`}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </section>
    </>
  );
}
