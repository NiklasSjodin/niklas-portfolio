import Link from "next/link";
import { ArrowRight } from "lucide-react";

type NextItemProps = {
  /** What the next item is, e.g. "Next project". */
  label: string;
  title: string;
  href: string;
};

/** A link to the next project or experiment, at the end of a detail page. */
export function NextItem({ label, title, href }: NextItemProps) {
  return (
    <nav aria-label={label} className="mt-16 border-t border-border pt-8">
      <Link
        href={href}
        className="group inline-flex flex-col gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span className="font-mono text-xs tracking-[0.2em] text-accent uppercase">{label}</span>
        <span className="inline-flex items-center gap-3 font-display text-3xl tracking-tight text-text transition-colors duration-300 group-hover:text-champagne sm:text-4xl">
          {title}
          <ArrowRight
            aria-hidden
            size={24}
            strokeWidth={1.5}
            className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </Link>
    </nav>
  );
}

/** The item after `slug`, wrapping round to the first. None when there is only one. */
export function nextAfter<T extends { slug: string }>(items: readonly T[], slug: string): T | undefined {
  if (items.length < 2) return undefined;
  const position = items.findIndex((item) => item.slug === slug);
  return items[(position + 1) % items.length];
}
