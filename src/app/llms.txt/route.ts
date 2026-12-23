import { resumeFiles, resumeText } from "@/lib/data/resume";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** A plain summary for AI search and recruiting assistants. */
export function GET() {
  const text = `# ${site.name}\n\n> ${site.description}\n\n- Resume page: ${site.url}/resume/\n- Word: ${site.url}${resumeFiles.docx}\n- JSON Resume: ${site.url}${resumeFiles.json}\n- Contact: ${site.url}/#contact\n\n${resumeText()}`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
