import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AdventCandles } from "@/components/AdventCandles";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EmailLink, EmailText } from "@/components/EmailLink";
import { SeasonsGreeting } from "@/components/SeasonsGreeting";
import { Snowbank, Snowfall } from "@/components/Snowfall";
import {
  ProjectSeasonalBadge,
  ProjectSeasonalNote,
  projectContextText,
} from "@/components/ProjectCard";
import { nowItems } from "@/content/now";
import { principles, skillGroups } from "@/content/skills";
import { formatNoteDate, getAllNotes } from "@/lib/notes";
import { getAllProjects, type Project } from "@/lib/projects";
import {
  rssAlternate,
  siteAvailability,
  siteContact,
  siteEmail,
  siteLocation,
  siteSeason,
} from "@/lib/site";
import { projectContextLabels, projectStatusLabels } from "@/types/project";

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

/** A small label that names what follows: plain text, sentence case. */
const label = "text-sm text-accent";
const textLink =
  "text-champagne underline decoration-champagne/40 underline-offset-4 transition-colors hover:decoration-champagne";
const sectionHeading = "font-display text-5xl leading-none tracking-tight text-text sm:text-6xl";

/**
 * "Work · 2026", plus "In progress" when it isn't finished. The context takes
 * its colour (fjord or heather); year and status stay muted.
 */
function ProjectLabel({ project, stackStatus = false }: { project: Project; stackStatus?: boolean }) {
  return (
    <span className="text-sm text-text-muted">
      <span className={projectContextText[project.context]}>
        {projectContextLabels[project.context]}
      </span>{" "}
      · {project.year}
      {project.status !== "completed" ? (
        <span className={stackStatus ? "md:block" : undefined}>
          {" "}
          · {projectStatusLabels[project.status]}
        </span>
      ) : null}
    </span>
  );
}

