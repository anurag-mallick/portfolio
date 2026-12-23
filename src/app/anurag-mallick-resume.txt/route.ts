import { resumeText } from "@/lib/data/resume";

export const dynamic = "force-static";
export const GET = () => new Response(resumeText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
