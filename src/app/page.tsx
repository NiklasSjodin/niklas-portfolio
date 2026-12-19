import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Mail, Snowflake } from "lucide-react";
import { AdventCandles } from "@/components/AdventCandles";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { EmailLink, EmailText } from "@/components/EmailLink";
import { Snowbank, Snowfall } from "@/components/Snowfall";
import { YearStory } from "@/components/YearStory";
import { skillGroups } from "@/content/skills";
import { formatNoteDate, getAllNotes } from "@/lib/notes";
import { getAllProjects, type Project } from "@/lib/projects";
import { rssAlternate, siteAvailability, siteContact, siteEmail, siteName, siteSeason } from "@/lib/site";
import { getYearInReview } from "@/lib/year-in-review";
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

/** Links on the raspberry contact block: ink on raspberry, underlined. */
const contactLink =
  "underline decoration-[color:var(--band-line)] decoration-2 underline-offset-[0.25em] transition-colors hover:decoration-current";

/** Outlined pill in the colour of the band it sits on. */
const bandPill =
  "inline-flex items-center gap-1.5 rounded-full border border-[color:var(--band-line)] px-3 py-1 text-sm";

/**
 * One project as a full-width band, alternating linen and ink, with a large
 * screenshot. The whole band is the link, through the "View" link's ::after.
 */
function ProjectBand({ project, index }: { project: Project; index: number }) {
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
            {seasonal ? (
              <li className={`seasonal ${bandPill}`}>
                <span aria-hidden className="size-1.5 rounded-full bg-berry" />
                In season
              </li>
            ) : null}
          </ul>
          <h3
            id={headingId}
            className="mt-6 font-display text-5xl leading-[0.95] tracking-[-0.03em] text-balance sm:text-6xl"
          >
            {project.title}
          </h3>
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
                className="rounded-full bg-[color:var(--band-line)] px-3 py-1 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link
              href={`/projects/${project.slug}`}
              className="text-lg font-medium underline decoration-[color:var(--band-accent)] decoration-2 underline-offset-[0.3em] outline-none transition-colors hover:decoration-current after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-[color:var(--band-ink)]"
            >
              View {project.title}
            </Link>
          </p>
        </div>

        {cover ? (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-[color:var(--band-line)] max-lg:order-first">
            <Image
              src={cover.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 38rem, 100vw"
              className="object-cover object-left-top"
            />
          </div>
        ) : null}
      </Container>
    </li>
  );
}

export default async function HomePage() {
  const [latestNote] = await getAllNotes();
  const projects = getAllProjects();
  const story = getYearInReview();
  const christmas = siteSeason === "christmas";

  return (
    <>
      {/* Hero: who I am, and the year so far as a story card. */}
      <section aria-labelledby="hero-heading" className="relative overflow-x-clip">
        <div className="relative pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20">
          {christmas ? <Snowfall /> : null}
          <Container>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-16">
              <div>
                <h1
                  id="hero-heading"
                  className="font-display text-[3.4rem] leading-[0.94] tracking-[-0.035em] text-text text-balance sm:text-7xl lg:text-[5.6rem]"
                >
                  Hi, I’m Niklas. I build things that work.
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-relaxed">
                  Most of my days involve building backend services, APIs and
                  integrations with <span className="text-text">C# and .NET</span>.
                  Outside work, I build personal tools, experiment with automation
                  and occasionally take ice cream ratings more seriously than
                  necessary.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button href="#work" variant="accent">
                    See my work
                    <ArrowDown aria-hidden size={16} />
                  </Button>
                  <Button href="/about" variant="secondary">
                    About me
                  </Button>
                </div>
                {siteAvailability ? (
                  <p className="mt-8 flex items-center gap-2 text-sm text-text-muted">
                    <span aria-hidden className="size-2 rounded-full bg-accent" />
                    {siteAvailability}
                  </p>
                ) : null}
                {christmas ? (
                  <div className="mt-12 text-sm text-text-muted">
                    <AdventCandles />
                  </div>
                ) : null}
              </div>

              <section
                aria-labelledby="story-heading"
                className="w-full max-w-sm justify-self-center lg:max-w-none"
              >
                <YearStory heading={`${story.year} so far`} name={siteName} slides={story.slides} />
              </section>
            </div>
          </Container>
        </div>
        {christmas ? (
          <Container>
            <div className="relative">
              <Snowbank />
            </div>
          </Container>
        ) : null}
      </section>

      {/* Work: every project as a band in its own colour. */}
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-16">
        <Container className="border-t border-border pt-16 pb-12 sm:pt-24 sm:pb-16">
          <h2
            id="work-heading"
            className="font-display text-5xl leading-none tracking-[-0.03em] text-text sm:text-7xl"
          >
            Selected work
          </h2>
        </Container>
        <ul>
          {projects.map((project, index) => (
            <ProjectBand key={project.slug} project={project} index={index} />
          ))}
        </ul>
      </section>

      {/* Latest note, once one is published */}
      {latestNote ? (
        <section aria-labelledby="note-heading" className="border-b border-border py-14">
          <Container className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
            <p className="text-sm text-text-muted">Latest note, in {latestNote.category}</p>
            <h2 id="note-heading" className="font-display text-3xl tracking-tight text-text sm:flex-1">
              <Link href={`/notes/${latestNote.slug}`} className="transition-colors hover:text-accent">
                {latestNote.title}
              </Link>
            </h2>
            <p className="text-sm text-text-muted">
              {formatNoteDate(latestNote.date)}, {latestNote.readingTimeMinutes} min read
            </p>
          </Container>
        </section>
      ) : null}

      {/* How I work: linen, continuing the rhythm of the bands. */}
      <section aria-labelledby="how-heading" className="band band-linen">
        <Container className="py-20 sm:py-28">
          <h2
            id="how-heading"
            className="max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl"
          >
            Integrations that fail loudly and are boring to operate.
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-sm text-[color:var(--band-muted)]">{group.label}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-full px-3.5 py-1.5 text-sm ${
                        group === skillGroups[0]
                          ? "bg-[color:var(--band-line)]"
                          : "border border-[color:var(--band-line)] text-[color:var(--band-muted)]"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12">
            <Link
              href="/about"
              className="text-lg font-medium underline decoration-[color:var(--band-accent)] decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-current"
            >
              More about me
            </Link>
          </p>
        </Container>
      </section>

      {/* Contact: the one loud block on the page, where a visit should end. */}
      <section aria-labelledby="contact-heading" className="band band-accent">
        <Container className="grid gap-12 py-20 sm:py-28 md:grid-cols-2 md:items-end md:gap-16">
          <div>
            <h2
              id="contact-heading"
              className="font-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance lg:text-6xl"
            >
              Have something in mind?
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
              Questions, ideas or just saying hello: the inbox is open.
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            {siteEmail ? (
              <li>
                <EmailLink
                  {...siteEmail}
                  className={`inline-flex items-center gap-3 text-xl font-medium [overflow-wrap:anywhere] sm:text-2xl ${contactLink}`}
                >
                  <Mail aria-hidden size={24} className="shrink-0" />
                  <EmailText {...siteEmail} />
                </EmailLink>
              </li>
            ) : null}
            <li>
              <a
                href={siteContact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-3 text-xl ${contactLink}`}
              >
                <ArrowUpRight aria-hidden size={22} />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={siteContact.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-3 text-xl ${contactLink}`}
              >
                <ArrowUpRight aria-hidden size={22} />
                GitHub
              </a>
            </li>
          </ul>
        </Container>
      </section>
    </>
  );
}
