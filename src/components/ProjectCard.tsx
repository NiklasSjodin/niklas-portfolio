import { Snowflake } from "lucide-react";
import {
  projectContextLabels,
  projectStatusLabels,
  type ProjectContext,
  type ProjectStatus,
} from "@/types/project";

/**
 * "Work project, 2026. Completed." as one plain line. In progress gets a
 * signal square, so the one live project stands out in a list.
 */
export function ProjectFactsLine({
  context,
  year,
  status,
  className = "",
}: {
  context: ProjectContext;
  year: number;
  status: ProjectStatus;
  className?: string;
}) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-base font-medium ${className}`.trim()}>
      <span>
        {projectContextLabels[context]} project, {year}.
      </span>
      <ProjectStatusLabel status={status} />
    </p>
  );
}

export function ProjectStatusLabel({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2">
      {status === "in-progress" ? <span aria-hidden className="size-2.5 bg-signal" /> : null}
      {projectStatusLabels[status]}
    </span>
  );
}

export function ProjectSampleBadge({ label = "Sample" }: { label?: string }) {
  return (
    <span className="inline-flex items-center border-2 border-dashed border-current px-2 py-0.5 text-sm font-bold">
      {label}
    </span>
  );
}

/** The main technologies of a project, as a plain, quiet list. */
export function ProjectStack({
  stack,
  className = "",
}: {
  stack: readonly string[];
  className?: string;
}) {
  if (stack.length === 0) return null;

  return (
    <ul aria-label="Technologies" className={`flex flex-wrap gap-x-4 gap-y-1 text-base opacity-75 ${className}`.trim()}>
      {stack.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Small badge for a project that fits the Christmas season. */
export function ProjectSeasonalBadge() {
  return (
    <span className="seasonal inline-flex items-center gap-1.5 bg-signal px-2 py-0.5 text-sm font-bold text-ink">
      <Snowflake aria-hidden size={14} strokeWidth={2.5} />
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
    <p className={`seasonal flex items-start gap-2.5 leading-relaxed ${className}`.trim()}>
      <Snowflake aria-hidden size={18} className="mt-1 shrink-0 text-signal" strokeWidth={2.5} />
      {text}
    </p>
  );
}
