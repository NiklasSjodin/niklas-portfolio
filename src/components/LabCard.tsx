import Image from "next/image";
import Link from "next/link";
import { ProjectSampleBadge, ProjectStack } from "@/components/ProjectCard";
import { hasLabPage, labStatusLabels, type LabEntry } from "@/lib/lab";

/** One Lab experiment. The whole block links when it has a page. */
export function LabCard({ entry }: { entry: LabEntry }) {
  const linked = hasLabPage(entry);
  const cover = entry.images?.[0];

  return (
    <li className="group relative flex flex-col border-t-8 border-ink pt-6 transition-colors duration-150 hover:border-signal">
      {cover ? (
        <div className="relative mb-6 aspect-[16/10] overflow-hidden border-2 border-ink bg-ink">
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1152px) 34rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-base font-medium">{labStatusLabels[entry.status]}</p>
        {entry.draft ? <ProjectSampleBadge label="Draft" /> : null}
      </div>
      <h2 className="mt-3 text-3xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-4xl">
        {linked ? (
          <Link
            href={`/lab/${entry.slug}`}
            className="outline-none decoration-signal decoration-[0.12em] underline-offset-[0.12em] group-hover:underline after:absolute after:inset-0 focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
          >
            {entry.title}
          </Link>
        ) : (
          entry.title
        )}
      </h2>
      <p className="mt-4 text-lg leading-relaxed">{entry.summary}</p>
      <ProjectStack stack={entry.topics} className="mt-4" />
    </li>
  );
}
