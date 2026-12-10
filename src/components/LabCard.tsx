import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectSampleBadge, ProjectStack } from "@/components/ProjectCard";
import { hasLabPage, labStatusLabels, type LabEntry } from "@/lib/lab";

/** A small card for one Lab experiment. The whole card links when it has a page. */
export function LabCard({ entry }: { entry: LabEntry }) {
  const linked = hasLabPage(entry);
  const cover = entry.images?.[0];

  return (
    <li className="group relative flex flex-col rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-accent/50 sm:p-7">
      {cover ? (
        <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-xl border border-border">
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 640px) 34rem, 100vw"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
          {labStatusLabels[entry.status]}
        </p>
        {entry.draft ? <ProjectSampleBadge label="Draft" /> : null}
      </div>
      <h2 className="mt-3 font-display text-2xl leading-tight tracking-tight text-text text-balance transition-colors group-hover:text-champagne sm:text-3xl">
        {linked ? (
          <Link
            href={`/lab/${entry.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
          >
            {entry.title}
          </Link>
        ) : (
          entry.title
        )}
      </h2>
      <p className="mt-3 leading-relaxed text-text-muted">{entry.summary}</p>
      <ProjectStack stack={entry.topics} className="mt-5" />
      {linked ? (
        <p
          aria-hidden
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-champagne"
        >
          Read more
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </p>
      ) : null}
    </li>
  );
}
