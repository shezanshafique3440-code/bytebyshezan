import type { Metadata } from "next";
import Link from "next/link";
import { type Audience, formatDate, getGuides } from "@/lib/guides";
import { siteConfig, socialLinks } from "@/site.config";

export const metadata: Metadata = {
  alternates: siteConfig.url ? { canonical: "/" } : undefined,
};

const sections: { id: Audience; title: string; intro: string }[] = [
  {
    id: "business",
    title: "For your business",
    intro: "Everyday jobs you can hand to AI, and the ones to keep. No code needed.",
  },
  {
    id: "developers",
    title: "For your code",
    intro: "Add AI features to real apps. You only need some basic JavaScript.",
  },
];

export default function HomePage() {
  const guides = getGuides();
  const { author, email } = siteConfig;

  return (
    <>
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
              <a href="#business">I run a business</a>
            </li>
            <li>
              <a href="#developers">I’m learning to code</a>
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
      </section>

      {sections.map(({ id, title, intro }) => {
        const matching = guides.filter((guide) => guide.audience === id);
        return (
          <section key={id} id={id} className="wrap band" aria-labelledby={`${id}-title`}>
            <div className="band-intro">
              <h2 id={`${id}-title`}>{title}</h2>
              <p>{intro}</p>
            </div>
            {matching.length > 0 ? (
              <ul className="guide-list">
                {matching.map((guide) => (
                  <li key={guide.slug}>
                    <h3>
                      <Link href={`/guides/${guide.slug}/`}>{guide.title}</Link>
                    </h3>
                    <p>{guide.description}</p>
                    <p className="meta">
                      <time dateTime={guide.date}>{formatDate(guide.date)}</time>,{" "}
                      {guide.minutes} min read
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>The first guide for this section is on its way.</p>
            )}
          </section>
        );
      })}

      <section id="about" className="wrap band" aria-labelledby="about-title">
        <div className="band-intro">
          <h2 id="about-title">Who writes this</h2>
        </div>
        <div className="about">
          <p>
            I’m {author.name}, a freelance full stack developer and AI engineer
            in {author.location}. I write {siteConfig.name} for small business
            owners and beginner developers who want to use AI for something
            practical.
          </p>
          {(email || socialLinks.length > 0) && (
            <ul className="inline-links">
              {email && (
                <li>
                  <a href={`mailto:${email}`}>Email me</a>
                </li>
              )}
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} rel="me">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
