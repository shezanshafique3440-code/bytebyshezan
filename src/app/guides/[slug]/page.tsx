import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getGuides } from "@/lib/guides";
import { siteConfig } from "@/site.config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getGuides().map(({ slug }) => ({ slug }));
}

async function findGuide(params: Props["params"]) {
  const { slug } = await params;
  return getGuides().find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await findGuide(params);
  return {
    title: guide.title,
    description: guide.description,
    alternates: siteConfig.url
      ? { canonical: `/guides/${guide.slug}/` }
      : undefined,
    openGraph: {
      siteName: siteConfig.name,
      type: "article",
      publishedTime: guide.date,
      authors: [siteConfig.author.name],
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params);
  const back =
    guide.audience === "business"
      ? "More guides for business"
      : "More guides for developers";

  return (
    <article className="wrap article">
      <header>
        <h1>{guide.title}</h1>
        <p className="article-lead">{guide.description}</p>
        <p className="meta">
          By {siteConfig.author.name},{" "}
          <time dateTime={guide.date}>{formatDate(guide.date)}</time>,{" "}
          {guide.minutes} min read
        </p>
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: guide.html }} />
      <p className="article-back">
        <Link href={`/#${guide.audience}`}>{back}</Link>
      </p>
    </article>
  );
}
