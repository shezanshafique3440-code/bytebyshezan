import Link from "@/components/link";
import { ProjectRows } from "@/components/project-rows";
import { selectedProjects } from "@/lib/projects";

export function SelectedProjects() {
  return (
    <section id="projects" className="wrap quiet" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 id="projects-title">Selected projects</h2>
        <Link href="/projects/">See all projects</Link>
      </div>
      <ProjectRows projects={selectedProjects} />
    </section>
  );
}
