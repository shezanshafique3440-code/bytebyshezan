import { CopyButton } from "@/components/copy-button";
import { siteUrl } from "@/site.config";

/** Ordinary links, so nothing loads from LinkedIn or WhatsApp until one is used. */
export function ShareLinks({ title, path }: { title: string; path: string }) {
  const url = siteUrl + path;
  return (
    <section className="share" aria-labelledby="share-title">
      <h2 id="share-title">Share this guide</h2>
      <div className="actions">
        <CopyButton label="Copy link" className="button button-plain" text={siteUrl ? url : undefined} />
        {siteUrl && (
          <>
            <a
              className="button button-plain"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            >
              LinkedIn
            </a>
            <a
              className="button button-plain"
              href={`https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`}
            >
              WhatsApp
            </a>
          </>
        )}
      </div>
    </section>
  );
}
