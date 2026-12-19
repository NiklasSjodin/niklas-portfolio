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
    <nav aria-label={label} className="mt-20">
      <Link
        href={href}
        className="group flex flex-col gap-2 border-t-8 border-signal pt-6"
      >
        <span className="text-base font-medium opacity-75">{label}</span>
        <span className="flex items-center gap-4 text-4xl leading-none font-bold tracking-[-0.04em] sm:text-6xl">
          {title}
          <ArrowRight
            aria-hidden
            size={40}
            strokeWidth={2.25}
            className="shrink-0 transition-transform duration-200 group-hover:translate-x-2"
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
