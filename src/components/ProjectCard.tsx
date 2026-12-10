import {
  projectContextLabels,
  projectStatusLabels,
  type ProjectContext,
  type ProjectStatus,
} from "@/types/project";

export function ProjectStatusLabel({ status }: { status: ProjectStatus }) {
  return (
    <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
      {projectStatusLabels[status]}
    </span>
  );
}

/** "Work" or "Personal", as a small outlined badge. */
export function ProjectContextBadge({ context }: { context: ProjectContext }) {
  return (
    <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-[0.15em] text-text-muted uppercase">
      {projectContextLabels[context]}
    </span>
  );
}

export function ProjectSampleBadge() {
  return (
    <span className="rounded-full border border-champagne/50 px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-[0.15em] text-champagne uppercase">
      Sample
    </span>
  );
}

export function ProjectTags({ tags }: { tags: readonly string[] }) {
  if (tags.length === 0) return null;

  return (
    <ul
      aria-label="Tags"
      className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-text-muted"
    >
      {tags.map((tag) => (
        <li key={tag}>
          <span aria-hidden className="text-accent/70">
            #
          </span>
          {tag}
        </li>
      ))}
    </ul>
  );
}
