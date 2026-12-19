import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { AdventCandles } from "@/components/AdventCandles";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EmailLink, EmailText } from "@/components/EmailLink";
import { Snowbank, Snowfall } from "@/components/Snowfall";
import {
  ProjectContextBadge,
  ProjectSeasonalBadge,
  ProjectSeasonalNote,
  ProjectStack,
  ProjectStatusLabel,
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

const kicker = "font-mono text-xs tracking-[0.2em] text-accent uppercase";
const textLink =
  "text-champagne underline decoration-champagne/40 underline-offset-4 transition-colors hover:decoration-champagne";

function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const cover = project.cover ?? project.images?.[0];
  const imageFirst = index % 2 === 0;
  const headingId = `project-${project.slug}`;

  return (
    <li
      aria-labelledby={headingId}
      className="group relative grid gap-7 py-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center md:gap-12 md:py-14"
    >
      {cover ? (
        <div
          className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface ${
            imageFirst ? "" : "md:order-last"
          }`}
        >
          {/* A dark mat around every cover, so light screenshots sit as quietly as dark ones. */}
          <div className="absolute inset-3 overflow-hidden rounded-lg border border-border sm:inset-4">
            <Image
              src={cover.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 36rem, (min-width: 768px) 55vw, 100vw"
              className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      ) : null}

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-mono text-sm text-text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <ProjectStatusLabel status={project.status} />
          <ProjectContextBadge context={project.context} />
          {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
        </div>
        <h3
          id={headingId}
          className="mt-4 font-display text-4xl leading-none tracking-tight text-text transition-colors group-hover:text-champagne sm:text-5xl"
        >
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed text-text-muted sm:text-lg">{project.summary}</p>
        {siteSeason && project.seasonal ? (
          <ProjectSeasonalNote text={project.seasonal} className="mt-4" />
        ) : null}
        <ProjectStack stack={project.stack} className="mt-5" />

        <p className="mt-7">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 font-medium text-champagne outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
          >
            View {project.title}
            <ArrowRight
              aria-hidden
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </p>
      </div>
    </li>
  );
}

export default async function HomePage() {
  const [latestNote] = await getAllNotes();
  const projects = getAllProjects();
  const workCount = projects.filter((project) => project.context === "work").length;
  const progress = focus?.progress;
  // e.g. "Home Inventory · 6 of 8": the milestone being worked on.
  const focusLine = progress
    ? `${focus.summary.split(",")[0]} · ${progress.done + 1} of ${progress.total}`
    : "";
  // A short taste: the full list is in the How I work card further down.
  const dailySkills = skillGroups[0].skills.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-x-clip pb-12 sm:pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-72 left-1/2 -z-10 h-[34rem] w-full max-w-4xl -translate-x-1/2 rounded-full bg-accent/10 blur-[80px] sm:blur-[120px]"
        />
        {siteSeason === "christmas" ? (
          // A warm, candlelit glow behind the portrait for the season.
          <div
            aria-hidden
            className="seasonal pointer-events-none absolute top-24 right-[-20%] -z-10 size-[24rem] rounded-full bg-champagne/15 blur-[90px] sm:right-[-5%] sm:size-[30rem] sm:blur-[110px]"
          />
        ) : null}
        {/* The snow falls over this part and lands on the snowbank below it. */}
        <div className="relative pt-12 pb-14 sm:pt-20 sm:pb-20">
          {siteSeason === "christmas" ? <Snowfall /> : null}
          <Container>
            <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:items-center md:gap-14 lg:grid-cols-[minmax(0,1fr)_17rem]">
              <div>
                <p className={kicker}>Backend engineer · C# / .NET</p>
                <h1
                  id="hero-heading"
                  className="mt-6 font-display text-6xl leading-[0.92] tracking-tight text-text sm:text-7xl lg:text-8xl"
                >
                  Hi, I’m Niklas.
                  <br />
                  <span className="block text-balance text-champagne">
                    I build things that work.
                  </span>
                </h1>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-text-muted">
                  Most of my days involve building backend services, APIs and
                  integrations with <span className="text-text">C# and .NET</span>.
                  Outside work, I build personal tools, experiment with automation
                  and occasionally take ice cream ratings more seriously than
                  necessary.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button href="/about" variant="champagne">
                    About me
                    <ArrowRight aria-hidden size={16} />
                  </Button>
                  <Button href={siteContact.linkedin} variant="secondary" external>
                    LinkedIn profile
                    <ArrowUpRight aria-hidden size={16} />
                  </Button>
                </div>
              </div>

              <figure className="m-0 mx-auto w-full max-w-64 md:mx-0 md:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src="/niklas.jpg"
                    alt="Portrait of Niklas Sjödin"
                    fill
                    priority
                    sizes="(min-width: 1024px) 17rem, (min-width: 768px) 15rem, 100vw"
                    className="object-cover object-[center_20%]"
                  />
                </div>
                {siteAvailability ? (
                  <figcaption className="mt-3 flex items-center gap-2 text-sm text-text-muted">
                    <span aria-hidden className="size-2 rounded-full bg-accent" />
                    {siteAvailability}
                  </figcaption>
                ) : null}
              </figure>
            </div>

          </Container>
        </div>

        <Container>
          <div className="relative flex flex-col gap-3 border-y border-border py-5 font-mono text-[0.8125rem] text-text-muted lg:flex-row lg:items-center lg:gap-10">
            {siteSeason === "christmas" ? <Snowbank /> : null}
            <p>
              <span className="text-text">Every day</span>
              {/* Lines break between skills, never inside one. */}
              {dailySkills.map((skill, position) => (
                <Fragment key={skill}>
                  {" "}
                  <span className="whitespace-nowrap">
                    {position > 0 ? "· " : ""}
                    {skill}
                  </span>
                </Fragment>
              ))}
            </p>
            {focus && progress ? (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-text">Now</span>
                {focus.href ? (
                  <Link
                    href={focus.href}
                    className="-my-1 inline-flex min-h-6 items-center py-1 transition-colors hover:text-champagne"
                  >
                    {focusLine}
                  </Link>
                ) : (
                  <span>{focusLine}</span>
                )}
                <span
                  role="img"
                  aria-label={`${progress.done} of ${progress.total} milestones done`}
                  className="flex w-24 gap-1"
                >
                  {Array.from({ length: progress.total }, (_, index) => (
                    <span
                      key={index}
                      className={`h-1.5 flex-1 rounded-full ${
                        index < progress.done
                          ? "bg-accent"
                          : index === progress.done
                            ? "bg-champagne"
                            : "bg-accent/20"
                      }`}
                    />
                  ))}
                </span>
              </p>
            ) : null}
            {siteSeason === "christmas" ? <AdventCandles /> : null}
          </div>
        </Container>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 pb-10">
        <Container>
          <div className="pt-8 sm:pt-12">
            <h2
              id="work-heading"
              className="font-display text-5xl leading-none tracking-tight text-text sm:text-6xl"
            >
              Selected work
            </h2>
            <p className={`mt-4 ${kicker}`}>
              {projects.length} projects · {workCount} work · {projects.length - workCount} personal
            </p>
          </div>
          <ul className="mt-6 divide-y divide-border">
            {projects.map((project, index) => (
              <ProjectShowcase key={project.slug} project={project} index={index} />
            ))}
          </ul>
        </Container>
      </section>

      {/* Latest note, once one is published */}
      {latestNote ? (
        <section aria-labelledby="note-heading" className="border-t border-border py-12">
          <Container className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
            <p className={kicker}>Latest note · {latestNote.category}</p>
            <h2 id="note-heading" className="font-display text-3xl tracking-tight text-text sm:flex-1">
              <Link href={`/notes/${latestNote.slug}`} className="transition-colors hover:text-champagne">
                {latestNote.title}
              </Link>
            </h2>
            <p className="font-mono text-xs text-text-muted">
              {formatNoteDate(latestNote.date)} · {latestNote.readingTimeMinutes} min read
            </p>
          </Container>
        </section>
      ) : null}

      {/* About and contact */}
      <section aria-label="How I work and contact" className="border-t border-border py-16 sm:py-24">
        <Container className="grid gap-4 md:grid-cols-2 md:gap-6">
          <div className="flex min-w-0 flex-col rounded-2xl border border-border bg-surface/40 p-7 sm:p-10">
            <p className={kicker}>How I work</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-text sm:text-5xl">
              Integrations that fail loudly and are{" "}
              <span className="text-champagne">boring to operate.</span>
            </h2>
            {skillGroups.map((group) => (
              <div key={group.label} className="mt-7">
                <h3 className="font-mono text-[0.6875rem] tracking-[0.16em] text-accent uppercase">
                  {group.label}
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-full border px-3 py-1.5 text-sm ${
                        group === skillGroups[0]
                          ? "border-accent/60 text-text"
                          : "border-border text-text-muted"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-auto pt-8">
              <Link href="/about" className={`inline-flex min-h-6 items-center ${textLink}`}>
                More about me
              </Link>
            </p>
          </div>

          <div className="flex min-w-0 flex-col rounded-2xl border border-border bg-surface/40 p-7 sm:p-10">
            <p className={kicker}>Contact</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-text sm:text-5xl">
              Have something in mind?
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-text-muted">
              Questions, ideas or just saying hello: the inbox is open.
            </p>
            <ul className="mt-auto flex flex-col gap-3 pt-8 text-lg">
              {siteEmail ? (
                <li>
                  <EmailLink {...siteEmail} className={`inline-flex items-center gap-3 [overflow-wrap:anywhere] ${textLink}`}>
                    <Mail aria-hidden size={18} />
                    <EmailText {...siteEmail} />
                  </EmailLink>
                </li>
              ) : null}
              <li>
                <a
                  href={siteContact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 ${textLink}`}
                >
                  <ArrowUpRight aria-hidden size={18} />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteContact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 ${textLink}`}
                >
                  <ArrowUpRight aria-hidden size={18} />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
