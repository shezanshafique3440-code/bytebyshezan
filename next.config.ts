import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { siteUrl } from "./src/site.config";

export default function config(phase: string): NextConfig {
  // The flag stops build workers, which also load this file, from repeating it.
  if (!siteUrl && phase === PHASE_PRODUCTION_BUILD && !process.env.SITE_URL_WARNED) {
    process.env.SITE_URL_WARNED = "1";
    console.warn(`
⚠ WARNING: "url" is blank in src/site.config.ts.
  The site will build, but without canonical links, share images, sitemap.xml,
  feed.xml, or WebSite and breadcrumb data. Set "url" before you publish.
`);
  }

  return {
    output: "export",
    // Writes /guides/x/index.html, which any static host serves without rewrites.
    trailingSlash: true,
    // Files named *.site.ts(x) need the site's full address, so they are routes only
    // once it is set.
    pageExtensions: ["tsx", "ts", ...(siteUrl ? ["site.tsx", "site.ts"] : [])],
    // Stops "next dev" from adding an AGENTS.md file to the repository.
    agentRules: false,
    experimental: { agentUpgrade: false },
  };
}
