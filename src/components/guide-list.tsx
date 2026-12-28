import Link from "@/components/link";
import { type Guide, formatDate } from "@/lib/guides";

type Props = {
  guides: Guide[];
  headingLevel?: "h2" | "h3";
  showTopic?: boolean;
};

export function GuideList({
  guides,
  headingLevel: Heading = "h3",
  showTopic = false,
}: Props) {
  return (
    <ul className="guide-list">
      {guides.map((guide) => (
        <li key={guide.slug}>
          <Heading>
            <Link href={`/guides/${guide.slug}/`}>{guide.title}</Link>
          </Heading>
          <p>{guide.description}</p>
          <p className="meta">
            {guide.draft && <span className="highlight label">Draft</span>}
            {showTopic && `${guide.topic.name}, `}
            <time dateTime={guide.date}>{formatDate(guide.date)}</time>,{" "}
            {guide.minutes} min read
          </p>
        </li>
      ))}
    </ul>
  );
}
