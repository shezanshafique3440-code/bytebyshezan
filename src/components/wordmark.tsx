import { siteConfig } from "@/site.config";

/** Highlights the first word of a CamelCase site name. */
export function Wordmark() {
  const [first] = siteConfig.name.match(/^[A-Z][a-z]+/) ?? [""];
  return (
    <>
      {first && <span className="highlight">{first}</span>}
      {siteConfig.name.slice(first.length)}
    </>
  );
}
