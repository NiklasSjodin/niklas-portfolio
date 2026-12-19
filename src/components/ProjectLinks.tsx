import type { ProjectLinks as ProjectLinkFields } from "@/types/project";

type ProjectLinksProps = {
  links?: ProjectLinkFields;
};

const linkClassName = "link inline-flex min-h-10 items-center text-2xl font-bold";

/**
 * Renders nothing when a project has no repository or demo. Each link is
 * optional on its own.
 */
export function ProjectLinks({ links }: ProjectLinksProps) {
  const items = [
    links?.github ? { label: "GitHub", href: links.github } : null,
    links?.demo ? { label: "Demo", href: links.demo } : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="project-links-heading" className="mt-14">
      <h2
        id="project-links-heading"
        className="text-3xl font-bold tracking-[-0.03em]"
      >
        Links
      </h2>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className={linkClassName}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
