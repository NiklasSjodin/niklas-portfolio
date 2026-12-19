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
import { ProjectFigure } from "@/components/ProjectFigure";
import { NextItem, nextAfter } from "@/components/NextItem";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
import {
  getAllProjects,
  getProjectBySlug,
  getProjectSlugs,
  type Project,
} from "@/lib/projects";
import { projectContextLabels } from "@/types/project";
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

/** The project's <h1>, which also names the article. */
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
  const prose = "mt-5 text-lg leading-[1.7]";

  return (
    <article aria-labelledby={titleId}>
      <Masthead
        id={titleId}
        size="lg"
        title={project.title}
        before={<BackToProjects />}
        intro={<p>{project.description}</p>}
      >
        {project.sample || (siteSeason && project.seasonal) ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.sample ? <ProjectSampleBadge /> : null}
            {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
          </div>
        ) : null}
        <ProjectFacts project={project} />
      </Masthead>

      <Container className="py-14 sm:py-20">
        {siteSeason && project.seasonal ? (
          <ProjectSeasonalNote text={project.seasonal} className="mb-12 max-w-[40rem] text-lg" />
        ) : null}

        {project.images && project.images.length > 0 ? (
          <div className="space-y-12">
            {project.images.map((image, position) => (
              <ProjectFigure key={image.src} image={image} priority={position === 0} />
            ))}
          </div>
        ) : null}

        {project.sections?.map((section, position) => (
          <section
            key={section.heading}
            aria-labelledby={`project-section-${position}`}
            className="mt-16 grid gap-4 sm:mt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12"
          >
            <h2
              id={`project-section-${position}`}
              className="text-3xl leading-[1.02] font-bold tracking-[-0.035em] text-balance sm:text-4xl"
            >
              {section.heading}
            </h2>
            <div className="max-w-[40rem]">
              {section.body.split(/\n\s*\n/).map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? "text-lg leading-[1.7]" : prose}>
                  {paragraph}
                </p>
              ))}
              {section.image ? (
                <ProjectFigure image={section.image} className="mt-8" />
              ) : null}
            </div>
          </section>
        ))}

        {project.sample ? (
          <p className="mt-12 max-w-[40rem] border-2 border-dashed border-ink p-5 text-base leading-relaxed">
            <strong className="font-bold">Sample entry.</strong> This is an
            outline, not a finished case study. Nothing below is a completed
            feature, a result or a link.
          </p>
        ) : null}

        {project.outline && project.outline.length > 0 ? (
          <section aria-labelledby="project-outline-heading" className="mt-16 max-w-[40rem]">
            <h2
              id="project-outline-heading"
              className="text-3xl font-bold tracking-[-0.035em]"
            >
              Still to write
            </h2>
            <ul className="mt-6 list-[square] space-y-2 pl-6 text-lg leading-8 marker:text-signal">
              {project.outline.map((item) => (
                <li key={item} className="pl-1">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <ProjectLinks links={project.links} />

        {next ? (
          <NextItem label="Next project" title={next.title} href={`/projects/${next.slug}`} />
        ) : null}
      </Container>
    </article>
  );
}

/** Year, work or personal, status, stack, role and outcome, at a glance. */
function ProjectFacts({ project }: { project: Project }) {
  const term = "text-base text-frost/70";
  const value = "mt-1 text-lg font-semibold";

  return (
    <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t-2 border-frost/25 pt-6 sm:grid-cols-[auto_auto_auto_1fr] sm:gap-x-12">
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
        <dd className={value}>
          <ProjectStatusLabel status={project.status} />
        </dd>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <dt className={term}>Stack</dt>
        <dd className="mt-1 text-lg font-semibold">
          <ProjectStack stack={project.stack} className="text-lg! opacity-100!" />
        </dd>
      </div>
      {project.role ? (
        <div className="col-span-2 sm:col-span-4">
          <dt className={term}>My role</dt>
          <dd className={`${value} max-w-[48rem]`}>{project.role}</dd>
        </div>
      ) : null}
      {project.outcome ? (
        <div className="col-span-2 sm:col-span-4">
          <dt className={term}>Outcome</dt>
          <dd className={`${value} max-w-[48rem]`}>{project.outcome}</dd>
        </div>
      ) : null}
    </dl>
  );
}

function BackToProjects() {
  return (
    <Link
      href="/projects"
      className="group inline-flex min-h-10 items-center gap-2 text-base font-medium text-frost/80 hover:text-frost"
    >
      <ArrowLeft
        aria-hidden
        size={18}
        strokeWidth={2.25}
        className="transition-transform duration-200 group-hover:-translate-x-1"
      />
      All projects
    </Link>
  );
}

function ProjectArticleFallback() {
  return (
    <div className="bg-ink" aria-busy="true">
      <p className="sr-only" role="status">
        Loading project
      </p>
      <Container className="py-16">
        <div className="h-16 w-2/3 bg-frost/10" />
        <div className="mt-8 h-5 w-full max-w-xl bg-frost/10" />
        <div className="mt-3 h-5 w-4/5 max-w-lg bg-frost/10" />
      </Container>
    </div>
  );
}
