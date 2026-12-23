import { Document, ExternalHyperlink, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import { resume } from "@/lib/data/resume";

export const dynamic = "force-static";

/** Single column, standard headings and real bullets: the layout applicant tracking systems read reliably. */
const heading = (text: string) => new Paragraph({ text, heading: HeadingLevel.HEADING_1, keepNext: true });
const line = (text: string, bold = false, keepNext = false) => new Paragraph({ children: [new TextRun({ text, bold })], keepNext });
const bullet = (text: string) => new Paragraph({ text, bullet: { level: 0 } });
const link = (url: string) => new Paragraph({ children: [new ExternalHyperlink({ link: url, children: [new TextRun({ text: url, style: "Hyperlink" })] })] });

export async function GET() {
  const doc = new Document({
    title: `${resume.name}, ${resume.title}, resume`,
    creator: resume.name,
    subject: resume.title,
    keywords: resume.skills.flatMap((s) => s.items).join(", "),
    styles: {
      default: {
        document: { run: { font: "Calibri", size: 21 }, paragraph: { spacing: { after: 50, line: 259 } } },
        title: { run: { font: "Calibri", size: 38, bold: true, color: "121C2C" }, paragraph: { spacing: { after: 20 } } },
        heading1: { run: { font: "Calibri", size: 25, bold: true, color: "1F4B99" }, paragraph: { spacing: { before: 240, after: 80 } } },
        heading2: { run: { font: "Calibri", size: 22, bold: true, color: "121C2C" }, paragraph: { spacing: { before: 140, after: 20 } } },
      },
    },
    sections: [
      {
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 900, bottom: 900, left: 1000, right: 1000 } } },
        children: [
          new Paragraph({ text: resume.name, heading: HeadingLevel.TITLE }),
          line(resume.title, true),
          line(`${resume.location} | ${resume.email}`),
          link(resume.linkedin),
          link(resume.website),
          heading("Summary"),
          line(resume.summary),
          heading("Skills"),
          ...resume.skills.map((s) => new Paragraph({ children: [new TextRun({ text: `${s.group}: `, bold: true }), new TextRun(s.items.join(", "))] })),
          heading("Work Experience"),
          ...resume.experience.flatMap((e) => [
            new Paragraph({ text: e.role, heading: HeadingLevel.HEADING_2, keepNext: true }),
            line(`${e.company}, ${e.location}`, false, true),
            line(e.period, false, true),
            ...e.points.map(bullet),
          ]),
          heading("Education"),
          ...resume.education.flatMap((e) => [
            new Paragraph({ text: e.degree, heading: HeadingLevel.HEADING_2, keepNext: true }),
            line(e.school, false, true),
            line(e.period),
          ]),
          heading("Certifications"),
          ...resume.certifications.map((c) => bullet([c.name, c.issuer, c.date].filter(Boolean).join(", "))),
          heading("Projects"),
          ...resume.projects.map((p) => bullet(`${p.name}: ${p.text} ${p.tech}.`)),
          heading("Awards"),
          ...resume.awards.map(bullet),
        ],
      },
    ],
  });
  return new Response(new Uint8Array(await Packer.toBuffer(doc)), {
    headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  });
}
