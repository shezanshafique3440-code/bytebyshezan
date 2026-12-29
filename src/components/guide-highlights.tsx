import type { ReactNode } from "react";
import { ChatbotCostArt } from "@/components/illustrations/chatbot-cost";
import { FirstTaskArt } from "@/components/illustrations/first-task";
import Link from "@/components/link";
import { NoGuides } from "@/components/no-guides";
import { type Guide, formatDate } from "@/lib/guides";

/** Drawings for guides that may lead the homepage. A guide without one still works. */
const illustrations: Record<string, ReactNode> = {
  "ai-chatbot-cost-small-business": <ChatbotCostArt />,
  "pick-your-first-ai-task": <FirstTaskArt />,
};

const otherGuides = 5;

/** One lead guide, the newest featured one, then the rest as a short list. */
export function GuideHighlights({ guides }: { guides: Guide[] }) {
  const lead = guides.find(({ featured }) => featured) ?? guides[0];
  const others = guides.filter((guide) => guide !== lead).slice(0, otherGuides);
  const illustration = lead && illustrations[lead.slug];

  return (
    <section id="guides" className="wrap quiet" aria-labelledby="guides-title">
      <div className="section-head">
        <h2 id="guides-title">Guides</h2>
        <Link href="/guides/">See all guides</Link>
      </div>
      {lead ? (
        <>
          <ul className="path-links">
            <li>
              <Link className="button button-plain" href="/topics/ai-for-business/">I run a business</Link>
            </li>
            <li>
              <Link className="button button-plain" href="/topics/build-guides/">I’m learning to code</Link>
            </li>
          </ul>
          <div className="guide-highlights">
            <article className="lead-guide whole-link">
              {illustration && <div className="visual">{illustration}</div>}
              <h3>
                <Link href={`/guides/${lead.slug}/`}>{lead.title}</Link>
              </h3>
              <p>{lead.description}</p>
              <p className="meta">
                {lead.topic.name}, <time dateTime={lead.date}>{formatDate(lead.date)}</time>,{" "}
                {lead.minutes} min read
              </p>
            </article>
            {others.length > 0 && (
              <ul className="compact-guides">
                {others.map((guide) => (
                  <li key={guide.slug} className="whole-link">
                    <p className="meta">
                      {guide.draft && <span className="highlight label">Draft</span>}
                      {guide.topic.name}
                    </p>
                    <h3>
                      <Link href={`/guides/${guide.slug}/`}>{guide.title}</Link>
                    </h3>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      ) : (
        <NoGuides guides={guides} />
      )}
    </section>
  );
}
