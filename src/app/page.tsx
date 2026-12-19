import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { AdventCandles } from "@/components/AdventCandles";
import { Container } from "@/components/Container";
import { EmailLink, EmailText } from "@/components/EmailLink";
import { ScoopCalculator } from "@/components/ScoopCalculator";
import { Snowbank, Snowfall } from "@/components/Snowfall";
import { WorkIndex, type WorkIndexItem } from "@/components/WorkIndex";
import { skillGroups } from "@/content/skills";
import { getNowItems } from "@/lib/now";
import { formatNoteDate, getAllNotes } from "@/lib/notes";
import { getAllProjects } from "@/lib/projects";
import { rssAlternate, siteAvailability, siteContact, siteEmail, siteHeadline, siteSeason } from "@/lib/site";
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

const textLink =
  "text-champagne underline decoration-champagne/40 underline-offset-4 transition-colors hover:decoration-champagne";

/** The first Now item with milestones, as a track of named steps. */
function Workbench() {
  const focus = getNowItems()[0];
  const progress = focus?.progress;
  if (!focus || !progress) return siteSeason === "christmas" ? <AdventStrip /> : null;

  // e.g. "Home Inventory, a local-first app…" becomes "Home Inventory".
  const name = focus.summary.split(",")[0];

  return (
    <section aria-labelledby="workbench-heading" className="relative border-y border-border py-7 sm:py-8">
      {siteSeason === "christmas" ? <Snowbank /> : null}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
        <div>
          <h2 id="workbench-heading" className="font-display text-3xl leading-tight tracking-tight text-text">
            On the workbench: {name}
          </h2>
          {focus.href ? (
            <p className="mt-1">
              <Link href={focus.href} className={`inline-flex min-h-6 items-center text-sm ${textLink}`}>
                Read the write-up<span className="sr-only">&nbsp;about {name}</span>
              </Link>
            </p>
          ) : null}
        </div>
        {siteSeason === "christmas" ? (
          <div className="text-sm text-text-muted">
            <AdventCandles />
          </div>
        ) : null}
      </div>

      <ol
        aria-label={`Milestones, ${progress.done} of ${progress.total} done`}
        className="mt-7 grid grid-cols-4 gap-x-3 gap-y-6 sm:grid-cols-8 sm:gap-x-2"
      >
        {progress.milestones.map((milestone, index) => {
          const state = index < progress.done ? "done" : index === progress.done ? "current" : "next";

          return (
            <li
              key={milestone}
              aria-current={state === "current" ? "step" : undefined}
              className={`text-xs leading-snug hyphens-auto [overflow-wrap:anywhere] sm:text-sm sm:[overflow-wrap:normal] ${state === "current" ? "text-text" : "text-text-muted"}`}
            >
              <span
                aria-hidden
                className={`mb-3 block h-1.5 rounded-full ${
                  state === "done"
                    ? "bg-accent"
                    : state === "current"
                      ? "bg-champagne shadow-[0_0_12px_var(--color-champagne)]"
                      : "bg-accent/20"
                }`}
              />
              <span className="block text-xs text-text-muted tabular-nums">{index + 1}</span>
              {milestone}
              <span className="sr-only">
                {state === "done" ? ", done" : state === "current" ? ", in progress" : ", not started"}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** In season without a milestone to show, the candles get the strip to themselves. */
function AdventStrip() {
  return (
    <div className="relative border-y border-border py-5 text-sm text-text-muted">
      <Snowbank />
      <AdventCandles />
    </div>
  );
}

export default async function HomePage() {
  const [latestNote] = await getAllNotes();
  const workItems: WorkIndexItem[] = getAllProjects().map((project) => {
    const cover = project.cover ?? project.images?.[0];
    return {
      slug: project.slug,
      title: project.title,
      meta: `${projectContextLabels[project.context]}, ${project.year}. ${projectStatusLabels[project.status]}.`,
      summary: project.summary,
      stack: project.stack,
      seasonal: Boolean(siteSeason && project.seasonal),
      cover: cover ? { src: cover.src, width: cover.width, height: cover.height } : undefined,
    };
  });

  return (
    <>
      {/* Hero: the name, large enough to frame the portrait. */}
      <section aria-labelledby="hero-heading" className="relative overflow-x-clip">
        {siteSeason === "christmas" ? (
          // A warm, candlelit glow behind the portrait for the season.
          <div
            aria-hidden
            className="seasonal pointer-events-none absolute top-10 right-[-25%] -z-10 size-[22rem] rounded-full bg-champagne/15 blur-[90px] sm:right-[-5%] sm:size-[30rem] sm:blur-[110px]"
          />
        ) : null}
        <div className="relative pt-6 pb-12 sm:pt-10 sm:pb-16">
          {siteSeason === "christmas" ? <Snowfall /> : null}
          <Container className="relative">
            <figure className="relative m-0 mb-[-2.75rem] ml-auto w-[52%] max-w-60 sm:mb-[-4rem] md:absolute md:top-2 md:right-8 md:mb-0 md:w-[17rem] md:max-w-none lg:w-[19rem]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl border border-border bg-surface">
                <Image
                  src="/niklas.jpg"
                  alt="Portrait of Niklas Sjödin"
                  fill
                  priority
                  sizes="(min-width: 1024px) 19rem, (min-width: 768px) 17rem, 52vw"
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

            <h1
              id="hero-heading"
              className="relative font-display text-[clamp(4.75rem,19vw,14.5rem)] leading-[0.8] tracking-[-0.035em] text-text"
            >
              Niklas
              <span className="block pl-[min(8vw,6rem)] text-champagne">Sjödin</span>
            </h1>

            <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-2 md:gap-10">
              <p className="font-display text-3xl leading-[1.1] text-balance text-text sm:text-4xl">
                {siteHeadline}. I build things that work, at work and at home.
              </p>
              <p className="max-w-md text-lg leading-relaxed text-text-muted">
                Most days that means services, APIs and integrations in C# and
                .NET. Outside work I build personal tools, experiment with home
                automation and take ice cream ratings more seriously than
                necessary.
              </p>
            </div>
          </Container>
        </div>

        <Container>
          <Workbench />
        </Container>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 py-16 sm:py-24">
        <Container>
          <h2
            id="work-heading"
            className="mb-8 font-display text-5xl leading-none tracking-tight text-text sm:mb-10 sm:text-6xl"
          >
            Selected work
          </h2>
          <WorkIndex items={workItems} />
        </Container>
      </section>

      {/* The Glass Atlas formula, to try */}
      <section aria-labelledby="scoop-heading" className="border-t border-border py-16 sm:py-24">
        <Container className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:gap-14">
          <div>
            <h2
              id="scoop-heading"
              className="font-display text-5xl leading-[1.02] tracking-tight text-balance text-text sm:text-6xl"
            >
              Rate a scoop the way I do
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-text-muted">
              This is the scoring formula from{" "}
              <Link href="/projects/glass-atlas" className={textLink}>
                Glass Atlas
              </Link>
              , my ice cream journal. Taste counts most. Leave a quality out and
              the other weights scale up to fill the gap. The same formula runs in
              C# and inside PostgreSQL, and a shared test checks that they agree.
            </p>
          </div>
          <ScoopCalculator />
        </Container>
      </section>

      {/* Latest note, once one is published */}
      {latestNote ? (
        <section aria-labelledby="note-heading" className="border-t border-border py-12">
          <Container className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
            <p className="text-sm text-accent">Latest note, in {latestNote.category}</p>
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
      <section aria-labelledby="craft-heading" className="border-t border-border py-16 sm:py-24">
        <Container className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-14">
          <div>
            <h2
              id="craft-heading"
              className="font-display text-4xl leading-[1.05] tracking-tight text-balance text-text sm:text-5xl"
            >
              Integrations that fail loudly and are boring to operate.
            </h2>
            <p className="mt-6">
              <Link href="/about" className={`inline-flex min-h-6 items-center font-medium ${textLink}`}>
                More about me
              </Link>
            </p>
          </div>
          <div className="flex flex-col gap-7">
            {skillGroups.map((group, index) => (
              <div key={group.label}>
                <h3 className="text-sm text-accent">{group.label}</h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-full border px-3 py-1.5 text-sm ${
                        index === 0 ? "border-accent/60 text-text" : "border-border text-text-muted"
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

      {/* Contact */}
      <section aria-labelledby="hello-heading" className="border-t border-border py-20 text-center sm:py-28">
        <Container>
          <h2
            id="hello-heading"
            className="font-display text-7xl leading-[0.95] tracking-tight text-text sm:text-8xl"
          >
            Say hello.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-text-muted">
            Questions, ideas or just saying hello: the inbox is open.
          </p>
          <ul className="mt-8 flex flex-col items-center gap-3 text-lg sm:flex-row sm:justify-center sm:gap-8">
            {siteEmail ? (
              <li>
                <EmailLink
                  {...siteEmail}
                  className={`inline-flex min-h-6 items-center gap-2.5 [overflow-wrap:anywhere] ${textLink}`}
                >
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
                className={`inline-flex min-h-6 items-center gap-2.5 ${textLink}`}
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
                className={`inline-flex min-h-6 items-center gap-2.5 ${textLink}`}
              >
                <ArrowUpRight aria-hidden size={18} />
                GitHub
              </a>
            </li>
          </ul>
        </Container>
      </section>
    </>
  );
}
