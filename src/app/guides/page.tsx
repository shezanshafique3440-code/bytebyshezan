import Link from "@/components/link";
import { GuideList } from "@/components/guide-list";
import { NoGuides } from "@/components/no-guides";
import { getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { topics } from "@/lib/topics";
import { siteConfig } from "@/site.config";

export const metadata = pageMetadata(
  "All guides",
  `Every practical AI guide on ${siteConfig.name}, newest first, for small business owners and beginner developers.`,
  "/guides/",
);

export default async function GuidesPage() {
  const guides = await getGuides();
  return (
    <div className="wrap article">
      <h1>All guides</h1>
      <ul className="inline-links">
        {topics.map(({ slug, name }) => (
          <li key={slug}>
            <Link href={`/topics/${slug}/`}>{name}</Link>
          </li>
        ))}
        <li>
          <Link href="/search/">Search</Link>
        </li>
      </ul>
      <div className="listing">
        {guides.length > 0 ? (
          <GuideList guides={guides} headingLevel="h2" showTopic />
        ) : (
          <NoGuides guides={guides} />
        )}
      </div>
    </div>
  );
}
