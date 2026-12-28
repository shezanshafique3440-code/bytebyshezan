import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { GuideList } from "@/components/guide-list";
import { NoGuides } from "@/components/no-guides";
import { getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { topics } from "@/lib/topics";
import { siteConfig } from "@/site.config";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ topic: slug }));
}

async function findTopic(params: Props["params"]) {
  const { topic } = await params;
  return topics.find(({ slug }) => slug === topic) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = await findTopic(params);
  return pageMetadata(
    topic.name,
    `${topic.name} on ${siteConfig.name}. ${topic.intro}`,
    `/topics/${topic.slug}/`,
  );
}

export default async function TopicPage({ params }: Props) {
  const topic = await findTopic(params);
  const guides = await getGuides();
  const matching = guides.filter((guide) => guide.topic === topic);
  return (
    <div className="wrap article">
      <h1>{topic.name}</h1>
      <p className="article-lead">{topic.intro}</p>
      <div className="listing">
        {matching.length > 0 ? (
          <GuideList guides={matching} headingLevel="h2" />
        ) : (
          <NoGuides topic={topic} guides={guides} />
        )}
      </div>
      <p className="article-back">
        <Link href="/guides/">See all guides</Link>
      </p>
    </div>
  );
}
