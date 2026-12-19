import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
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
    <section aria-labelledby="now-heading">
      <Masthead
        id="now-heading"
        title="Now"
        intro={
          <>
            <p>
              A snapshot of what has my attention at the moment, in and outside
              of work. It changes when life does.
            </p>
            <p className="mt-4 text-base">
              Last updated <time dateTime={nowUpdated}>{formatNoteDate(nowUpdated)}</time>
            </p>
          </>
        }
      />

      <Container className="py-14 sm:py-20">
        <ul className="border-t-2 border-ink">
          {nowItems.map((item) => (
            <li
              key={item.label}
              className="grid gap-3 border-b-2 border-ink py-10 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10"
            >
              <h2 className="text-2xl font-bold tracking-[-0.03em] sm:pt-1">{item.label}</h2>
              <div className="max-w-[44rem]">
                <p className="text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-balance">
                  {item.summary}
                </p>
                {item.progress ? (
                  <span
                    role="img"
                    aria-label={`${item.progress.done} of ${item.progress.total} milestones done`}
                    className="mt-6 flex max-w-72 gap-1"
                  >
                    {Array.from({ length: item.progress.total }, (_, index) => (
                      <span
                        key={index}
                        className={`h-3 flex-1 ${
                          index < item.progress!.done
                            ? "bg-ink"
                            : index === item.progress!.done
                              ? "bg-signal"
                              : "bg-ink/15"
                        }`}
                      />
                    ))}
                  </span>
                ) : null}
                {item.detail ? (
                  <p className="mt-5 text-lg leading-[1.7]">{item.detail}</p>
                ) : null}
                {item.href ? (
                  <Link href={item.href} className="link mt-5 inline-flex min-h-10 items-center text-lg font-bold">
                    Read more
                    <span className="sr-only">&nbsp;about {item.summary.split(",")[0]}</span>
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
