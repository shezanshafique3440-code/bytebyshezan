import Link from "@/components/link";
import { AuthorPhoto } from "@/components/author-photo";
import { GuideList } from "@/components/guide-list";
import { JsonLd } from "@/components/json-ld";
import { NoGuides } from "@/components/no-guides";
import { SelectedProjects } from "@/components/selected-projects";
import { StartHere } from "@/components/start-here";
import { calculatorPath } from "@/lib/chatbot-cost";
import { getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { websiteData } from "@/lib/structured-data";
import { topics } from "@/lib/topics";
import { hireHref, siteConfig } from "@/site.config";

export const metadata = {
  ...pageMetadata("", siteConfig.description, "/"),
  verification: { google: siteConfig.googleVerification || undefined },
};

/** Each topic lists this many guides, featured ones first. */
const guidesPerTopic = 3;

export default async function HomePage() {
  const guides = await getGuides();
  const { author } = siteConfig;

  return (
    <>
      <JsonLd data={websiteData()} />
      <section className="wrap hero">
        <div>
          <h1>
            AI guides you can <span className="highlight">put to work</span> today
          </h1>
          <p className="hero-lead">
            Plain instructions for people running a small business or building
            their first apps.
          </p>
          <ul className="hero-links">
            <li>
              <a href="#start-business">I run a business</a>
            </li>
            <li>
              <a href="#start-developer">I’m learning to code</a>
            </li>
          </ul>
        </div>

        <figure className="prompt">
          <figcaption>Four details that make a prompt useful</figcaption>
          <blockquote>
            <p>
              You answer customer emails for{" "}
              <mark>a two-person bakery</mark>
              <sup>1</sup>. Draft a reply to the message below in{" "}
              <mark>under 80 words</mark>
              <sup>2</sup>. Use <mark>only the opening hours I pasted</mark>
              <sup>3</sup>. If the answer isn’t there,{" "}
              <mark>say we’ll check and reply</mark>
              <sup>4</sup>.
            </p>
          </blockquote>
          <ol>
            <li>Who it’s for</li>
            <li>A clear limit</li>
            <li>The facts to use</li>
            <li>What to do when unsure</li>
          </ol>
        </figure>
        <p className="hero-statement">
          I write practical AI guides, and I build AI chatbots, automations and web apps.
        </p>
      </section>

      <StartHere guides={guides} />

      <section id="calculator" className="wrap band" aria-labelledby="calculator-title">
        <div className="band-intro">
          <h2 id="calculator-title">Would a chatbot pay for itself?</h2>
        </div>
        <div className="about">
          <p>
            Enter how many conversations you handle and what your time is worth. The
            calculator estimates the hours saved and your monthly gain or loss.
          </p>
          <ul className="inline-links">
            <li>
              <Link href={calculatorPath}>Open the chatbot cost calculator</Link>
            </li>
          </ul>
        </div>
      </section>

      {topics.map((topic) => {
        const matching = guides
          .filter((guide) => guide.topic === topic)
          .sort((a, b) => Number(b.featured) - Number(a.featured));
        return (
          <section
            key={topic.slug}
            id={topic.slug}
            className="wrap band"
            aria-labelledby={`${topic.slug}-title`}
          >
            <div className="band-intro">
              <h2 id={`${topic.slug}-title`}>{topic.name}</h2>
              <p>{topic.intro}</p>
            </div>
            {matching.length > 0 ? (
              <div>
                <GuideList guides={matching.slice(0, guidesPerTopic)} showFeatured />
                {matching.length > guidesPerTopic && (
                  <p className="article-back">
                    <Link href={`/topics/${topic.slug}/`}>
                      All {matching.length} guides in {topic.name}
                    </Link>
                  </p>
                )}
              </div>
            ) : (
              <NoGuides topic={topic} guides={guides} />
            )}
          </section>
        );
      })}

      <SelectedProjects />

      <section id="about" className="wrap band" aria-labelledby="about-title">
        <div className="band-intro">
          <h2 id="about-title">Who writes this</h2>
          <AuthorPhoto size="medium" />
        </div>
        <div className="about">
          <p>
            I’m {author.name}, a freelance full stack developer and AI engineer
            in {author.location}. I write {siteConfig.name} for small business
            owners and beginner developers who want to use AI for something
            practical.
          </p>
          <ul className="inline-links">
            <li>
              <Link href="/about/">More about me</Link>
            </li>
            <li>
              <Link href="/contact/">Contact</Link>
            </li>
          </ul>
        </div>
      </section>

      {hireHref && (
        <section id="hire" className="wrap band" aria-labelledby="hire-title">
          <div className="band-intro">
            <h2 id="hire-title">Have something to build?</h2>
          </div>
          <div className="about">
            <p>
              I take on AI chatbots, AI automation and full stack web apps. Tell me the
              problem, and we’ll work out what to build before you commit to anything.
            </p>
            <Link className="button" href={hireHref}>
              Hire me
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
