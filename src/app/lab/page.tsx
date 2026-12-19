import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { LabCard } from "@/components/LabCard";
import { Masthead } from "@/components/Masthead";
import { getLabEntries } from "@/lib/lab";

export function generateMetadata(): Metadata {
  return {
    title: "Lab",
    description:
      "Smaller experiments by Niklas Sjödin: automation, self-hosting, scripts and small tools that don’t need a full case study.",
    alternates: { canonical: "/lab" },
    // An empty Lab is a thin page; keep it out of search until an entry is published.
    robots: getLabEntries().length === 0 ? { index: false, follow: true } : undefined,
  };
}

export default function LabPage() {
  const entries = getLabEntries();
  const hasDrafts = entries.some((entry) => entry.draft);

  return (
    <section aria-labelledby="lab-heading">
      <Masthead
        id="lab-heading"
        title="Lab"
        intro={
          <>
            <p>
              A place for smaller experiments and things that don&rsquo;t need
              a full case study.
            </p>
            {hasDrafts ? (
              <p className="mt-4 text-base">
                Entries marked Draft are outlines and are hidden on the live site.
              </p>
            ) : null}
          </>
        }
      />
      <Container className="py-14 sm:py-20">
        {entries.length > 0 ? (
          <ul className="grid gap-x-10 gap-y-16 sm:grid-cols-2">
            {entries.map((entry) => (
              <LabCard key={entry.slug} entry={entry} />
            ))}
          </ul>
        ) : (
          <p className="text-lg">Nothing in the Lab yet. Check back soon.</p>
        )}
      </Container>
    </section>
  );
}
