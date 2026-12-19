import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ProjectContextBadge,
  ProjectSeasonalBadge,
  ProjectSampleBadge,
  ProjectStack,
  ProjectStatusLabel,
} from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { getAllProjects } from "@/lib/projects";
import { siteSeason } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Niklas Sjödin, from work and from spare time: what each build is, how it is built and where it stands.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const hasSamples = projects.some((project) => project.sample);

  return (
    <Section ariaLabelledBy="projects-heading">
      <header className="max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent uppercase">
          Selected work
        </p>
        <h1
          id="projects-heading"
          className="font-display text-4xl tracking-tight text-text sm:text-5xl"
        >
          Projects
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-text-muted">
          Things I&rsquo;ve built, at work and in my own time. Each entry is a
          short account of what it is, how it is built and where it stands.
        </p>
        {hasSamples ? (
          <p className="mt-4 text-sm leading-relaxed text-text-muted">
            Entries marked <span className="text-champagne">Sample</span> are
            outlines. The real write-up still has to be filled in.
          </p>
        ) : null}
      </header>

      {projects.length > 0 ? (
        <ol className="mt-14 border-b border-border sm:mt-20">
          {projects.map((project, index) => {
            const cover = project.cover ?? project.images?.[0];

            return (
              <li
                key={project.slug}
                className="group relative grid gap-5 border-t border-border py-8 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-6 md:grid-cols-[3rem_minmax(0,1fr)_15rem] md:items-center md:py-10"
              >
                <span className="font-mono text-sm text-text-muted sm:pt-1 md:self-start">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <ProjectStatusLabel status={project.status} />
                    <ProjectContextBadge context={project.context} />
                    {project.sample ? <ProjectSampleBadge /> : null}
                    {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
                  </div>
                  <h2 className="mt-3 font-display text-4xl leading-none tracking-tight text-text transition-colors duration-300 group-hover:text-champagne sm:text-5xl lg:text-6xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-text-muted">
                    {project.summary}
                  </p>
                  <ProjectStack stack={project.stack} className="mt-5" />
                  {/* A visible cue: the whole row is the link, via the title's ::after. */}
                  <p
                    aria-hidden
                    className="mt-6 inline-flex items-center gap-2 font-medium text-champagne"
                  >
                    View {project.title}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </p>
                </div>
                {cover ? (
                  <div className="pointer-events-none relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface max-sm:order-first sm:col-start-2 md:col-start-auto">
                    {/* The same dark mat as the homepage covers. */}
                    <div className="absolute inset-2 overflow-hidden rounded-md border border-border sm:inset-3 md:inset-2">
                      <Image
                        src={cover.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 15rem, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="mt-14 text-text-muted">
          No projects listed yet. Check back soon.
        </p>
      )}
    </Section>
  );
}
