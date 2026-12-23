import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Career } from "@/components/home/Career";
import { Chapter } from "@/components/home/Chapter";
import { Footer, Header } from "@/components/home/Chrome";
import { ContactForm } from "@/components/home/ContactForm";
import { Dispatch } from "@/components/home/Dispatch";
import { Hero } from "@/components/home/Hero";
import { LocalTime } from "@/components/home/LocalTime";
import { Process } from "@/components/home/Process";
import { Reconcile } from "@/components/home/Reconcile";
import { areas } from "@/lib/data/areas";
import { certifications } from "@/lib/data/skills";
import { articles, awards, builds } from "@/lib/data/work";
import { site } from "@/lib/site";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <div className="site">
      <a className="skip" href="#payroll">Skip to work</a>
      <Header />
      <main>
        <Hero />
        {areas.map((area) => (
          <Chapter key={area.id} area={area}>
            {area.id === "data" && (
              <>
                <h3 className="sub">Tools I have built myself</h3>
              <ul className="builds">
                {builds.map((b) => (
                  <li key={b.title}>
                    <h4>{b.title}</h4>
                    <p>{b.text}</p>
                    <p className="tech">{b.tech}</p>
                    <p className="links">
                      {b.live && <a href={b.live} {...ext} aria-label={`Open ${b.title}`}>Open app <ArrowUpRight size={16} aria-hidden /></a>}
                      <a href={b.code} {...ext} aria-label={`${b.title} source code`}>Source code <ArrowUpRight size={16} aria-hidden /></a>
                    </p>
                  </li>
                ))}
              </ul>
              </>
            )}
          </Chapter>
        ))}
        <Process />

        <section className="band hands" id="try">
          <h2>Try two problems I have worked on</h2>
          <p className="lead">Simplified versions with sample data. More are in the <Link href="/apps">lab</Link>.</p>
          <div className="tries"><Reconcile /><Dispatch /></div>
        </section>

        <Career />

        <section className="band more-band" id="more">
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
            <h2>Let us talk about your product</h2>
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
