import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Container } from "@/components/Container";
import { nowItems, nowUpdated } from "@/content/now";
import { formatNoteDate } from "@/lib/note-model";

export const metadata: Metadata = {
  title: "Now",
  description:
    "What Niklas Sjödin is focused on right now: what he is building, tinkering with and working towards.",
  alternates: { canonical: "/now" },
};

export default function NowPage() {
  return (
    <>
      <section aria-labelledby="now-heading">
        <Container className="pt-14 pb-14 sm:pt-20 sm:pb-20">
          <header className="max-w-3xl">
            <h1
              id="now-heading"
              className="font-display text-5xl leading-[0.95] tracking-[-0.035em] text-text text-balance sm:text-7xl"
            >
              What I’m focused on right now
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-relaxed">
              A snapshot of what has my attention at the moment, in and outside of
              work. It changes when life does.
            </p>
            <p className="mt-4 text-sm text-text-muted">
              Last updated{" "}
              <time dateTime={nowUpdated} className="text-text">
                {formatNoteDate(nowUpdated)}
              </time>
            </p>
          </header>
        </Container>

        <div className="band band-linen">
          <Container className="py-6 sm:py-10">
            <ol className="max-w-3xl">
              {nowItems.map((item) => (
                <li
                  key={item.label}
                  className="grid gap-3 border-b border-border py-10 last:border-b-0 sm:grid-cols-[8rem_1fr] sm:gap-8"
                >
                  <span className="text-sm text-text-muted sm:pt-2">
                    {item.label}
                  </span>
                  <div>
                    <p className="font-display text-2xl leading-snug text-text sm:text-3xl">
                      {item.summary}
                    </p>
                    {item.detail ? (
                      <p className="mt-4 text-lg leading-relaxed text-text-muted">
                        {item.detail}
                      </p>
                    ) : null}
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="mt-5 inline-flex min-h-6 items-center font-medium underline decoration-accent decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-current"
                      >
                        Read more
                        <span className="sr-only">&nbsp;about {item.summary.split(",")[0]}</span>
                      </Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </section>

      <ContactBand compact title="Say hello" />
    </>
  );
}
