import { roles } from "./areas";
import { certifications, technicalSkills } from "./skills";
import { awards, builds } from "./work";
import { site } from "@/lib/site";

/**
 * One resume, used for the resume page, the Word, text and JSON files, and the
 * structured data that search engines read. Edit experience.ts, not the outputs.
 */
const dates: Record<string, [string, string?]> = {
  bluspring: ["2025-06"],
  avance: ["2023-09", "2025-06"],
  shiprocket: ["2021-05", "2023-09"],
  "3m": ["2020-05", "2020-06"],
  mba: ["2019", "2021"],
  metro: ["2016-06", "2019-06"],
  nit: ["2012", "2016"],
};

const entries = roles.map((r) => ({
  id: r.id,
  role: r.role.replace(" - ", ", "),
  company: r.company,
  location: r.location,
  period: r.period.replace(/ [–-] /, " to "),
  start: dates[r.id][0],
  end: dates[r.id][1],
  type: r.type,
  summary: r.description,
  points: r.achievements.map((a) => a.replaceAll("**", "")),
}));

const degrees: Record<string, { degree: string; school: string }> = {
  mba: { degree: "Master of Business Administration (MBA)", school: "Indian Institute of Management (IIM) Lucknow" },
  nit: { degree: "Bachelor of Technology (B.Tech)", school: "National Institute of Technology (NIT) Nagpur" },
};

export const resume = {
  name: site.name,
  title: "Product Manager",
  location: "Bangalore (Bengaluru), India",
  email: site.email,
  linkedin: site.linkedin,
  website: `${site.url}/`,
  summary:
    "Product manager working on payroll, fintech, logistics and AI products. Took a no-code employer of record (EOR) and global payroll platform to 500+ clients and €275,000+ ARR in 6 months, connected 17+ logistics partners, and cut order mismatch from 20% to under 0.5%. MBA from IIM Lucknow and B.Tech from NIT Nagpur. Open to senior product roles.",
  skills: [
    { group: "Product", items: ["Product management", "Product ownership", "Product roadmapping", "Requirement gathering", "User research", "A/B testing", "Agile", "Design thinking", "Stakeholder management", "Program management", "Process improvement"] },
    { group: "Domains", items: ["Payroll", "Global payroll", "Employer of record (EOR)", "Fintech", "SaaS", "Logistics", "Supply chain", "E-commerce", "Returns management", "Procurement"] },
    { group: "AI and data", items: ["AI integration", "LLM", "ChatGPT", "AI agents", "n8n automation", "Machine learning reconciliation", "Data analytics", "Data visualization", "SQL"] },
    { group: "Tools and integrations", items: [...technicalSkills.map((t) => t.name).filter((n) => n !== "SQL"), "Salesforce CRM", "Paychex", "Google Maps API", "API integration"] },
  ],
  experience: entries.filter((e) => e.type === "work"),
  education: entries.filter((e) => e.type === "education").map((e) => ({ ...e, ...degrees[e.id] })),
  certifications: certifications.map((c) => ({ name: c.name, issuer: c.issuer, date: c.date })),
  awards,
  projects: builds.map((b) => ({ name: b.title, text: b.text, tech: b.tech, url: b.live ?? b.code })),
};

export const resumeFiles = {
  docx: "/anurag-mallick-resume.docx",
  txt: "/anurag-mallick-resume.txt",
  json: "/anurag-mallick-resume.json",
};

export function resumeText() {
  const out: string[] = [
    resume.name, resume.title, `${resume.location} | ${resume.email}`, resume.linkedin, resume.website, "",
    "SUMMARY", resume.summary, "",
    "SKILLS", ...resume.skills.map((s) => `${s.group}: ${s.items.join(", ")}`), "",
    "WORK EXPERIENCE",
  ];
  for (const e of resume.experience) out.push(`${e.role}`, `${e.company}, ${e.location}`, e.period, e.summary, ...e.points.map((p) => `- ${p}`), "");
  out.push("EDUCATION");
  for (const e of resume.education) out.push(e.degree, `${e.school}`, e.period, "");
  out.push("CERTIFICATIONS", ...resume.certifications.map((c) => `- ${[c.name, c.issuer, c.date].filter(Boolean).join(", ")}`), "");
  out.push("PROJECTS", ...resume.projects.map((p) => `- ${p.name}: ${p.text} ${p.tech}. ${p.url}`), "");
  out.push("AWARDS", ...resume.awards.map((a) => `- ${a}`), "");
  return out.join("\n");
}
