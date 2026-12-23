import { FileText, Mail } from "lucide-react";
import { areas } from "@/lib/data/areas";
import { site } from "@/lib/site";
import { HeroArt } from "./HeroArt";
import { JumpLink } from "./Nav";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="stage">
        <div className="intro">
          <h1>Product manager for complex operations</h1>
          <p>
            I work on payroll, logistics and AI products. I find the real problem, agree what to
            build, ship it and measure what changed.
          </p>
          <div className="actions">
            <JumpLink className="btn main" id="contact"><Mail size={18} aria-hidden /> Contact me</JumpLink>
            <a className="btn" href={site.resume} target="_blank" rel="noopener noreferrer"><FileText size={18} aria-hidden /> View resume</a>
          </div>
        </div>
        <HeroArt area="all" />
      </div>
      <nav className="pick" aria-label="Areas of work">
        <p>What are you hiring for?</p>
        <ul>{areas.map((a) => <li key={a.id}><JumpLink id={a.id} data-area={a.id}>{a.label}</JumpLink></li>)}</ul>
      </nav>
    </section>
  );
}
