import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
import { PageList } from "@/components/PageList";
import { getAllProjects } from "@/lib/projects";
import { projectStatusLabels } from "@/types/project";

export const metadata: Metadata = {
  title: "Project not found",
};

export default function ProjectNotFound() {
  const projects = getAllProjects().slice(0, 3);

  return (
    <section aria-labelledby="project-not-found-heading">
      <Masthead
        id="project-not-found-heading"
        size="lg"
        title={<>That project isn&rsquo;t listed.</>}
        intro={
          <p>
            Error 404. It may have been renamed, removed or never added. Browse
            the projects that are here, or pick one below.
          </p>
        }
      >
        <div className="mt-8">
          <Button href="/projects" variant="signal">
            Browse all projects
          </Button>
        </div>
      </Masthead>
      <Container className="max-w-3xl py-14 sm:py-20">
        <PageList
          id="listed-projects-heading"
          heading="Projects"
          items={projects.map((project) => ({
            href: `/projects/${project.slug}`,
            title: project.title,
            detail: projectStatusLabels[project.status],
          }))}
        />
      </Container>
    </section>
  );
}
