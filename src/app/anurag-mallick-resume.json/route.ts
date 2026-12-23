import { resume } from "@/lib/data/resume";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** JSON Resume format, https://jsonresume.org/schema */
export function GET() {
  return Response.json({
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: resume.name, label: resume.title, email: resume.email, url: resume.website, summary: resume.summary,
      location: { city: "Bengaluru", region: "Karnataka", countryCode: "IN" },
      profiles: [
        { network: "LinkedIn", username: "anuragmallick", url: site.linkedin },
        { network: "GitHub", username: "anurag-mallick", url: site.github },
      ],
    },
    work: resume.experience.map((e) => ({ name: e.company, position: e.role, location: e.location, startDate: e.start, endDate: e.end, summary: e.summary, highlights: e.points })),
    education: resume.education.map((e) => ({ institution: e.school, studyType: e.degree, startDate: e.start, endDate: e.end })),
    certificates: resume.certifications.map((c) => ({ name: c.name, issuer: c.issuer })),
    skills: resume.skills.map((s) => ({ name: s.group, keywords: s.items })),
    projects: resume.projects.map((p) => ({ name: p.name, description: p.text, url: p.url })),
    awards: resume.awards.map((title) => ({ title })),
  });
}
