import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ProjectStatusLabel } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Project not found",
};

export default function ProjectNotFound() {
  const projects = getAllProjects().slice(0, 3);

  return (
    <Section ariaLabelledBy="project-not-found-heading">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm text-accent">
          Error 404
        </p>
        <h1
          id="project-not-found-heading"
          className="font-display text-4xl tracking-tight text-text sm:text-5xl"
        >
          That project isn&rsquo;t listed.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-text-muted">
          It may have been renamed, removed or never added. Browse the projects
          that are here, or pick one below.
        </p>
        <div className="mt-8">
          <Button href="/projects">Browse all projects</Button>
        </div>
      </div>

      {projects.length > 0 ? (
        <section aria-labelledby="listed-projects-heading" className="mt-16 max-w-2xl">
          <h2
            id="listed-projects-heading"
            className="text-sm text-accent"
          >
            Projects
          </h2>
          <ul className="mt-4 border-t border-border">
            {projects.map((project) => (
              <li key={project.slug} className="border-b border-border">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex items-center justify-between gap-6 py-5 transition-colors duration-300 hover:text-champagne focus-visible:text-champagne focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <span className="flex flex-col gap-1.5">
                    <ProjectStatusLabel status={project.status} />
                    <span className="font-display text-2xl text-text transition-colors duration-300 group-hover:text-champagne">
                      {project.title}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Section>
  );
}
