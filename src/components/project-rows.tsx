import Link from "@/components/link";
import { ProjectVisual } from "@/components/project-visual";
import type { Project } from "@/lib/projects";

/** Large rows with the picture on alternate sides, stacked on narrow screens. */
export function ProjectRows({
  projects,
  headingLevel: Heading = "h3",
}: {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="project-rows">
      {projects.map(({ slug, name, description, tools, caseStudy, demo }) => (
        <li key={slug} className="whole-link">
          <ProjectVisual slug={slug} />
          <div>
            <Heading>
              {caseStudy ? <Link href={`/projects/${slug}/`}>{name}</Link> : name}
            </Heading>
            <p>{description}</p>
            <p className="meta">Built with {tools}</p>
            {demo && (
              <p>
                <Link className="demo-link" href={demo}>
                  Try the chatbot demo
                </Link>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
