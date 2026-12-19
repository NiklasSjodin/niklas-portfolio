import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import {
  ProjectSampleBadge,
  ProjectSeasonalBadge,
  ProjectSeasonalNote,
  ProjectStatusLabel,
  ProjectStack,
  projectContextText,
} from "@/components/ProjectCard";
import { ProjectFigure } from "@/components/ProjectFigure";
import { NextItem, nextAfter } from "@/components/NextItem";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Section } from "@/components/Section";
import {
  getAllProjects,
  getProjectBySlug,
  getProjectSlugs,
  type Project,
} from "@/lib/projects";
import { projectContextLabels, projectStatusLabels } from "@/types/project";
import { siteName, siteSeason, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const description = project.metaDescription ?? project.description;
  const url = `/projects/${project.slug}`;

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    // Sample outlines are placeholders; keep them out of search results.
    robots: project.sample ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description,
      tags: project.tags,
      images: [
        {
          url: `${siteUrl}${url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${project.title} — project by ${siteName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description,
      images: {
        url: `${siteUrl}${url}/opengraph-image`,
        alt: `${project.title} — project by ${siteName}`,
      },
    },
  };
}

/** The project's <h1>, which also names the page section. */
const titleId = "project-title";

export default function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <Section ariaLabelledBy={titleId}>
      <div className="max-w-3xl">
        <BackToProjects />
        <Suspense fallback={<ProjectArticleFallback />}>
          <ProjectArticle params={params} />
        </Suspense>
      </div>
    </Section>
  );
}

async function ProjectArticle({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const next = nextAfter(getAllProjects(), project.slug);

  return (
    <>
      <article aria-labelledby={titleId}>
        <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2">
          <ProjectStatusLabel status={project.status} />
          {project.sample ? <ProjectSampleBadge /> : null}
          {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
        </div>

        <h1
          id={titleId}
          className="mt-4 font-display text-4xl tracking-tight text-text text-balance sm:text-5xl md:text-6xl"
        >
          {project.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
          {project.description}
        </p>
        {siteSeason && project.seasonal ? (
          <ProjectSeasonalNote text={project.seasonal} className="mt-5 max-w-2xl" />
        ) : null}

        <ProjectFacts project={project} />

        {project.images && project.images.length > 0 ? (
          <div className="mt-12 space-y-10">
            {project.images.map((image, position) => (
              <ProjectFigure key={image.src} image={image} priority={position === 0} />
            ))}
          </div>
        ) : null}

        {project.sections?.map((section, position) => (
          <section
            key={section.heading}
            aria-labelledby={`project-section-${position}`}
            className="mt-14 max-w-2xl"
          >
            <h2
              id={`project-section-${position}`}
              className="font-display text-3xl tracking-tight text-text"
            >
              {section.heading}
            </h2>
            {section.body.split(/\n\s*\n/).map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 text-lg leading-relaxed text-text-muted"
              >
                {paragraph}
              </p>
            ))}
            {section.image ? (
              <ProjectFigure image={section.image} className="mt-8 md:-mr-24" />
            ) : null}
          </section>
        ))}

        {project.sample ? (
          <p className="mt-8 max-w-2xl rounded-lg border border-dashed border-champagne/50 bg-champagne/5 p-5 text-sm leading-relaxed text-text-muted">
            <strong className="font-medium text-champagne">Sample entry.</strong>{" "}
            This is an outline, not a finished case study. Nothing below is a
            completed feature, a result or a link.
          </p>
        ) : null}

        {project.outline && project.outline.length > 0 ? (
          <section aria-labelledby="project-outline-heading" className="mt-14 max-w-2xl">
            <h2
              id="project-outline-heading"
              className="font-display text-3xl tracking-tight text-text"
            >
              Still to write
            </h2>
            <ul className="mt-6 list-disc space-y-2 pl-6 leading-8 text-text/90 marker:text-accent">
              {project.outline.map((item) => (
                <li key={item} className="pl-1">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <ProjectLinks links={project.links} />
      </article>

      {next ? (
        <NextItem label="Next project" title={next.title} href={`/projects/${next.slug}`} />
      ) : null}
    </>
  );
}

/** Year, work or personal, status and stack, at a glance. */
function ProjectFacts({ project }: { project: Project }) {
  const term = "text-sm text-accent";
  const value = "mt-2 text-text";

  return (
    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-border py-6 sm:grid-cols-[auto_auto_auto_1fr] sm:gap-x-10">
      <div>
        <dt className={term}>Year</dt>
        <dd className={value}>{project.year}</dd>
      </div>
      <div>
        <dt className={term}>Type</dt>
        <dd className={`mt-2 ${projectContextText[project.context]}`}>
          {projectContextLabels[project.context]}
        </dd>
      </div>
      <div>
        <dt className={term}>Status</dt>
        <dd className={value}>{projectStatusLabels[project.status]}</dd>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <dt className={term}>Stack</dt>
        <dd className="mt-2.5">
          <ProjectStack stack={project.stack} />
        </dd>
      </div>
      {project.role ? (
        <div className="col-span-2 sm:col-span-4">
          <dt className={term}>My role</dt>
          <dd className={value}>{project.role}</dd>
        </div>
      ) : null}
      {project.outcome ? (
        <div className="col-span-2 sm:col-span-4">
          <dt className={term}>Outcome</dt>
          <dd className={value}>{project.outcome}</dd>
        </div>
      ) : null}
    </dl>
  );
}

function BackToProjects() {
  return (
    <Link
      href="/projects"
      className="group inline-flex min-h-6 items-center gap-2 text-sm text-text-muted transition-colors duration-300 hover:text-champagne focus-visible:text-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <ArrowLeft
        aria-hidden
        size={16}
        strokeWidth={1.5}
        className="transition-transform duration-300 group-hover:-translate-x-0.5"
      />
      All projects
    </Link>
  );
}

function ProjectArticleFallback() {
  return (
    <div className="mt-12 max-w-2xl" aria-busy="true">
      <p className="sr-only" role="status">
        Loading project
      </p>
      <div className="h-3 w-28 rounded-full bg-surface" />
      <div className="mt-6 h-12 w-2/3 rounded bg-surface" />
      <div className="mt-6 h-4 w-full rounded bg-surface" />
      <div className="mt-3 h-4 w-4/5 rounded bg-surface" />
    </div>
  );
}
