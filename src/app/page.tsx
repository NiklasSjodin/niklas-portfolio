import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdventCandles } from "@/components/AdventCandles";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EmailLink, EmailText } from "@/components/EmailLink";
import { Snowfall } from "@/components/Snowfall";
import {
  ProjectFactsLine,
  ProjectSeasonalBadge,
  ProjectSeasonalNote,
  ProjectStack,
} from "@/components/ProjectCard";
import { nowItems } from "@/content/now";
import { skillGroups } from "@/content/skills";
import { formatNoteDate, getAllNotes } from "@/lib/notes";
import { getAllProjects, type Project } from "@/lib/projects";
import { rssAlternate, siteAvailability, siteContact, siteEmail, siteSeason } from "@/lib/site";

/** The page's own alternates replace the layout's, so the feed is repeated here. */
export async function generateMetadata(): Promise<Metadata> {
  const notes = await getAllNotes();
  return {
    alternates: {
      canonical: "/",
      ...(notes.length > 0 ? { types: rssAlternate } : {}),
    },
  };
}

const focus = nowItems[0];

/**
 * One stop on the signal line: an ink node sits on the line, the project
 * hangs off it. The whole row is the link, through the title's ::after.
 */
function ProjectStop({ project, first }: { project: Project; first: boolean }) {
  const cover = project.cover ?? project.images?.[0];
  const headingId = `project-${project.slug}`;

  return (
    <li
      aria-labelledby={headingId}
      className="group relative grid gap-8 pb-20 pl-7 last:pb-4 sm:pl-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:pb-28"
    >
      <span
        aria-hidden
        className="absolute top-1.5 -left-[1.125rem] size-7 border-4 border-frost bg-ink transition-colors duration-150 group-hover:bg-signal"
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <ProjectFactsLine context={project.context} year={project.year} status={project.status} />
          {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
        </div>
        <h3
          id={headingId}
          className="mt-4 text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.92] font-bold tracking-[-0.045em] text-balance"
        >
          <Link
            href={`/projects/${project.slug}`}
            className="decoration-signal decoration-[0.12em] underline-offset-[0.12em] outline-none group-hover:underline after:absolute after:inset-0 focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed">{project.summary}</p>
        {siteSeason && project.seasonal ? (
          <ProjectSeasonalNote text={project.seasonal} className="mt-4 max-w-[34rem]" />
        ) : null}
        <ProjectStack stack={project.stack} className="mt-5" />
      </div>

      {cover ? (
        <div className="relative aspect-[16/10] overflow-hidden border-2 border-ink bg-ink">
          <Image
            src={cover.src}
            alt=""
            fill
            priority={first}
            sizes="(min-width: 1152px) 38rem, (min-width: 1024px) 55vw, 100vw"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
    </li>
  );
}

export default async function HomePage() {
  const [latestNote] = await getAllNotes();
  const projects = getAllProjects();
  const progress = focus?.progress;
  const focusTitle = focus?.summary.split(",")[0];

  return (
    <>
      {/* Masthead */}
      <section
        aria-labelledby="hero-heading"
        className="on-ink relative isolate overflow-hidden bg-ink text-frost"
      >
        {siteSeason === "christmas" ? <Snowfall /> : null}
        <Container className="pt-10 pb-14 sm:pt-16 sm:pb-20">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_14rem] md:items-end lg:grid-cols-[minmax(0,1fr)_17rem]">
            <h1
              id="hero-heading"
              className="text-[clamp(4.5rem,17vw,13.5rem)] leading-[0.82] font-bold tracking-[-0.06em]"
            >
              Niklas
              <br />
              Sjödin
            </h1>

            {/* Duotone: a greyscale photo screened onto ink stays inside the palette. */}
            <figure className="m-0 w-40 sm:w-48 md:w-full max-md:order-first">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                <Image
                  src="/niklas.jpg"
                  alt="Portrait of Niklas Sjödin"
                  fill
                  priority
                  sizes="(min-width: 1024px) 17rem, (min-width: 768px) 14rem, 12rem"
                  className="object-cover object-[center_20%] mix-blend-screen grayscale contrast-125"
                />
              </div>
              {siteAvailability ? (
                <figcaption className="mt-3 flex items-center gap-2 font-medium">
                  <span aria-hidden className="size-2.5 bg-signal" />
                  {siteAvailability}
                </figcaption>
              ) : null}
            </figure>
          </div>

          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12">
            <p className="max-w-[30ch] text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-balance">
              Backend engineer. I build the integrations that move data between
              systems, mostly in C# and .NET.
            </p>
            <div>
              <p className="max-w-[44ch] text-lg leading-relaxed text-frost/80">
                Outside work I build personal tools, tinker with home
                automation and take ice cream ratings more seriously than
                necessary.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="#work" variant="signal">
                  See my work
                </Button>
                <Button href="/about" variant="outline">
                  About me
                </Button>
              </div>
            </div>
          </div>
        </Container>
        <div aria-hidden className="signal-line" />
      </section>

      {/* What I'm on right now */}
      {focus ? (
        <section aria-labelledby="now-heading" className="border-b-2 border-ink">
          <Container className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              <h2 id="now-heading" className="text-lg font-bold">
                Right now
              </h2>
              <p className="text-lg">
                {focus.label}{" "}
                {focus.href ? (
                  <Link href={focus.href} className="link font-semibold">
                    {focusTitle}
                  </Link>
                ) : (
                  <span className="font-semibold">{focusTitle}</span>
                )}
                {progress
                  ? `. Milestone ${progress.done + 1} of ${progress.total}: ${progress.current}.`
                  : "."}
              </p>
              {progress ? (
                <span
                  role="img"
                  aria-label={`${progress.done} of ${progress.total} milestones done`}
                  className="flex w-40 gap-1"
                >
                  {Array.from({ length: progress.total }, (_, index) => (
                    <span
                      key={index}
                      className={`h-3 flex-1 ${
                        index < progress.done
                          ? "bg-ink"
                          : index === progress.done
                            ? "bg-signal"
                            : "bg-ink/15"
                      }`}
                    />
                  ))}
                </span>
              ) : null}
            </div>
            {siteSeason === "christmas" ? <AdventCandles /> : null}
          </Container>
        </section>
      ) : null}

      {/* Work: every project hangs off the signal line */}
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-16 pt-16 pb-16 sm:pt-24 sm:pb-24">
        <Container>
          <h2
            id="work-heading"
            className="text-[clamp(3rem,9vw,7rem)] leading-[0.88] font-bold tracking-[-0.055em]"
          >
            Selected work
          </h2>
          <ol className="mt-12 ml-1 border-l-8 border-signal pt-2 sm:mt-16">
            {projects.map((project, index) => (
              <ProjectStop key={project.slug} project={project} first={index === 0} />
            ))}
          </ol>
          <p className="mt-10">
            <Link href="/projects" className="link text-xl font-bold">
              All projects, with the full write-ups
            </Link>
          </p>
        </Container>
      </section>

      {/* How I work */}
      <section aria-labelledby="how-heading" className="on-ink bg-ink py-16 text-frost sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <h2
              id="how-heading"
              className="text-[clamp(2.5rem,6.5vw,5rem)] leading-[0.95] font-bold tracking-[-0.045em] text-balance"
            >
              Integrations that fail loudly and are boring to operate.
            </h2>
            <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-frost/80">
              That is what I aim for at work: systems that are easy to debug,
              reliable, observable and simple to run.
            </p>
            <p className="mt-8">
              <Link
                href="/about"
                className="inline-flex min-h-10 items-center text-xl font-bold underline decoration-signal decoration-[0.14em] underline-offset-[0.2em] hover:decoration-[0.3em]"
              >
                More about me
              </Link>
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            {skillGroups.map((group, groupIndex) => (
              <div key={group.label}>
                <h3 className="border-b-2 border-frost/25 pb-3 text-lg font-bold">{group.label}</h3>
                <ul className="mt-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`py-1.5 tracking-[-0.02em] ${
                        groupIndex === 0 ? "text-2xl font-semibold" : "text-xl text-frost/75"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Latest note, once one is published */}
      {latestNote ? (
        <section aria-labelledby="note-heading" className="border-b-2 border-ink py-14">
          <Container className="grid gap-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10">
            <p className="text-lg font-medium">
              Latest note
              <br />
              <span className="opacity-75">
                {formatNoteDate(latestNote.date)}, {latestNote.readingTimeMinutes} min read
              </span>
            </p>
            <h2 id="note-heading" className="text-4xl leading-none font-bold tracking-[-0.04em] text-balance sm:text-5xl">
              <Link href={`/notes/${latestNote.slug}`} className="link">
                {latestNote.title}
              </Link>
            </h2>
          </Container>
        </section>
      ) : null}

      {/* The end of the line: get in touch */}
      <section aria-labelledby="contact-heading" className="bg-signal py-16 text-ink sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div>
            <h2
              id="contact-heading"
              className="text-[clamp(3rem,9vw,7rem)] leading-[0.88] font-bold tracking-[-0.055em] text-balance"
            >
              Have something in mind?
            </h2>
            <p className="mt-6 max-w-[40ch] text-xl leading-relaxed font-medium">
              Questions, ideas or just saying hello: the inbox is open.
            </p>
          </div>
          <ul className="flex flex-col gap-1 text-2xl font-bold tracking-[-0.02em]">
            {siteEmail ? (
              <li>
                <EmailLink
                  {...siteEmail}
                  className="inline-flex min-h-11 items-center underline decoration-ink decoration-[0.1em] underline-offset-[0.2em] [overflow-wrap:anywhere] hover:decoration-[0.2em]"
                >
                  <EmailText {...siteEmail} />
                </EmailLink>
              </li>
            ) : null}
            <li>
              <a
                href={siteContact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-ink decoration-[0.1em] underline-offset-[0.2em] hover:decoration-[0.2em]"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={siteContact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-ink decoration-[0.1em] underline-offset-[0.2em] hover:decoration-[0.2em]"
              >
                GitHub
              </a>
            </li>
          </ul>
        </Container>
      </section>
    </>
  );
}
