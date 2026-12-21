import type { ReactNode } from "react";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Container } from "@/components/Container";
import { ProjectStatusLabel } from "@/components/ProjectCard";
import { Snowfall } from "@/components/Snowfall";
import { getAllProjects } from "@/lib/projects";
import { siteSeason } from "@/lib/site";

type NotFoundContentProps = {
  headingId: string;
  title: ReactNode;
  description: string;
  actions: ReactNode;
};

/**
 * A 404 in the same rhythm as every page: an ink title with the way back,
 * a linen list of projects, then the saffron contact block.
 */
export function NotFoundContent({ headingId, title, description, actions }: NotFoundContentProps) {
  const projects = getAllProjects().slice(0, 3);
  const listId = `${headingId}-projects`;

  return (
    <>
      <section aria-labelledby={headingId} className="relative overflow-hidden">
        {siteSeason === "christmas" ? <Snowfall /> : null}
        <Container className="relative pt-14 pb-14 sm:pt-20 sm:pb-20">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm text-text-muted">Error 404</p>
            <h1
              id={headingId}
              className="font-display text-5xl leading-[0.95] tracking-[-0.035em] text-text text-balance sm:text-7xl"
            >
              {title}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-relaxed">
              {description}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">{actions}</div>
          </div>
        </Container>
      </section>

      {projects.length > 0 ? (
        <section aria-labelledby={listId} className="band band-linen">
          <Container className="py-14 sm:py-20">
            <h2 id={listId} className="font-display text-3xl tracking-tight text-text sm:text-4xl">
              Projects
            </h2>
            <ul className="mt-6 max-w-3xl border-t border-border">
              {projects.map((project) => (
                <li key={project.slug} className="border-b border-border">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col gap-1.5 py-5 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <ProjectStatusLabel status={project.status} />
                    <span className="font-display text-2xl text-text underline decoration-transparent underline-offset-[0.2em] transition-colors group-hover:decoration-current sm:text-3xl">
                      {project.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <ContactBand title="Didn’t find it? Ask me.">
        <p>Tell me what you were looking for and I’ll point you to it.</p>
      </ContactBand>
    </>
  );
}
