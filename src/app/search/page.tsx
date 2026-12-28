import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Search } from "@/components/search";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "Search",
  description: `Search every guide on ${siteConfig.name}.`,
  alternates: siteConfig.url ? { canonical: "/search/" } : undefined,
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
      <Suspense>
        <Search />
      </Suspense>
    </div>
  );
}
