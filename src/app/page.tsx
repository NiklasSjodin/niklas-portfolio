import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { AdventCandles } from "@/components/AdventCandles";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ContactBand } from "@/components/ContactBand";
import { NewYearLine } from "@/components/NewYearCountdown";
import { ProjectBand } from "@/components/ProjectBand";
import { Snowbank, Snowfall } from "@/components/Snowfall";
import { YearStory } from "@/components/YearStory";
import { skillGroups } from "@/content/skills";
import { formatNoteDate, getAllNotes } from "@/lib/notes";
import { getAllProjects } from "@/lib/projects";
import { rssAlternate, siteAvailability, siteName, siteSeason } from "@/lib/site";
import { getYearInReview } from "@/lib/year-in-review";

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

export default async function HomePage() {
  const [latestNote] = await getAllNotes();
  const projects = getAllProjects();
  const story = getYearInReview();
  const christmas = siteSeason === "christmas";

  return (
    <>
      {/* Hero: who I am, and the year so far as a story card. */}
      <section aria-labelledby="hero-heading" className="relative overflow-x-clip">
        <div className="relative pt-10 pb-10 sm:pt-16 sm:pb-20 lg:pt-20">
          {christmas ? <Snowfall /> : null}
          <Container>
            <div className="grid gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-16">
              <div>
                <h1
                  id="hero-heading"
                  className="font-display text-[3.4rem] leading-[0.94] tracking-[-0.035em] text-text text-balance sm:text-7xl lg:text-[5.6rem]"
                >
                  Hi, I’m Niklas. I build things that work.
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-relaxed">
                  Most of my days involve building backend services, APIs and
                  integrations with C# and .NET.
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
                    <NewYearLine />
                  </div>
                ) : null}
              </div>

              {/* Announced as a carousel, so screen reader users know the
                  buttons under the card step through slides. */}
              <section
                aria-labelledby="story-heading"
                aria-roledescription="carousel"
                className="w-full max-w-[14rem] justify-self-start sm:max-w-sm lg:max-w-none lg:justify-self-center"
              >
                <YearStory year={story.year} name={siteName} slides={story.slides} />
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
        <Container className="border-t border-border pt-12 pb-10 sm:pt-24 sm:pb-16">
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
                          ? "border border-[color:var(--band-muted)]"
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
              className="inline-flex min-h-6 items-center text-lg font-medium underline decoration-[color:var(--band-accent)] decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-current"
            >
              More about me
            </Link>
          </p>
        </Container>
      </section>

      {/* Latest note, once one is published. Between the linen and saffron
          bands, so it doesn't run on from the last project, which is ink. */}
      {latestNote ? (
        <section aria-labelledby="note-heading">
          <Container className="grid gap-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <h2
              id="note-heading"
              className="font-display text-4xl leading-[1.02] tracking-[-0.03em] text-text sm:text-5xl lg:text-6xl"
            >
              Latest note
            </h2>
            <div className="max-w-2xl">
              <p className="text-sm text-text-muted">
                {latestNote.category}, {formatNoteDate(latestNote.date)},{" "}
                {latestNote.readingTimeMinutes} min read
              </p>
              <h3 className="mt-3 font-display text-3xl tracking-tight text-balance text-text sm:text-4xl">
                <Link href={`/notes/${latestNote.slug}`} className="transition-colors hover:text-accent">
                  {latestNote.title}
                </Link>
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-text-muted">{latestNote.description}</p>
              <p className="mt-8">
                <Link
                  href="/notes"
                  className="inline-flex min-h-6 items-center text-lg font-medium underline decoration-accent decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-current"
                >
                  All notes
                </Link>
              </p>
            </div>
          </Container>
        </section>
      ) : null}

      <ContactBand greeting="before" />
    </>
  );
}
