import Link from "@/components/link";
import { AuthorPhoto } from "@/components/author-photo";
import { GuideHighlights } from "@/components/guide-highlights";
import { JsonLd } from "@/components/json-ld";
import { MiniCalculator } from "@/components/mini-calculator";
import { SelectedProjects } from "@/components/selected-projects";
import { getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { demoPath } from "@/lib/paths";
import { websiteData } from "@/lib/structured-data";
import { hireHref, siteConfig } from "@/site.config";

export const metadata = {
  ...pageMetadata("", siteConfig.description, "/"),
  verification: { google: siteConfig.googleVerification || undefined },
};

export default async function HomePage() {
  const guides = await getGuides();
  const { author } = siteConfig;

  return (
    <>
      <JsonLd data={websiteData()} />
      <section className="wrap hero">
        <div>
          <h1>
            AI guides you can{" "}
            <span className="draw" data-text="put to work">
              put to work
            </span>{" "}
            today
          </h1>
          <p className="hero-lead">
            Plain instructions for people running a small business or building
            their first apps.
          </p>
          <p className="hero-statement">
            I build AI chatbots, automations and web apps.
          </p>
          <div className="actions">
            <Link className="button" href={demoPath}>
              Try the chatbot demo
            </Link>
            {hireHref && (
              <Link className="button button-plain" href={hireHref}>
                Hire me
              </Link>
            )}
          </div>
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

      <SelectedProjects />

      <section id="calculator" className="moment on-navy" aria-labelledby="calculator-title">
        <div className="wrap moment-calculator">
          <div>
            <h2 id="calculator-title">Would a chatbot pay for itself?</h2>
            <p>Change the numbers to match your business.</p>
          </div>
          <MiniCalculator />
        </div>
      </section>

      <GuideHighlights guides={guides} />

      <section id="about" className="wrap quiet about-me" aria-labelledby="about-title">
        <AuthorPhoto size="medium" />
        <div className="about">
          <h2 id="about-title">Who writes this</h2>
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
        <section id="hire" className="moment on-yellow" aria-labelledby="hire-title">
          <div className="wrap moment-hire">
            <h2 id="hire-title">Have something to build?</h2>
            <div>
              <p>
                I take on AI chatbots, AI automation and full stack web apps. Tell me the
                problem, and we’ll work out what to build before you commit to anything.
              </p>
              <Link className="button" href={hireHref}>
                Hire me
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
