import Link from "@/components/link";
import { Suspense } from "react";
import { Search, SearchPlaceholder } from "@/components/search";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/site.config";

export const metadata = {
  ...pageMetadata(
    "Search",
    `Search every guide on ${siteConfig.name} and jump to the matching section.`,
    "/search/",
  ),
  // Every ?q= address serves this same page, so this keeps them all out of search
  // engines. Don't also block it in robots.txt: a blocked page's noindex is never read.
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="wrap article">
      <h1>Search the guides</h1>
      <noscript>
        <p className="article-lead">
          Search needs JavaScript. You can still <Link href="/guides/">browse all guides</Link>.
        </p>
      </noscript>
      <Suspense fallback={<SearchPlaceholder />}>
        <Search />
      </Suspense>
    </div>
  );
}
