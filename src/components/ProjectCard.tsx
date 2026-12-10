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

export function ProjectSampleBadge({ label = "Sample" }: { label?: string }) {
  return (
    <span className="rounded-full border border-champagne/50 px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-[0.15em] text-champagne uppercase">
      {label}
    </span>
  );
}

/** The main technologies of a project, as small chips. */
export function ProjectStack({
  stack,
  className = "",
}: {
  stack: readonly string[];
  className?: string;
}) {
  if (stack.length === 0) return null;

  return (
    <ul aria-label="Technologies" className={`flex flex-wrap gap-2 ${className}`}>
      {stack.map((item) => (
        <li
          key={item}
          className="rounded-md border border-border bg-surface/60 px-2.5 py-1 text-xs text-text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
