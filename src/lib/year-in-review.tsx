import Link from "next/link";
import type { ReactNode } from "react";
import { nowItems, nowUpdated } from "@/content/now";
import { getLabEntries } from "@/lib/lab";
import { getAllProjects } from "@/lib/projects";
import type { ProjectBand } from "@/types/project";

/**
 * The "so far this year" story on the homepage. Every sentence is computed from
 * the content files (projects, Now and Lab), so it stays true as they change and
 * nothing here needs editing by hand.
 */

/** Each slide sits on one of the project band colours (see globals.css). */
export type StorySlide = { key: string; tone: ProjectBand; content: ReactNode };

const numberWords = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

function count(n: number) {
  return numberWords[n] ?? String(n);
}

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function plural(n: number, one: string, many: string) {
  return n === 1 ? one : many;
}

/** "A", "A and B", "A, B and C". */
function joinWithAnd(items: ReactNode[]): ReactNode[] {
  return items.flatMap((item, index) => {
    if (index === 0) return [item];
    return [index === items.length - 1 ? " and " : ", ", item];
  });
}

const link =
  "underline decoration-[color:var(--band-line)] decoration-2 underline-offset-[0.18em] transition-colors hover:decoration-current";

/** The milestone bar: one segment per milestone, in the colour of the text around it. */
export function MilestoneBar({ done, total }: { done: number; total: number }) {
  return (
    <span
      role="img"
      aria-label={`${done} of ${total} milestones done`}
      className="flex w-40 gap-1"
    >
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={`h-1.5 flex-1 rounded-full ${
            index < done ? "bg-current" : index === done ? "bg-current opacity-55" : "bg-current opacity-20"
          }`}
        />
      ))}
    </span>
  );
}

export function getYearInReview(): { year: string; slides: StorySlide[] } {
  const year = nowUpdated.slice(0, 4);
  const slides: StorySlide[] = [];

  const projects = getAllProjects().filter((project) => String(project.year) === year);
  const finished = projects.filter((project) => project.status === "completed");
  if (projects.length > 0) {
    slides.push({
      key: "projects",
      tone: "plum",
      content: (
        <>
          {capitalise(count(projects.length))} {plural(projects.length, "project", "projects")} in{" "}
          {year}
          {finished.length > 0
            ? `, and ${finished.length === projects.length ? "all" : count(finished.length)} of them ${plural(finished.length, "is", "are")} finished.`
            : "."}
        </>
      ),
    });
  }

  const work = projects.filter((project) => project.context === "work");
  if (work.length > 0) {
    slides.push({
      key: "work",
      tone: "forest",
      content: (
        <>
          {capitalise(count(work.length))} {plural(work.length, "was", "were")} built at work:{" "}
          {joinWithAnd(
            work.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className={link}>
                {project.title}
              </Link>
            )),
          )}
          .
        </>
      ),
    });
  }

  const building = nowItems.find((item) => item.progress);
  if (building?.progress) {
    const { done, total, current } = building.progress;
    const name = building.summary.split(",")[0];
    slides.push({
      key: "building",
      tone: "linen",
      content: (
        <>
          <span className="block">
            {building.label}{" "}
            {building.href ? (
              <Link href={building.href} className={link}>
                {name}
              </Link>
            ) : (
              name
            )}
            : milestone {Math.min(done + 1, total)} of {total}, {current}.
          </span>
          <span className="mt-5 block">
            <MilestoneBar done={done} total={total} />
          </span>
        </>
      ),
    });
  }

  const lab = getLabEntries();
  const inUse = lab.filter((entry) => entry.status === "in-use").length;
  if (lab.length > 0) {
    const usage =
      inUse === 0
        ? ""
        : inUse === lab.length
          ? lab.length === 1
            ? ", in use"
            : lab.length === 2
              ? ", both in use"
              : ", all in use"
          : `, ${count(inUse)} of them in use`;
    slides.push({
      key: "lab",
      tone: "pistachio",
      content: (
        <>
          {capitalise(count(lab.length))} smaller{" "}
          {plural(lab.length, "experiment", "experiments")} in the{" "}
          <Link href="/lab" className={link}>
            Lab
          </Link>
          {usage}.
        </>
      ),
    });
  }

  return { year, slides };
}
