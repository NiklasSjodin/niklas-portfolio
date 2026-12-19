"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProjectStack } from "@/components/ProjectCard";

export type WorkIndexItem = {
  slug: string;
  title: string;
  /** e.g. "Work, 2026. Completed." */
  meta: string;
  summary: string;
  stack: readonly string[];
  /** Shows the In season badge, already filtered by `siteSeason`. */
  seasonal: boolean;
  cover?: { src: string; width: number; height: number };
};

/**
 * Selected work as a list of large titles. On wide screens a sticky preview
 * beside the list shows the cover of whichever project is pointed at or
 * focused; on narrow screens each title carries its own cover instead.
 */
export function WorkIndex({ items }: { items: readonly WorkIndexItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
      <ul className="border-t border-border">
        {items.map((item, index) => {
          const isActive = index === active;
          const headingId = `project-${item.slug}`;

          return (
            <li
              key={item.slug}
              aria-labelledby={headingId}
              className="group relative border-b border-border py-6 sm:py-7"
              onMouseEnter={() => setActive(index)}
            >
              {item.cover ? (
                <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface lg:hidden">
                  <Image
                    src={item.cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 36rem, 100vw"
                    className="object-cover object-left-top"
                  />
                </div>
              ) : null}
              <h3
                id={headingId}
                className={`font-display text-4xl leading-none tracking-tight transition-[color,translate] duration-300 motion-reduce:transition-none sm:text-5xl ${
                  isActive ? "text-champagne lg:translate-x-2" : "text-text"
                } group-hover:text-champagne`}
              >
                <Link
                  href={`/projects/${item.slug}`}
                  onFocus={() => setActive(index)}
                  className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
                >
                  {item.title}
                </Link>
              </h3>
              <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-text-muted">
                {item.meta}
                {item.seasonal ? (
                  <span className="seasonal inline-flex items-center gap-1.5 rounded-full border border-berry/70 px-2.5 py-0.5 text-xs text-text">
                    <span aria-hidden className="size-1.5 rounded-full bg-berry" />
                    In season
                  </span>
                ) : null}
              </p>
              <p className="mt-3 leading-relaxed text-text-muted lg:hidden">{item.summary}</p>
            </li>
          );
        })}
      </ul>

      {/* Decorative: everything here is also in the list, for keyboard and screen reader users. */}
      <div aria-hidden className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-border bg-surface">
          {items.map((item, index) =>
            item.cover ? (
              <div
                key={item.slug}
                className={`absolute inset-4 overflow-hidden rounded-lg border border-border transition-opacity duration-300 motion-reduce:transition-none ${
                  index === active ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={item.cover.src}
                  alt=""
                  fill
                  sizes="34rem"
                  className="object-cover object-left-top"
                />
              </div>
            ) : null,
          )}
        </div>
        {current ? (
          <div className="mt-5">
            <p className="leading-relaxed text-text-muted">{current.summary}</p>
            <ProjectStack stack={current.stack} className="mt-4" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
