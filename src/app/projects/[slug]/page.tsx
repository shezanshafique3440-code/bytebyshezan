import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Band } from "@/components/band";
import { JsonLd } from "@/components/json-ld";
import Link from "@/components/link";
import { PageIntro } from "@/components/page-intro";
import { ProjectVisual } from "@/components/project-visual";
import { getGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { storeChatbotPath } from "@/lib/paths";
import { caseStudies } from "@/lib/projects";
import { breadcrumbData, projectData } from "@/lib/structured-data";
import { hireHref } from "@/site.config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function findProject(params: Props["params"]) {
  const { slug } = await params;
  return caseStudies.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, description, slug } = await findProject(params);
  return pageMetadata(name, description, `/projects/${slug}/`);
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  const { about, problem, built, decisions, limits, guide } = project.caseStudy;
  // The guide may be a draft, which has no page in production.
  const guideIsPublished = (await getGuides()).some(({ slug }) => slug === guide?.slug);

  return (
    <>
      <JsonLd data={projectData(project)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects/" },
          { name: project.name, path: `/projects/${project.slug}/` },
        ])}
      />
      <PageIntro title={project.name} media={<ProjectVisual slug={project.slug} />}>
        {project.description}
      </PageIntro>

      {about && (
        <Band id="about" title="About the project">
          {about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Band>
      )}

      {problem && (
        <Band id="problem" title="The problem">
          {problem.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Band>
      )}

      <Band id="built" title="What I built">
        <ul>
          {built.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        {project.demo && (
          <p>
            <Link href={project.demo}>Try a small demo of the same approach</Link>, built
            for a made-up shoe store. It isn’t the client’s chatbot. If you run a store, see{" "}
            <Link href={storeChatbotPath}>what I’d include in yours</Link>.
          </p>
        )}
        {guide && guideIsPublished && (
          <p>
            I explain the approach step by step in{" "}
            <Link href={`/guides/${guide.slug}/`}>{guide.title}</Link>.
          </p>
        )}
      </Band>

      {decisions && (
        <Band id="decisions" title="Main technical decisions">
          {decisions.map(({ title, detail }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </Band>
      )}

      <Band id="tools" title="Tools">
        <p>{project.tools}.</p>
      </Band>

      <Band id="limits" title="Limits">
        <ul>
          {limits.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </Band>

      <Band id="next" title="Need something similar?">
        <p>
          Tell me what you’re trying to build, or look at{" "}
          <Link href="/projects/">my other projects</Link>.
        </p>
        {hireHref && (
          <Link className="button" href={hireHref}>
            Hire me
          </Link>
        )}
      </Band>
    </>
  );
}
