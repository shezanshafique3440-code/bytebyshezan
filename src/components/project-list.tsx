import Link from "@/components/link";
import type { Project } from "@/lib/projects";

export function ProjectList({
  projects,
  headingLevel: Heading = "h3",
}: {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="guide-list">
      {projects.map(({ slug, name, description, tools, caseStudy }) => (
        <li key={slug}>
          <Heading>
            {caseStudy ? <Link href={`/projects/${slug}/`}>{name}</Link> : name}
          </Heading>
          <p>{description}</p>
          <p className="meta">Built with {tools}</p>
        </li>
      ))}
    </ul>
  );
}
