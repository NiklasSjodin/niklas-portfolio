import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectSampleBadge, ProjectStack } from "@/components/ProjectCard";
import type { LabEntry } from "@/lib/lab";

/** A small card for one Lab experiment. The whole card links when `href` is set. */
export function LabCard({ entry }: { entry: LabEntry }) {
  const external = entry.href !== undefined && /^https?:/.test(entry.href);

  return (
    <li className="group relative flex flex-col rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-accent/50">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
          {entry.demonstrates}
        </p>
        {entry.draft ? <ProjectSampleBadge label="Draft" /> : null}
      </div>
      <h2 className="mt-3 font-display text-2xl leading-tight tracking-tight text-text">
        {entry.href ? (
          <Link
            href={entry.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center gap-1.5 outline-none after:absolute after:inset-0 group-hover:text-champagne focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-ring"
          >
            {entry.title}
            <ArrowUpRight aria-hidden size={18} />
          </Link>
        ) : (
          entry.title
        )}
      </h2>
      <p className="mt-3 leading-relaxed text-text-muted">{entry.summary}</p>
      {entry.stack ? <ProjectStack stack={entry.stack} className="mt-auto pt-5" /> : null}
    </li>
  );
}
