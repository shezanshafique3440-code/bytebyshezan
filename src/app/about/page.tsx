import Link from "@/components/link";
import { JsonLd } from "@/components/json-ld";
import { AuthorPhoto } from "@/components/author-photo";
import { Band } from "@/components/band";
import { PageIntro } from "@/components/page-intro";
import { pageMetadata } from "@/lib/metadata";
import { personData } from "@/lib/structured-data";
import { topics } from "@/lib/topics";
import { hireHref, siteConfig, socialLinks } from "@/site.config";

const { author, name } = siteConfig;

export const metadata = pageMetadata(
  "About",
  `${author.name} is a freelance full stack web developer and AI engineer in ${author.location}, ${author.country}. Read about the projects and the blog.`,
  "/about/",
);

const projects = [
  {
    name: "AI Speed Radar Agent",
    description: "A computer vision system for traffic and speed analysis.",
    builtWith: "FastAPI, YOLOv11, ByteTrack and Next.js",
  },
  {
    name: "MediScribe",
    description:
      "Turns doctors’ notes into structured chart sections and suggests billing codes for review.",
    builtWith: "React and the Claude API",
  },
  {
    name: "Engineer Cafe",
    description: "A website with WhatsApp ordering and table reservations.",
    builtWith: "Next.js and TypeScript",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personData()} />
      <PageIntro title={`I’m ${author.name}`} media={<AuthorPhoto priority />}>
        I’m a freelance full stack web developer and AI engineer based in{" "}
        {author.location}, {author.country}.
      </PageIntro>

      <Band id="work" title="What I do">
        <p>
          I work remotely with clients worldwide under the brand {author.brand}.
          I build web apps, and I add AI to them where it does a useful job.
        </p>
        <p>
          I’m currently studying {author.study.subject} at{" "}
          {author.study.university}, {author.study.city}. I started in{" "}
          {author.study.started}.
        </p>
        {hireHref && (
          <p>
            <Link href={hireHref}>See how I can help with your project</Link>
          </p>
        )}
      </Band>

      <Band id="projects" title="Projects">
        {projects.map((project) => (
          <div key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p className="meta">Built with {project.builtWith}</p>
          </div>
        ))}
      </Band>

      <Band id="blog" title={`About ${name}`}>
        <p>
          {name} publishes practical AI guides for two groups of people: small
          business owners who want help with everyday work, and beginner
          developers who want to add AI to what they build.
        </p>
        <p>The guides are sorted into {topics.length} topics:</p>
        <ul>
          {topics.map((topic) => (
            <li key={topic.slug}>
              <Link href={`/topics/${topic.slug}/`}>{topic.name}</Link>.{" "}
              {topic.intro}
            </li>
          ))}
        </ul>
      </Band>

      {socialLinks.length > 0 && (
        <Band id="profiles" title="Find me elsewhere">
          <ul>
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} rel="me">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Band>
      )}
    </>
  );
}
