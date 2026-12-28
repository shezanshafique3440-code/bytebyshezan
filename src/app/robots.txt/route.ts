import { siteUrl } from "@/site.config";

export const dynamic = "force-static";

export function GET() {
  const lines = ["User-agent: *", "Allow: /"];
  if (siteUrl) lines.push("", `Sitemap: ${siteUrl}/sitemap.xml`);
  return new Response(`${lines.join("\n")}\n`);
}
