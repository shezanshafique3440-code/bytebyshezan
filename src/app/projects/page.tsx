import { ProjectList } from "@/components/project-list";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/site.config";

export const metadata = pageMetadata(
  "Projects",
  `AI and full stack web projects built by ${siteConfig.author.name}, with the problem, the decisions and the limits.`,
  "/projects/",
);

export default function ProjectsPage() {
  return (
    <div className="wrap article">
      <h1>Projects</h1>
      <p className="article-lead">
        AI tools and web apps I’ve built. A linked title opens a case study with the
        problem, the main decisions and what the project can’t do.
      </p>
      <div className="listing">
        <ProjectList projects={projects} headingLevel="h2" />
      </div>
    </div>
  );
}
