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
} from "@/components/ProjectCard";
import { Container } from "@/components/Container";
import { ProjectFigure } from "@/components/ProjectFigure";
import { NextItem, nextAfter } from "@/components/NextItem";
import { ProjectLinks } from "@/components/ProjectLinks";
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
    <Suspense fallback={<ProjectArticleFallback />}>
      <ProjectArticle params={params} />
    </Suspense>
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
  // The cover opens the page on linen, so the work shows on the first screen.
  const [cover, ...moreImages] = project.images ?? [];

  return (
    <>
      <article aria-labelledby={titleId}>
        {/* The headline, cover and facts box on linen; the write-up on ink. */}
        {/* The back link stays on ink, clear of the string of lights in season. */}
        <Container className="pt-10 pb-8 sm:pt-12">
          <BackToProjects />
        </Container>
        <header className="band band-linen">
          <Container className="pt-12 pb-14 sm:pt-16 sm:pb-20">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <ProjectStatusLabel status={project.status} />
                {project.sample ? <ProjectSampleBadge /> : null}
                {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
              </div>

              <h1
                id={titleId}
                className="mt-4 font-display text-5xl leading-[0.95] tracking-[-0.035em] text-text text-balance sm:text-7xl"
              >
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-relaxed">
                {project.description}
              </p>
              {siteSeason && project.seasonal ? (
                <ProjectSeasonalNote text={project.seasonal} className="mt-5 max-w-2xl" />
              ) : null}

              {cover ? <ProjectFigure image={cover} priority className="mt-10" /> : null}

              <ProjectFacts project={project} />
            </div>
          </Container>
        </header>

        <Container className="pt-14 pb-20 sm:pt-20 sm:pb-28">
          <div className="max-w-3xl">
            {moreImages.length > 0 ? (
              <div className="space-y-10">
                {moreImages.map((image) => (
                  <ProjectFigure key={image.src} image={image} />
                ))}
              </div>
            ) : null}

            {project.sections?.map((section, position) => (
              <section
                key={section.heading}
                aria-labelledby={`project-section-${position}`}
                className="mt-14 max-w-2xl first:mt-0"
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
              <p className="mt-8 max-w-2xl rounded-lg border border-dashed border-accent/50 bg-accent/5 p-5 text-sm leading-relaxed text-text-muted">
                <strong className="font-medium text-accent">Sample entry.</strong>{" "}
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
                <ul className="mt-6 list-disc space-y-2 pl-6 leading-8 text-text/90 marker:text-text-muted">
                  {project.outline.map((item) => (
                    <li key={item} className="pl-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <ProjectLinks links={project.links} />
          </div>
        </Container>
      </article>

      {next ? (
        <NextItem label="Next project" title={next.title} href={`/projects/${next.slug}`} />
      ) : null}
    </>
  );
}

/** Year, work or personal, status and stack, at a glance. */
function ProjectFacts({ project }: { project: Project }) {
  const term = "text-sm text-text-muted";
  const value = "mt-2 text-text";

  return (
    <dl className="mt-10 grid grid-cols-3 gap-x-6 gap-y-6 border-y border-border py-6 sm:grid-cols-[auto_auto_auto_1fr] sm:gap-x-10">
      <div>
        <dt className={term}>Year</dt>
        <dd className={value}>{project.year}</dd>
      </div>
      <div>
        <dt className={term}>Type</dt>
        <dd className={value}>{projectContextLabels[project.context]}</dd>
      </div>
      <div>
        <dt className={term}>Status</dt>
        <dd className={value}>{projectStatusLabels[project.status]}</dd>
      </div>
      <div className="col-span-3 sm:col-span-1">
        <dt className={term}>Stack</dt>
        <dd className="mt-2.5">
          <ProjectStack stack={project.stack} />
        </dd>
      </div>
      {project.role ? (
        <div className="col-span-3 sm:col-span-4">
          <dt className={term}>My role</dt>
          <dd className={value}>{project.role}</dd>
        </div>
      ) : null}
      {project.outcome ? (
        <div className="col-span-3 sm:col-span-4">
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
      className="group inline-flex min-h-6 items-center gap-2 text-sm text-text-muted transition-colors duration-300 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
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

/** Fills the screen, so the footer isn't shown and then pushed away. */
function ProjectArticleFallback() {
  return (
    <div className="band band-linen min-h-dvh" aria-busy="true">
      <Container className="pt-10 pb-14 sm:pt-14 sm:pb-20">
      <p className="sr-only" role="status">
        Loading project
      </p>
      <div className="h-3 w-28 rounded-full bg-surface" />
      <div className="mt-6 h-12 w-2/3 rounded bg-surface" />
      <div className="mt-6 h-4 w-full rounded bg-surface" />
      <div className="mt-3 h-4 w-4/5 rounded bg-surface" />
      </Container>
    </div>
  );
}
