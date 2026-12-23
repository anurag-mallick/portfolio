import type { NextConfig } from "next";

// GitHub Pages serves this site from /portfolio; Cloudflare serves it from the root.
const basePath = process.env.GITHUB_ACTIONS === "true" ? "/portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  // Emits apps/index.html, so /apps works on hosts that prefer folders over apps.html.
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
