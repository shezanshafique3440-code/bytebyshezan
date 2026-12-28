import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap article">
      <h1>Page not found</h1>
      <p className="article-lead">
        The address may be mistyped, or the page may have moved.
      </p>
      <p>
        <Link href="/guides/">See all guides</Link>
      </p>
    </div>
  );
}