/** The answers a recruiter scans for. Facts without a value are left out. */
function Facts() {
  const facts = [
    { term: "Role", value: "Backend engineer" },
    { term: "Every day", value: "C#, .NET, Azure" },
    ...(siteLocation ? [{ term: "Based in", value: siteLocation }] : []),
    ...(siteAvailability ? [{ term: "Open to", value: siteAvailability }] : []),
  ];

  return (
    <dl className="relative grid grid-cols-2 border-y border-border sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none">
      {siteSeason === "christmas" ? <Snowbank /> : null}
      {facts.map((fact, index) => (
        <div
          key={fact.term}
          className={`py-4 pr-4 sm:py-5 ${
            index % 2 === 1 ? "border-l border-border pl-4 sm:pl-5" : ""
          } ${index >= 2 ? "border-t border-border sm:border-t-0 sm:border-l sm:pl-5" : ""}`}
        >
          <dt className={label}>{fact.term}</dt>
          <dd className="mt-1 text-text">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The first project in `projects.ts`, given room for its outcome. */
function FeaturedProject({ project }: { project: Project }) {
  const cover = project.cover ?? project.images?.[0];
  const headingId = `project-${project.slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className="group relative grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12"
    >
      {cover ? (
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface">
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      ) : null}

      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-3">
          <ProjectLabel project={project} />
          {siteSeason && project.seasonal ? <ProjectSeasonalBadge /> : null}
        </p>
        <h3
          id={headingId}
          className="mt-3 font-display text-4xl leading-none tracking-tight text-text transition-colors group-hover:text-champagne sm:text-5xl"
        >
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed text-text-muted">{project.summary}</p>

        {project.outcome ? (
          <div className="mt-6 rounded-r-lg border-l-2 border-champagne bg-surface/60 px-5 py-4">
            <p className="text-sm text-champagne">Outcome</p>
            <p className="mt-1 leading-relaxed text-text">{project.outcome}</p>
          </div>
        ) : null}

        <dl className="mt-6 text-sm">
          {project.role ? (
            <div className="grid grid-cols-[6rem_1fr] gap-4 border-t border-border py-2.5">
              <dt className="text-accent">Role</dt>
              <dd className="text-text">{project.role}</dd>
            </div>
          ) : null}
          <div className="grid grid-cols-[6rem_1fr] gap-4 border-y border-border py-2.5">
            <dt className="text-accent">Built with</dt>
            <dd className="text-text">{project.stack.join(", ")}</dd>
          </div>
        </dl>

        {siteSeason && project.seasonal ? (
          <ProjectSeasonalNote text={project.seasonal} className="mt-5" />
        ) : null}

        <p className="mt-7">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-6 items-center gap-2 font-medium text-champagne underline decoration-champagne/40 underline-offset-4 outline-none transition-colors group-hover:decoration-champagne after:absolute after:inset-0 focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
          >
            Read the {project.title} case study
            <ArrowRight aria-hidden size={16} />
          </Link>
        </p>
      </div>
    </article>
  );
}

/** One scannable row per remaining project. The whole row is the link. */
function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="group relative grid gap-x-6 gap-y-1.5 py-5 md:grid-cols-[9.5rem_11rem_minmax(0,1fr)_10rem_1rem] md:items-baseline">
      <ProjectLabel project={project} stackStatus />
      <h3 className="font-display text-3xl leading-tight tracking-tight text-text transition-colors group-hover:text-champagne">
        <Link
          href={`/projects/${project.slug}`}
          className="outline-none after:absolute after:inset-0 focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
        >
          {project.title}
        </Link>
      </h3>
      <p className="leading-relaxed text-text-muted">
        {project.summary}
        {siteSeason && project.seasonal ? (
          <span className="ml-2 inline-block align-middle">
            <ProjectSeasonalBadge />
          </span>
        ) : null}
      </p>
      <p className="font-mono text-xs leading-relaxed text-text-muted">
        <span className="sr-only">Built with </span>
        {project.stack.join(" · ")}
      </p>
      <ArrowRight
        aria-hidden
        size={16}
        className="hidden text-champagne transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none md:block"
      />
    </li>
  );
}

export default async function HomePage() {
  const [latestNote] = await getAllNotes();
  const [featured, ...rest] = getAllProjects();
  const workCount = [featured, ...rest].filter((p) => p?.context === "work").length;
  const personalCount = [featured, ...rest].filter((p) => p?.context === "personal").length;
  const progress = focus?.progress;
  // e.g. "Home Inventory, milestone 6 of 8": the milestone being worked on.
  const focusLine = progress
    ? `${focus.summary.split(",")[0]}, milestone ${progress.done + 1} of ${progress.total}`
    : "";

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-x-clip pb-4">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-72 left-1/2 -z-10 h-[34rem] w-full max-w-4xl -translate-x-1/2 rounded-full bg-accent/10 blur-[80px] sm:blur-[120px]"
        />
        {/* The snow falls over this part and lands on the facts row below it. */}
        <div className="relative pt-10 pb-12 sm:pt-20 sm:pb-16">
          {siteSeason === "christmas" ? <Snowfall /> : null}
          <Container>
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_13rem] md:items-end md:gap-14 lg:grid-cols-[minmax(0,1fr)_15rem]">
              <figure className="m-0 w-24 sm:w-32 md:order-last md:w-full">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src="/niklas.jpg"
                    alt="Portrait of Niklas Sjödin"
                    fill
                    priority
                    sizes="(min-width: 1024px) 15rem, (min-width: 768px) 13rem, (min-width: 640px) 8rem, 6rem"
                    className="object-cover object-[center_20%]"
                  />
                </div>
              </figure>

              <div>
                <h1
                  id="hero-heading"
                  className="max-w-3xl font-display text-5xl leading-[0.98] tracking-tight text-balance text-text sm:text-6xl lg:text-7xl"
                >
                  I build .NET integrations that{" "}
                  <em className="text-champagne">fail loudly</em> and are boring
                  to operate.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
                  I’m Niklas, a <span className="text-text">backend engineer</span>{" "}
                  working in C# and .NET: APIs, Azure Functions and the
                  integrations that move data between systems. I also build the
                  internal tools my colleagues use, and a few apps for home.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="#work" variant="champagne">
                    See selected work
                    <ArrowDown aria-hidden size={16} />
                  </Button>
                  <Button href={siteContact.linkedin} variant="secondary" external>
                    CV on LinkedIn
                    <ArrowUpRight aria-hidden size={16} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </div>

        <Container>
          <Facts />
        </Container>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 py-16 sm:py-24">
        <Container>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="work-heading" className={sectionHeading}>
              Selected work
            </h2>
            <p className="text-sm text-text-muted">
              {workCount} built at work · {personalCount} in my own time
            </p>
          </div>

          {featured ? <FeaturedProject project={featured} /> : null}

          {rest.length > 0 ? (
            <ul aria-label="More projects" className="mt-14 divide-y divide-border border-y border-border">
              {rest.map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
            </ul>
          ) : null}

          {focus && progress ? (
            <div className="mt-10 flex flex-col gap-3 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-10">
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
              {siteSeason === "christmas" ? <AdventCandles /> : null}
            </div>
          ) : null}
        </Container>
      </section>

      {/* Latest note, once one is published */}
      {latestNote ? (
        <section aria-labelledby="note-heading" className="border-t border-border py-12">
          <Container className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
            <p className={label}>Latest note, in {latestNote.category}</p>
            <h2 id="note-heading" className="font-display text-3xl tracking-tight text-text sm:flex-1">
              <Link href={`/notes/${latestNote.slug}`} className="transition-colors hover:text-champagne">
                {latestNote.title}
              </Link>
            </h2>
            <p className="font-mono text-xs text-text-muted">
              {formatNoteDate(latestNote.date)}, {latestNote.readingTimeMinutes} min read
            </p>
          </Container>
        </section>
      ) : null}

      {/* How I work */}
      <section aria-labelledby="how-heading" className="bg-moss py-16 sm:py-24">
        <Container>
          <h2 id="how-heading" className={sectionHeading}>
            How I work
          </h2>
          <ol className="mt-10 grid border-t border-border md:grid-cols-3">
            {principles.map((principle, index) => (
              <li
                key={principle.title}
                className={`py-7 md:pr-7 ${
                  index > 0 ? "border-t border-border md:border-t-0 md:border-l md:pl-7" : ""
                }`}
              >
                <span aria-hidden className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-3xl leading-tight tracking-tight text-text">
                  {principle.title}
                </h3>
                <p className="mt-3 leading-relaxed text-text-muted">{principle.body}</p>
                {principle.proof ? (
                  <p className="mt-4 text-sm leading-relaxed text-text-muted">
                    <Link href={principle.proof.href} className={textLink}>
                      Example
                    </Link>
                    : {principle.proof.text}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>

          <dl className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-[8rem_1fr]">
            {skillGroups.map((group, index) => (
              <div key={group.label} className="contents">
                <dt className={`${label} ${index > 0 ? "mt-3 sm:mt-0" : ""}`}>{group.label}</dt>
                <dd className={index === 0 ? "text-text" : "text-text-muted"}>
                  {group.skills.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-10">
            <Link href="/about" className={`inline-flex min-h-6 items-center font-medium ${textLink}`}>
              More about me
            </Link>
          </p>
        </Container>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact-heading" className="border-t border-border py-16 sm:py-28">
        <Container>
          <h2 id="contact-heading" className="text-lg text-text-muted">
            Questions, ideas or just saying hello: the inbox is open.
          </h2>
          {siteEmail ? (
            <p className="mt-4">
              <EmailLink
                {...siteEmail}
                className="font-display text-4xl leading-tight tracking-tight text-champagne underline decoration-champagne/30 decoration-1 underline-offset-[0.2em] transition-colors [overflow-wrap:anywhere] hover:decoration-champagne sm:text-6xl"
              >
                <EmailText {...siteEmail} />
              </EmailLink>
            </p>
          ) : null}
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <a
                href={siteContact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-6 items-center gap-2 ${textLink}`}
              >
                LinkedIn
                <ArrowUpRight aria-hidden size={16} />
              </a>
            </li>
            <li>
              <a
                href={siteContact.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-6 items-center gap-2 ${textLink}`}
              >
                GitHub
                <ArrowUpRight aria-hidden size={16} />
              </a>
            </li>
          </ul>
        </Container>
      </section>

      {/* The season's greeting closes the homepage only, not every page. */}
      {siteSeason === "christmas" ? <SeasonsGreeting /> : null}
    </>
  );
}
