import { FileText, Mail } from "lucide-react";
import Link from "next/link";
import { areas } from "@/lib/data/areas";
import { ImpactChart } from "./ImpactChart";
import { JumpLink } from "./Nav";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="stage">
        <div className="intro">
          <h1>Product manager for payroll, logistics and AI</h1>
          <p>
            I turn complex operations into products that work. I find the real problem, agree what
            to build, ship it and measure what changed. Based in Bangalore and open to senior roles.
          </p>
          <div className="actions">
            <JumpLink className="btn main" id="contact"><Mail size={18} aria-hidden /> Contact me</JumpLink>
            <Link className="btn" href="/resume"><FileText size={18} aria-hidden /> View resume</Link>
          </div>
        </div>
        <ImpactChart />
      </div>
      <nav className="pick" aria-label="Areas of work">
        <p>What are you hiring for?</p>
        <ul>{areas.map((a) => <li key={a.id}><JumpLink id={a.id} data-area={a.id}>{a.label}</JumpLink></li>)}</ul>
      </nav>
    </section>
  );
}
