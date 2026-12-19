import { Snowflake } from "lucide-react";
import {
  projectContextLabels,
  projectStatusLabels,
  type ProjectContext,
  type ProjectStatus,
} from "@/types/project";

export function ProjectStatusLabel({ status }: { status: ProjectStatus }) {
  return (
    <span className="text-sm text-accent">
      {projectStatusLabels[status]}
    </span>
  );
}

/** Work is fjord, personal is heather, wherever a project's context is shown. */
export const projectContextText: Record<ProjectContext, string> = {
  work: "text-fjord",
  personal: "text-heather",
};

const projectContextBorder: Record<ProjectContext, string> = {
  work: "border-fjord/50",
  personal: "border-heather/50",
};

/** "Work" or "Personal", as a small outlined badge in its context colour. */
export function ProjectContextBadge({ context }: { context: ProjectContext }) {
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-xs ${projectContextBorder[context]} ${projectContextText[context]}`}
    >
      {projectContextLabels[context]}
    </span>
  );
}

export function ProjectSampleBadge({ label = "Sample" }: { label?: string }) {
  return (
    <span className="rounded-full border border-champagne/50 px-2.5 py-0.5 text-xs text-champagne">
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
          className="rounded-full border border-border bg-surface/60 px-2.5 py-1 text-xs text-text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Small badge for a project that fits the Christmas season. */
export function ProjectSeasonalBadge() {
  return (
    <span className="seasonal inline-flex items-center gap-1.5 rounded-full border border-berry/70 px-2.5 py-0.5 text-xs text-text">
      <span aria-hidden className="size-1.5 rounded-full bg-berry" />
      In season
    </span>
  );
}

/** The project's seasonal line, with a snowflake. */
export function ProjectSeasonalNote({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <p className={`seasonal flex items-start gap-2.5 text-sm leading-relaxed text-champagne ${className}`}>
      <Snowflake aria-hidden size={16} className="mt-0.5 shrink-0" />
      {text}
    </p>
  );
}
