import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { SeasonsGreeting } from "@/components/SeasonsGreeting";
import { siteSeason } from "@/lib/site";

type NextItemProps = {
  /** What the next item is, e.g. "Next project". */
  label: string;
  title: string;
  href: string;
};

/**
 * The saffron block at the end of a detail page: a link to the next project
 * or experiment, so the page's one loud moment is where to go next.
 */
export function NextItem({ label, title, href }: NextItemProps) {
  return (
    <>
      {/* In season the greeting comes first, so the page still ends on saffron. */}
      {siteSeason === "christmas" ? <SeasonsGreeting /> : null}
      <nav aria-label={label} className="band band-accent">
        <Container className="py-16 sm:py-24">
          <Link
            href={href}
            className="group inline-flex flex-col gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-8"
          >
            <span className="text-lg text-[color:var(--band-muted)]">{label}</span>
            <span className="inline-flex items-center gap-4 font-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance underline decoration-transparent decoration-2 underline-offset-[0.2em] transition-colors group-hover:decoration-current sm:text-7xl">
              {title}
              <ArrowRight
                aria-hidden
                strokeWidth={1.75}
                className="size-9 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:size-12"
              />
            </span>
          </Link>
        </Container>
      </nav>
    </>
  );
}

/** The item after `slug`, wrapping round to the first. None when there is only one. */
export function nextAfter<T extends { slug: string }>(items: readonly T[], slug: string): T | undefined {
  if (items.length < 2) return undefined;
  const position = items.findIndex((item) => item.slug === slug);
  return items[(position + 1) % items.length];
}
