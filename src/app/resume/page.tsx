import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { Footer, Header } from "@/components/home/Chrome";
import { PrintButton } from "@/components/home/PrintButton";
import { resume, resumeFiles } from "@/lib/data/resume";
import { site } from "@/lib/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const title = `${resume.name} resume, ${resume.title} in Bangalore`;

export const metadata: Metadata = {
  title,
  description: resume.summary,
  alternates: { canonical: `${site.url}/resume/` },
  openGraph: { title, description: resume.summary, url: `${site.url}/resume/`, type: "profile", images: [`${site.url}/og-image.png`] },
};

export default function ResumePage() {
  return (
    <div className="site">
      <Header />
      <main className="resume">
        <div className="files">
          <a className="btn main" href={`${base}${resumeFiles.docx}`} download><FileText size={18} aria-hidden /> Download Word file</a>
          <PrintButton />
          <a href={`${base}${resumeFiles.txt}`}>Plain text</a>
          <a href={`${base}${resumeFiles.json}`}>JSON Resume</a>
        </div>
        <article>
          <h1>{resume.name}</h1>
          <p className="title">{resume.title}</p>
          <p>{resume.location} | <a href={`mailto:${resume.email}`}>{resume.email}</a></p>
          <p><a href={resume.linkedin}>{resume.linkedin.replace("https://www.", "").replace(/\/$/, "")}</a> | <a href={resume.website}>{resume.website.replace("https://", "").replace(/\/$/, "")}</a></p>

          <h2>Summary</h2>
          <p>{resume.summary}</p>

          <h2>Skills</h2>
          {resume.skills.map((s) => <p key={s.group}><strong>{s.group}:</strong> {s.items.join(", ")}</p>)}

          <h2>Work Experience</h2>
          {resume.experience.map((e) => (
            <section key={e.id}>
              <h3>{e.role}</h3>
              <p className="where">{e.company}, {e.location} <span>{e.period}</span></p>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </section>
          ))}

          <h2>Education</h2>
          {resume.education.map((e) => (
            <section key={e.id}><h3>{e.degree}</h3><p className="where">{e.school} <span>{e.period}</span></p></section>
          ))}

          <h2>Certifications</h2>
          <ul>{resume.certifications.map((c) => <li key={c.name}>{[c.name, c.issuer, c.date].filter(Boolean).join(", ")}</li>)}</ul>

          <h2>Projects</h2>
          <ul>{resume.projects.map((p) => <li key={p.name}><a href={p.url}>{p.name}</a>: {p.text} {p.tech}.</li>)}</ul>

          <h2>Awards</h2>
          <ul>{resume.awards.map((a) => <li key={a}>{a}</li>)}</ul>
        </article>
      </main>
      <Footer />
    </div>
  );
}
