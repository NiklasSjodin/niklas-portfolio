import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { nowItems } from "@/content/now";
import { skillGroups } from "@/content/skills";
import { formatNoteDate, getAllNotes } from "@/lib/notes";
import { getAllProjects, type Project } from "@/lib/projects";
import { siteAvailability, siteContact } from "@/lib/site";
import { projectContextLabels, projectStatusLabels } from "@/types/project";

const focus = nowItems[0];

const tile = "relative min-w-0 overflow-hidden rounded-3xl border border-border bg-surface";
const kicker = "font-mono text-[0.6875rem] tracking-[0.2em] text-accent uppercase";
/** Makes the tile's only link cover the whole tile. */
const coverLink =
  "outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring";

function ProjectTile({ project, className }: { project: Project; className: string }) {
  const cover = project.cover ?? project.images?.[0];

  return (
    <li className={`group ${tile} flex min-h-80 flex-col ${className}`}>
      {cover ? (
        <div className="relative flex-1 overflow-hidden">
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 32rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex items-end justify-between gap-4 border-t border-border px-6 py-5">
        <div className="min-w-0">
          <p className={kicker}>
            {projectContextLabels[project.context]} · {projectStatusLabels[project.status]}
          </p>
          <h3 className="mt-1.5 font-display text-2xl tracking-tight text-text transition-colors group-hover:text-champagne sm:text-3xl">
            <Link href={`/projects/${project.slug}`} className={coverLink}>
              {project.title}
            </Link>
          </h3>
        </div>
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-text-muted transition-colors group-hover:border-champagne group-hover:text-champagne"
        >
          <ArrowUpRight size={16} />
        </span>
      </div>
    </li>
  );
}

export default async function HomePage() {
  const [latestNote] = await getAllNotes();
  const projects = getAllProjects();
  const progress = focus?.progress;

  return (
    <section aria-labelledby="hero-heading" className="pt-6 pb-16 sm:pt-10 sm:pb-24">
      <Container>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:auto-rows-[minmax(12.5rem,auto)] lg:grid-cols-4">
          {/* Intro */}
          <li
            className={`${tile} flex flex-col bg-[radial-gradient(circle_at_85%_10%,color-mix(in_srgb,var(--champagne)_16%,transparent),transparent_50%)] p-7 sm:col-span-2 sm:p-9 lg:row-span-2`}
          >
            <p className={kicker}>Backend engineer · C# / .NET &amp; integrations</p>
            <h1
              id="hero-heading"
              className="mt-5 font-display text-5xl leading-[0.95] tracking-tight text-text sm:text-6xl lg:text-7xl"
            >
              Hi, I’m Niklas.{" "}
              <em className="text-champagne">I build things that work.</em>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-text-muted sm:text-lg">
              Integrations in C# and .NET by day. Apps for home, internal tools
              and the occasional ice cream database the rest of the time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto">
              <Button href="/projects" variant="champagne">
                See my projects
                <ArrowRight aria-hidden size={16} />
              </Button>
              <Button href={siteContact.linkedin} variant="secondary" external>
                LinkedIn profile
                <ArrowUpRight aria-hidden size={16} />
              </Button>
            </div>
          </li>

          {/* Portrait */}
          <li className={`${tile} aspect-square sm:aspect-auto lg:row-span-2`}>
            <Image
              src="/niklas.jpg"
              alt="Portrait of Niklas Sjödin"
              fill
              priority
              sizes="(min-width: 1024px) 15rem, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-[center_20%]"
            />
            {siteAvailability ? (
              <p className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-background/80 px-3 py-1.5 text-xs text-text backdrop-blur">
                <span aria-hidden className="size-2 rounded-full bg-accent" />
                {siteAvailability}
              </p>
            ) : null}
          </li>

          {/* Now building */}
          {focus ? (
            <li className={`group ${tile} flex flex-col p-6 lg:row-span-2`}>
              <p className={kicker}>Now {focus.label.toLowerCase()}</p>
              <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-text transition-colors group-hover:text-champagne">
                {focus.href ? (
                  <Link href={focus.href} className={coverLink}>
                    {focus.summary.split(",")[0]}
                  </Link>
                ) : (
                  focus.summary.split(",")[0]
                )}
              </h2>
              {focus.detail ? (
                <p className="mt-4 text-sm leading-relaxed text-text-muted">
                  {focus.detail.split(". ")[0]}.
                </p>
              ) : null}
              {progress ? (
                <>
                  <div
                    role="img"
                    aria-label={`${progress.done} of ${progress.total} milestones done`}
                    className="mt-auto flex gap-1.5 pt-6"
                  >
                    {Array.from({ length: progress.total }, (_, index) => (
                      <span
                        key={index}
                        className={`h-2 flex-1 rounded-full ${
                          index < progress.done
                            ? "bg-accent"
                            : index === progress.done
                              ? "bg-[linear-gradient(90deg,var(--champagne)_50%,color-mix(in_srgb,var(--accent)_22%,transparent)_50%)]"
                              : "bg-accent/20"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-text-muted">
                    Milestone {progress.done + 1} of {progress.total} · {progress.current}
                  </p>
                </>
              ) : null}
            </li>
          ) : null}

          {/* Projects */}
          {projects.map((project) => (
            <ProjectTile
              key={project.slug}
              project={project}
              className="sm:col-span-2 lg:row-span-2"
            />
          ))}

          {/* Latest note */}
          {latestNote ? (
            <li className={`group ${tile} flex flex-col p-6 sm:col-span-2 lg:col-span-4`}>
              <p className={kicker}>Latest note · {latestNote.category}</p>
              <h2 className="mt-3 font-display text-2xl leading-tight tracking-tight text-text transition-colors group-hover:text-champagne sm:text-3xl">
                <Link href={`/notes/${latestNote.slug}`} className={coverLink}>
                  {latestNote.title}
                </Link>
              </h2>
              <p className="mt-auto pt-4 font-mono text-xs text-text-muted">
                {formatNoteDate(latestNote.date)} · {latestNote.readingTimeMinutes} min read
              </p>
            </li>
          ) : null}

          {/* Tools */}
          <li className={`${tile} p-6 sm:col-span-2`}>
            <h2 className="font-display text-3xl leading-tight tracking-tight text-text">
              What I work with
            </h2>
            {skillGroups.map((group) => (
              <div key={group.label} className="mt-5">
                <h3 className={kicker}>{group.label}</h3>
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
          </li>

          {/* Contact */}
          <li
            className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-champagne p-6 text-[#1a160d] sm:col-span-2`}
          >
            <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-[#5c4f33] uppercase">
              Contact
            </p>
            <h2 className="font-display text-4xl leading-none tracking-tight">
              <Link
                href="/contact"
                className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-[#1a160d]"
              >
                Have something in mind?
              </Link>
            </h2>
            <ul className="relative z-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {siteContact.email ? (
                <li>
                  <a
                    href={`mailto:${siteContact.email}`}
                    className="inline-flex items-center gap-2 underline decoration-[#1a160d]/30 underline-offset-4 hover:decoration-[#1a160d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a160d]"
                  >
                    <Mail aria-hidden size={16} />
                    {siteContact.email}
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={siteContact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline decoration-[#1a160d]/30 underline-offset-4 hover:decoration-[#1a160d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a160d]"
                >
                  <ArrowUpRight aria-hidden size={16} />
                  LinkedIn
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </Container>
    </section>
  );
}
