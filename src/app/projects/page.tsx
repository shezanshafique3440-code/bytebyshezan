import { ProjectRows } from "@/components/project-rows";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/site.config";

export const metadata = pageMetadata(
  "Projects",
  `AI and full stack web projects built by ${siteConfig.author.name}, with what each one does, the tools and the limits.`,
  "/projects/",
);

export default function ProjectsPage() {
  return (
    <div className="wrap article">
      <h1>Projects</h1>
      <p className="article-lead">
        AI tools and web apps I’ve built. Each case study covers what I built, the tools
        and the limits.
      </p>
      <div className="listing">
        <ProjectRows projects={projects} headingLevel="h2" />
      </div>
    </div>
  );
}
