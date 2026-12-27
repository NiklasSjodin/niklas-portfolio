import Image from "next/image";
import Link from "next/link";
import { ProjectSampleBadge, ProjectStack } from "@/components/ProjectCard";
import { hasLabPage, labStatusLabels, type LabEntry } from "@/lib/lab";

type LabCardProps = {
  entry: LabEntry;
  /** Fetches the screenshot at once, for a row visible when the page opens. */
  preloadCover?: boolean;
};

/**
 * One Lab experiment as a row in the list: the screenshot beside the text,
 * with a divider between rows, like the Now page. The whole row links when the
 * experiment has a page.
 */
export function LabCard({ entry, preloadCover = false }: LabCardProps) {
  const linked = hasLabPage(entry);
  const cover = entry.images?.[0];

  return (
    <li className="group relative grid gap-6 border-b border-border py-10 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-center sm:gap-10">
      {cover ? (
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 28rem, (min-width: 640px) 45vw, calc(100vw - 3rem)"
            preload={preloadCover}
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      ) : null}
      <div className={cover ? undefined : "sm:col-span-2"}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-sm text-text-muted">
            {labStatusLabels[entry.status]}
          </p>
          {entry.draft ? <ProjectSampleBadge label="Draft" /> : null}
        </div>
        <h2 className="mt-3 font-display text-2xl leading-tight tracking-tight text-text text-balance sm:text-3xl">
          {linked ? (
            <Link
              href={`/lab/${entry.slug}`}
              className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[color:var(--band-ink,var(--ring))]"
            >
              {entry.title}
            </Link>
          ) : (
            entry.title
          )}
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-text-muted">{entry.summary}</p>
        <ProjectStack stack={entry.topics} className="mt-5" />
        {linked ? (
          <p aria-hidden className="mt-6">
            <span className="font-medium text-text underline decoration-[color:var(--saffron)] decoration-4 underline-offset-4 transition-colors group-hover:decoration-current">
              Read more
            </span>
          </p>
        ) : null}
      </div>
    </li>
  );
}
