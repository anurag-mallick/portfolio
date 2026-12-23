import type { MetadataRoute } from "next";
import { allApps } from "@/lib/data/apps";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/resume/", "/apps/", ...allApps.map((a) => `${a.link}/`)].map((path) => ({ url: `${site.url}${path}` }));
}
