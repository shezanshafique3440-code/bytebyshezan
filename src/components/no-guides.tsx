import Link from "@/components/link";
import type { Guide } from "@/lib/guides";
import { type Topic, topics } from "@/lib/topics";
import { siteConfig } from "@/site.config";

/** Shown in place of a list. Points to topics that do have something to read. */
export function NoGuides({ topic, guides }: { topic?: Topic; guides: Guide[] }) {
  const alternatives = topics.filter((option) =>
    guides.some((guide) => guide.topic === option),
  );
  return (
    <div className="no-guides">
      <p>
        {topic && guides.length > 0
          ? `There are no guides on ${topic.name} yet.`
          : "No guides have been published yet."}
        {siteConfig.email && (
          <>
            {" "}
            If there’s something you’d like explained,{" "}
            <a href={`mailto:${siteConfig.email}`}>email me</a>.
          </>
        )}
      </p>
      {alternatives.length > 0 && (
        <p>
          You can read{" "}
          {alternatives.map(({ slug, name }, index) => (
            <span key={slug}>
              {index > 0 && " or "}
              <Link href={`/topics/${slug}/`}>{name}</Link>
            </span>
          ))}{" "}
          now.
        </p>
      )}
    </div>
  );
}
