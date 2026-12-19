import Link from "next/link";
import type { Project } from "@/types/project";

type RelatedProjectsProps = {
  /** Already resolved projects. Renders nothing when the list is empty. */
  projects: Project[];
};

const rowClassName =
  "group flex items-center justify-between gap-6 py-5 transition-colors duration-150 hover:bg-signal sm:px-4";

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="related-projects-heading" className="mt-20">
      <h2
        id="related-projects-heading"
        className="text-3xl font-bold tracking-[-0.035em]"
      >
        Related projects
      </h2>

      <ul className="mt-6 border-t-2 border-ink">
        {projects.map((project) => (
          <li key={project.slug} className="border-b-2 border-ink">
            <Link href={`/projects/${project.slug}`} className={rowClassName}>
              <span className="flex flex-col gap-1.5">
                <span className="text-2xl font-bold tracking-[-0.03em]">
                  {project.title}
                </span>
                <span className="text-base leading-relaxed">
                  {project.summary}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
