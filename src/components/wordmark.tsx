import { firstWord, siteConfig } from "@/site.config";

/** Highlights the first word of a CamelCase site name. */
export function Wordmark() {
  const first = firstWord(siteConfig.name);
  return (
    <>
      {first && <span className="highlight">{first}</span>}
      {siteConfig.name.slice(first.length)}
    </>
  );
}
