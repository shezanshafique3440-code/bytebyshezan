// Built only when the site's url is set. See pageExtensions in next.config.ts.
import { getGuides } from "@/lib/guides";
import { escapeXml, xmlResponse } from "@/lib/xml";
import { siteConfig, siteUrl } from "@/site.config";

export const dynamic = "force-static";

const rssDate = (date: string) => new Date(date).toUTCString();

export async function GET() {
  const guides = await getGuides();
  const items = guides.map((guide) => {
    const url = escapeXml(`${siteUrl}/guides/${guide.slug}/`);
    return `    <item>
      <title>${escapeXml(guide.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(guide.description)}</description>
      <category>${escapeXml(guide.topic.name)}</category>
      <dc:creator>${escapeXml(siteConfig.author.name)}</dc:creator>
      <pubDate>${rssDate(guide.date)}</pubDate>
    </item>`;
  });
  const lastUpdated = guides.map(({ updated }) => updated).sort().at(-1);
  return xmlResponse(`<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
${[
  `    <title>${escapeXml(siteConfig.name)}</title>`,
  `    <link>${siteUrl}/</link>`,
  `    <description>${escapeXml(siteConfig.description)}</description>`,
  "    <language>en</language>",
  `    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>`,
  ...(lastUpdated ? [`    <lastBuildDate>${rssDate(lastUpdated)}</lastBuildDate>`] : []),
  ...items,
].join("\n")}
  </channel>
</rss>`);
}
