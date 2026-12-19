import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
import {
  ProjectFactsLine,
  ProjectSampleBadge,
  ProjectSeasonalBadge,
  ProjectStack,
} from "@/components/ProjectCard";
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
    <section aria-labelledby="projects-heading">
      <Masthead
        id="projects-heading"
        title="Projects"
        intro={
          <>
            <p>
              Things I&rsquo;ve built, at work and in my own time. Each entry is
              a short account of what it is, how it is built and where it stands.
            </p>
            {hasSamples ? (
              <p className="mt-4 text-base">
                Entries marked Sample are outlines. The real write-up still has
                to be filled in.
              </p>
            ) : null}
          </>
        }
      />

      <Container className="py-14 sm:py-20">
        {projects.length > 0 ? (
          <ul className="border-b-2 border-ink">
            {projects.map((project) => {
              const cover = project.cover ?? project.images?.[0];

              return (
                <li
                  key={project.slug}
                  className="group relative grid gap-6 border-t-2 border-ink py-10 md:grid-cols-[minmax(0,1fr)_18rem] md:items-center md:gap-12 md:py-12"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <ProjectFactsLine context={project.context} year={project.year} status={project.status} />
                      {project.sample ? <ProjectSampleBadge /> : null}
                      {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
                    </div>
                    <h2 className="mt-3 text-[clamp(2.5rem,7vw,5rem)] leading-[0.9] font-bold tracking-[-0.05em] text-balance">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="decoration-signal decoration-[0.1em] underline-offset-[0.1em] outline-none group-hover:underline after:absolute after:inset-0 focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-[38rem] text-lg leading-relaxed">{project.summary}</p>
                    <ProjectStack stack={project.stack} className="mt-4" />
                  </div>
                  {cover ? (
                    <div className="pointer-events-none relative aspect-[16/10] overflow-hidden border-2 border-ink bg-ink max-md:order-first">
                      <Image
                        src={cover.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 18rem, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-lg">No projects listed yet. Check back soon.</p>
        )}
      </Container>
    </section>
  );
}
