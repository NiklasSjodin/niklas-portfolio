import type { Metadata } from "next";
import { LabCard } from "@/components/LabCard";
import { Section } from "@/components/Section";
import { getLabEntries } from "@/lib/lab";

export function generateMetadata(): Metadata {
  return {
    title: "Lab",
    description:
      "Smaller experiments by Niklas Sjödin: automation, self-hosting, scripts and small tools that don't need a full case study.",
    alternates: { canonical: "/lab" },
    // An empty Lab is a thin page; keep it out of search until an entry is published.
    robots: getLabEntries().length === 0 ? { index: false, follow: true } : undefined,
  };
}

export default function LabPage() {
  const entries = getLabEntries();
  const hasDrafts = entries.some((entry) => entry.draft);

  return (
    <Section ariaLabelledBy="lab-heading">
      <header className="max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent uppercase">
          Smaller experiments
        </p>
        <h1
          id="lab-heading"
          className="font-display text-4xl tracking-tight text-text sm:text-5xl"
        >
          Lab
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-text-muted">
          A place for smaller experiments and things that don&apos;t need a
          full case study.
        </p>
        {hasDrafts ? (
          <p className="mt-4 text-sm leading-relaxed text-text-muted">
            Entries marked <span className="text-champagne">Draft</span> are
            outlines and are hidden on the live site.
          </p>
        ) : null}
      </header>

      {entries.length > 0 ? (
        <ul className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-2">
          {entries.map((entry) => (
            <LabCard key={entry.title} entry={entry} />
          ))}
        </ul>
      ) : (
        <p className="mt-14 text-text-muted">
          Nothing in the Lab yet. Check back soon.
        </p>
      )}
    </Section>
  );
}
