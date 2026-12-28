// The ".site" in this filename means it is built only when the site's url is set.
// See pageExtensions in next.config.ts.
import { getGuides } from "@/lib/guides";
import { caseStudies } from "@/lib/projects";
import { topics } from "@/lib/topics";
import { escapeXml, xmlResponse } from "@/lib/xml";
import { siteConfig, siteUrl } from "@/site.config";

export const dynamic = "force-static";

export async function GET() {
  const guides = await getGuides();
  // Search is left out because it is marked noindex, and empty topics have nothing
  // to find yet.
  const pages: { path: string; updated?: string }[] = [
    { path: "/" },
    { path: "/guides/" },
    ...topics
      .filter((topic) => guides.some((guide) => guide.topic === topic))
      .map(({ slug }) => ({ path: `/topics/${slug}/` })),
    ...guides.map(({ slug, updated }) => ({ path: `/guides/${slug}/`, updated })),
    ...caseStudies.map(({ slug }) => ({ path: `/projects/${slug}/` })),
    ...(siteConfig.hirePage ? [{ path: siteConfig.hirePage }] : []),
    ...siteConfig.footerNav.map(({ href }) => ({ path: href })),
  ];
  const urls = pages.map(
    ({ path, updated }) =>
      `  <url><loc>${escapeXml(siteUrl + path)}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ""}</url>`,
  );
  return xmlResponse(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`,
  );
}
