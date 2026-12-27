import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Container } from "@/components/Container";
import { LabCard } from "@/components/LabCard";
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
    <>
      <section aria-labelledby="lab-heading">
        <Container className="pt-14 pb-14 sm:pt-20 sm:pb-20">
          <header className="max-w-3xl">
            <h1
              id="lab-heading"
              className="font-display text-6xl leading-[0.95] tracking-[-0.035em] text-text sm:text-8xl"
            >
              Lab
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-relaxed">
              A place for smaller experiments and things that don&rsquo;t need a
              full case study.
            </p>
            {hasDrafts ? (
              <p className="mt-4 text-sm leading-relaxed text-text-muted">
                Entries marked <span className="text-text">Draft</span> are
                outlines and are hidden on the live site.
              </p>
            ) : null}
          </header>
        </Container>

        {entries.length > 0 ? (
          <div className="band band-linen">
            <Container className="py-14 sm:py-20">
              <ul>
                {entries.map((entry, index) => (
                  <LabCard key={entry.slug} entry={entry} preloadCover={index === 0} />
                ))}
              </ul>
            </Container>
          </div>
        ) : (
          <Container className="pb-20">
            <p className="text-text-muted">Nothing in the Lab yet. Check back soon.</p>
          </Container>
        )}
      </section>

      <ContactBand compact title="Curious about the Lab?" />
    </>
  );
}
