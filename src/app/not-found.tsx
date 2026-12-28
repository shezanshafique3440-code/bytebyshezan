import type { Metadata } from "next";
import Link from "@/components/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn’t exist. Go to the homepage, all guides or search.",
};

export default function NotFound() {
  return (
    <div className="wrap article">
      <h1>Page not found</h1>
      <p className="article-lead">
        The address may be mistyped, or the page may have moved.
      </p>
      <ul className="inline-links">
        <li>
          <Link href="/">Go to the homepage</Link>
        </li>
        <li>
          <Link href="/guides/">See all guides</Link>
        </li>
        <li>
          <Link href="/search/">Search the guides</Link>
        </li>
      </ul>
    </div>
  );
}
