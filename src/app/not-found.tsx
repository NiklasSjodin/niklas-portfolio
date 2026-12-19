import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
import { PageList } from "@/components/PageList";
import { getAllProjects } from "@/lib/projects";
import { siteSeason } from "@/lib/site";
import { projectStatusLabels } from "@/types/project";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const projects = getAllProjects().slice(0, 3);
  const seasonal = siteSeason === "christmas";

  return (
    <section aria-labelledby="not-found-heading">
      <Masthead
        id="not-found-heading"
        size="lg"
        title={
          seasonal ? (
            <>
              <span className="seasonal">This page is out delivering presents.</span>
              <span className="unseasonal">That page isn&rsquo;t here.</span>
            </>
          ) : (
            <>That page isn&rsquo;t here.</>
          )
        }
        intro={
          <p>
            Error 404. The link may be wrong, or the page may have moved. Try
            the home page, or pick a project below.
          </p>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="signal">
            Go to the home page
          </Button>
          <Button href="/contact" variant="outline">
            Contact
          </Button>
        </div>
      </Masthead>
      <Container className="max-w-3xl py-14 sm:py-20">
        <PageList
          id="not-found-projects-heading"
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
