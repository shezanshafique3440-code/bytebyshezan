import Link from "@/components/link";
import { ProjectList } from "@/components/project-list";
import { selectedProjects } from "@/lib/projects";

export function SelectedProjects() {
  return (
    <section id="projects" className="wrap band" aria-labelledby="projects-title">
      <div className="band-intro">
        <h2 id="projects-title">Selected projects</h2>
      </div>
      <div>
        <ProjectList projects={selectedProjects} />
        <p className="article-back">
          <Link href="/projects/">See all projects</Link>
        </p>
      </div>
    </section>
  );
}
