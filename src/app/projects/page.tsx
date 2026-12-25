import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Container } from "@/components/Container";
import { ProjectBand } from "@/components/ProjectBand";
import { getAllProjects } from "@/lib/projects";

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
    <>
      <section aria-labelledby="projects-heading">
        <Container className="pt-14 pb-14 sm:pt-20 sm:pb-20">
          <header className="max-w-3xl">
            <h1
              id="projects-heading"
              className="font-display text-6xl leading-[0.95] tracking-[-0.035em] text-text sm:text-8xl"
            >
              Projects
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-relaxed">
              Things I&rsquo;ve built, at work and in my own time. Each entry is a
              short account of what it is, how it is built and where it stands.
            </p>
            {hasSamples ? (
              <p className="mt-4 text-sm leading-relaxed text-text-muted">
                Entries marked <span className="text-text">Sample</span> are
                outlines. The real write-up still has to be filled in.
              </p>
            ) : null}
          </header>
        </Container>

        {projects.length > 0 ? (
          <ul>
            {projects.map((project, index) => (
              <ProjectBand
                key={project.slug}
                project={project}
                index={index}
                headingLevel="h2"
                preloadCover={index === 0}
              />
            ))}
          </ul>
        ) : (
          <Container className="pb-20">
            <p className="text-text-muted">No projects listed yet. Check back soon.</p>
          </Container>
        )}
      </section>

      <ContactBand title="Building something similar?">
        <p>Questions about one of these projects, or something like it in the works: the inbox is open.</p>
      </ContactBand>
    </>
  );
}
