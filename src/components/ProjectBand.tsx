import Image from "next/image";
import Link from "next/link";
import { Snowflake } from "lucide-react";
import { Container } from "@/components/Container";
import type { Project } from "@/lib/projects";
import { siteSeason } from "@/lib/site";
import { projectContextLabels, projectStatusLabels } from "@/types/project";

/** Outlined pill in the colour of the band it sits on. */
const bandPill =
  "inline-flex items-center gap-1.5 rounded-full border border-[color:var(--band-line)] px-3 py-1 text-sm";

type ProjectBandProps = {
  project: Project;
  index: number;
  /** h3 under the homepage's "Selected work", h2 on the Projects page. */
  headingLevel?: "h2" | "h3";
  /** Fetches the screenshot at once, for a band visible when the page opens. */
  preloadCover?: boolean;
};

/**
 * One project as a full-width band, alternating linen and ink, with a large
 * screenshot. The whole band is the link, through the "View" link's ::after.
 * Render inside a <ul>.
 */
export function ProjectBand({
  project,
  index,
  headingLevel: Heading = "h3",
  preloadCover = false,
}: ProjectBandProps) {
  const cover = project.cover ?? project.images?.[0];
  const imageFirst = index % 2 === 0;
  const headingId = `project-${project.slug}`;
  const seasonal = siteSeason && project.seasonal;

  return (
    <li aria-labelledby={headingId} className={`band ${index % 2 === 0 ? "band-linen" : "band-ink"} relative`}>
      {/* The screenshot always takes the wider column, on whichever side it sits. */}
      <Container
        className={`grid gap-9 py-14 sm:py-20 lg:items-center lg:gap-14 lg:py-24 ${
          imageFirst
            ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
            : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        }`}
      >
        <div className={`min-w-0 ${imageFirst ? "lg:order-last" : ""}`}>
          <ul aria-label="About this project" className="flex flex-wrap gap-2">
            <li className={bandPill}>{projectStatusLabels[project.status]}</li>
            <li className={bandPill}>{projectContextLabels[project.context]}</li>
            {project.sample ? <li className={`${bandPill} border-dashed`}>Sample</li> : null}
            {seasonal ? (
              <li className={`seasonal ${bandPill}`}>
                <span aria-hidden className="size-1.5 rounded-full bg-berry" />
                In season
              </li>
            ) : null}
          </ul>
          <Heading
            id={headingId}
            className="mt-6 font-display text-5xl leading-[0.95] tracking-[-0.03em] text-balance sm:text-6xl"
          >
            {project.title}
          </Heading>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[color:var(--band-muted)]">
            {project.summary}
          </p>
          {seasonal ? (
            <p className="seasonal mt-4 flex max-w-lg items-start gap-2.5 text-[color:var(--band-muted)]">
              <Snowflake aria-hidden size={16} className="mt-1 shrink-0" />
              {project.seasonal}
            </p>
          ) : null}
          <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[color:var(--band-line)] px-3 py-1 text-sm text-[color:var(--band-muted)]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-6 items-center text-lg font-medium underline decoration-[color:var(--band-accent)] decoration-2 underline-offset-[0.3em] outline-none transition-colors hover:decoration-current after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-[color:var(--band-ink)]"
            >
              View {project.title}
            </Link>
          </p>
        </div>

        {cover ? (
          // The whole image at its own proportions, never cropped.
          <div className="overflow-hidden rounded-2xl ring-1 ring-[color:var(--band-line)] max-lg:order-first">
            <Image
              src={cover.src}
              alt=""
              width={cover.width}
              height={cover.height}
              sizes="(min-width: 1024px) 33rem, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 3rem)"
              preload={preloadCover}
              className="block h-auto w-full"
            />
          </div>
        ) : null}
      </Container>
    </li>
  );
}
