import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { Footer, Header } from "@/components/home/Chrome";
import { ContactForm } from "@/components/home/ContactForm";
import { Dispatch } from "@/components/home/Dispatch";
import { Journey } from "@/components/home/Journey";
import { LocalTime } from "@/components/home/LocalTime";
import { Reconcile } from "@/components/home/Reconcile";
import { Skills } from "@/components/home/Skills";
import { certifications } from "@/lib/data/skills";
import { articles, awards, builds, changes, figures, projects } from "@/lib/data/work";
import { site } from "@/lib/site";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <div className="site">
      <a className="skip" href="#results">Skip to results</a>
      <Header />
      <main>
        <Journey>
          <section className="band results" id="results">
            <h2>What changed because of the work</h2>
            <div className="split">
              <ul className="changes">
                {changes.map((c) => (
                  <li key={c.what}>
                    <h3>{c.what} <span>{c.where}</span></h3>
                    <div className="bar"><i style={{ width: `${c.a}%` }} /><b>Before: {c.from}</b></div>
                    <div className="bar after"><i style={{ width: `${c.b}%` }} /><b>After: {c.to}</b></div>
                  </li>
                ))}
              </ul>
              <dl className="figures">
                {figures.map((f) => <div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}
              </dl>
            </div>
          </section>
        </Journey>

        <section className="band work" id="work">
          <h2>Selected work</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.id} id={p.id}>
                <details name="project">
                  <summary>
                    <span className="lead"><strong>{p.title}</strong><span className="area">{p.area}</span></span>
                    <span className="gist">{p.text}</span>
                    <span className="nums">{p.results.map(([v, l]) => <span key={l}><b>{v}</b> {l}</span>)}</span>
                    <Plus className="sign" size={24} aria-hidden />
                  </summary>
                  <div className="tale">
                    <div><h3>The problem</h3><p>{p.problem}</p></div>
                    <div><h3>What I did</h3><ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul></div>
                    <div><h3>What changed</h3><p>{p.outcome}</p></div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
          <h2 className="sub">Built and shipped</h2>
          <ul className="builds">
            {builds.map((b) => (
              <li key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <p className="tech">{b.tech}</p>
                <p className="links">
                  {b.live && <a href={b.live} {...ext} aria-label={`Open ${b.title}`}>Open app <ArrowUpRight size={16} aria-hidden /></a>}
                  <a href={b.code} {...ext} aria-label={`${b.title} source code`}>Source code <ArrowUpRight size={16} aria-hidden /></a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="band hands" id="try">
          <h2>Try two problems I have worked on</h2>
          <p className="lead">Simplified versions with sample data. More are in the <Link href="/apps">lab</Link>.</p>
          <div className="tries"><Reconcile /><Dispatch /></div>
        </section>

        <section className="band know" id="skills">
          <h2>Skills, and where I used them</h2>
          <Skills />
        </section>

        <section className="band more-band">
          <div>
            <h2>Writing</h2>
            <ul className="rows">
              {articles.map((a) => (
                <li key={a.href}><a href={a.href} {...ext}>{a.title} <ArrowUpRight size={18} aria-hidden /></a><p>{a.text}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Certifications</h2>
            <ul className="rows">
              {certifications.map((c) => (
                <li key={c.name}><strong>{c.name}</strong><p>{[c.issuer, c.date, c.credentialId && `ID ${c.credentialId}`].filter(Boolean).join(", ")}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Awards</h2>
            <ul className="rows">{awards.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </section>

        <section className="band contact" id="contact">
          <div>
            <h2>Next stop: your team?</h2>
            <p>I am open to senior product roles, collaborations and speaking about AI in fintech.</p>
            <LocalTime />
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.linkedin} {...ext}>LinkedIn</a></li>
              <li><a href={site.resume} {...ext}>Resume</a></li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}
