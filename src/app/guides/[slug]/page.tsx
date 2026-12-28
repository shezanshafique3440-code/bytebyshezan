import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { AuthorPhoto } from "@/components/author-photo";
import { CopyCode } from "@/components/copy-code";
import { GuideList } from "@/components/guide-list";
import { JsonLd } from "@/components/json-ld";
import { ShareLinks } from "@/components/share-links";
import { calculatorPath } from "@/lib/chatbot-cost";
import { formatDate, getGuides, getNeighbours, getRelated } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbData, guideData } from "@/lib/structured-data";
import { hireHref, siteConfig } from "@/site.config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const guides = await getGuides();
  // Static export rejects an empty list, so an empty site builds one "not found" page.
  // Guide filenames can't start with an underscore, so it never clashes with a guide.
  if (guides.length === 0) return [{ slug: "_none" }];
  return guides.map(({ slug }) => ({ slug }));
}

async function findGuide(params: Props["params"]) {
  const { slug } = await params;
  const guides = await getGuides();
  return guides.find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await findGuide(params);
  return pageMetadata(guide.title, guide.description, `/guides/${guide.slug}/`, {
    type: "article",
    publishedTime: guide.date,
    modifiedTime: guide.updated,
    authors: [siteConfig.author.name],
    section: guide.topic.name,
  });
}

export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params);
  const guides = await getGuides();
  const { previous, next } = getNeighbours(guide, guides);
  // The previous and next guides are linked just above, so they aren't repeated.
  const related = getRelated(
    guide,
    guides.filter((other) => other !== previous && other !== next),
  );
  const { author } = siteConfig;

  return (
    <>
      <JsonLd data={guideData(guide)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: guide.topic.name, path: `/topics/${guide.topic.slug}/` },
          { name: guide.title, path: `/guides/${guide.slug}/` },
        ])}
      />
      <article className="wrap article">
        <header>
          <p className="article-topic">
            {guide.draft && <span className="highlight label">Draft</span>}
            <Link href={`/topics/${guide.topic.slug}/`}>{guide.topic.name}</Link>
          </p>
          <h1>{guide.title}</h1>
          <p className="article-lead">{guide.description}</p>
          <ul className="meta article-facts">
            <li>By {author.name}</li>
            <li>
              Published <time dateTime={guide.date}>{formatDate(guide.date)}</time>
            </li>
            <li>
              Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
            </li>
            <li>{guide.minutes} min read</li>
          </ul>
        </header>
        {guide.inShort && (
          <section className="in-short" aria-labelledby="in-short-title">
            <h2 id="in-short-title">
              <span className="highlight">In short</span>
            </h2>
            <ul>
              {guide.inShort.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        )}
        <div className="article-body">
          {guide.headings.length > 0 && (
            <nav className="toc" aria-labelledby="toc-title">
              <h2 id="toc-title">On this page</h2>
              <ul>
                {guide.headings.map(({ id, text, depth }) => (
                  <li key={id} data-depth={depth}>
                    <a href={`#${id}`}>{text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div>
            <CopyCode>
              <div className="prose" dangerouslySetInnerHTML={{ __html: guide.html }} />
            </CopyCode>
            <footer className="article-end">
              {guide.calculator && (
                <p>
                  Thinking about a chatbot?{" "}
                  <Link href={calculatorPath}>Work out whether it would pay for itself</Link>.
                </p>
              )}
              <ShareLinks title={guide.title} path={`/guides/${guide.slug}/`} />
              <section className="author-box" aria-labelledby="author-title">
                <AuthorPhoto size="small" />
                <div>
                  <h2 id="author-title">{author.name}</h2>
                  <p>
                    {author.role} in {author.location}.{" "}
                    <Link href="/about/">More about me</Link>
                  </p>
                </div>
              </section>
              {(previous || next) && (
                <nav className="neighbours" aria-label="Previous and next guides">
                  {previous && (
                    <p>
                      <span className="meta">Previous guide</span>
                      <Link href={`/guides/${previous.slug}/`} rel="prev">
                        {previous.title}
                      </Link>
                    </p>
                  )}
                  {next && (
                    <p>
                      <span className="meta">Next guide</span>
                      <Link href={`/guides/${next.slug}/`} rel="next">
                        {next.title}
                      </Link>
                    </p>
                  )}
                </nav>
              )}
            </footer>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="wrap band" aria-labelledby="related-title">
          <div className="band-intro">
            <h2 id="related-title">Related guides</h2>
          </div>
          <GuideList guides={related} showTopic />
        </section>
      )}

      {hireHref && (
        <section className="wrap band" aria-labelledby="hire-title">
          <div className="band-intro">
            <h2 id="hire-title">Want help with this?</h2>
          </div>
          <div className="about">
            <p>Tell me what you’re trying to build or fix.</p>
            <Link className="button" href={hireHref}>
              Hire me
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
