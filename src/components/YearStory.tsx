"use client";

import Image from "next/image";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { subscribeToCountdown } from "@/lib/season";
import type { StoryTone } from "@/lib/year-in-review";

type Slide = { key: string; tone: StoryTone; content: ReactNode };

/**
 * playing: the current segment fills, then the story moves on (CSS animation,
 * see .story-fill in globals.css). paused: the fill stops where it is.
 * stopped: the visitor took over, or the story reached the end.
 */
type Mode = "playing" | "paused" | "stopped";

const control =
  "inline-flex size-11 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-accent hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:border-border aria-disabled:hover:text-text-muted";

/**
 * "2026 so far", then "2026 in review" once the visitor's year has moved past
 * the story's. The prerendered page goes by the year the site was built. The
 * New Year countdown's tick makes an open page change at midnight with it.
 */
function useHeading(year: string) {
  const headingIn = (current: number) =>
    current > Number(year) ? `${year} in review` : `${year} so far`;

  return useSyncExternalStore(
    subscribeToCountdown,
    () => headingIn(new Date().getFullYear()),
    () => headingIn(Number(process.env.NEXT_PUBLIC_BUILD_YEAR)),
  );
}

/**
 * The year as a story card, the way the Wrapped tools tell one: a segmented
 * bar, a cover (the portrait) and one sentence per slide on a project colour.
 * It plays through once and stops; hover pauses it, and with reduced motion it
 * does not move on its own at all.
 */
export function YearStory({
  year,
  name,
  slides: facts,
}: {
  /** The year the story is about, e.g. "2026". */
  year: string;
  name: string;
  slides: Slide[];
}) {
  const heading = useHeading(year);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("playing");
  // The cover is slide 0; the facts follow.
  const count = facts.length + 1;
  const last = count - 1;

  function go(to: number) {
    setIndex(Math.max(0, Math.min(last, to)));
    setMode("stopped");
  }

  function advance() {
    if (index >= last) {
      setMode("stopped");
    } else {
      setIndex(index + 1);
    }
  }

  function togglePlay() {
    if (mode === "playing") {
      setMode("paused");
    } else {
      if (mode === "stopped" && index >= last) setIndex(0);
      setMode("playing");
    }
  }

  const slideClass = (position: number) =>
    `[grid-area:1/1] ${position === index ? "" : "invisible"}`;

  return (
    <div className="story w-full">
      <h2 id="story-heading" className="sr-only">
        {heading}
      </h2>

      <div aria-hidden className="flex gap-1.5">
        {Array.from({ length: count }, (_, position) => (
          <span key={position} className="h-1 flex-1 overflow-hidden rounded-full bg-text/15">
            <span
              // A new key restarts the fill whenever this segment becomes current again.
              key={position === index ? `${index}-${mode === "stopped" ? "s" : "p"}` : position}
              className="story-fill block h-full bg-accent"
              data-state={
                position < index
                  ? "done"
                  : position > index
                    ? "todo"
                    : mode === "stopped"
                      ? "done"
                      : mode
              }
              onAnimationEnd={position === index ? advance : undefined}
            />
          </span>
        ))}
      </div>

      {/* Every slide sits in the same grid cell, so the card never changes size.
          On phones it is as tall as its tallest slide, so no text is cut off. */}
      <div
        className="story-slides mt-3 grid min-h-70 overflow-hidden rounded-[1.75rem] sm:aspect-[9/12] sm:min-h-0"
        aria-live={mode === "playing" ? "off" : "polite"}
        aria-atomic="true"
      >
        <div
          aria-hidden={index !== 0}
          inert={index !== 0}
          className={`${slideClass(0)} relative flex flex-col bg-surface`}
        >
          <div className="relative min-h-0 flex-1">
            <Image
              src="/niklas.jpg"
              alt={`Portrait of ${name}`}
              fill
              priority
              sizes="(min-width: 1024px) 22rem, (min-width: 640px) 20rem, 100vw"
              className="object-cover object-[center_22%]"
            />
          </div>
          <div className="px-6 pt-5 pb-6 sm:px-7">
            <p className="text-sm text-text-muted">{name}</p>
            <p className="mt-1 font-display text-2xl leading-none tracking-tight text-text sm:text-3xl">
              {heading}
            </p>
          </div>
        </div>

        {facts.map((slide, offset) => {
          const position = offset + 1;
          return (
            <div
              key={slide.key}
              aria-hidden={position !== index}
              inert={position !== index}
              className={`${slideClass(position)} band band-${slide.tone === "ink" ? "surface" : slide.tone} flex flex-col justify-between p-6 sm:p-7`}
            >
              <p className="text-sm text-[color:var(--band-muted)]">
                <span className="sr-only">
                  {position} of {facts.length}.{" "}
                </span>
                {heading}
              </p>
              {/* wrap-anywhere: with a visitor's own wider text spacing a long
                  word breaks instead of being cut off at the card's edge. */}
              <div className="font-display text-[2rem] leading-[1.06] tracking-tight wrap-anywhere text-pretty sm:text-[2.35rem]">
                {slide.content}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <button
          type="button"
          className={control}
          onClick={() => go(index - 1)}
          aria-disabled={index === 0}
          aria-label="Previous slide"
        >
          <ChevronLeft aria-hidden size={18} />
        </button>
        <button
          type="button"
          className={`${control} motion-reduce:hidden`}
          onClick={togglePlay}
          aria-label={mode === "playing" ? "Pause" : "Play"}
        >
          {mode === "playing" ? <Pause aria-hidden size={15} /> : <Play aria-hidden size={15} />}
        </button>
        <button
          type="button"
          className={control}
          onClick={() => go(index + 1)}
          aria-disabled={index === last}
          aria-label="Next slide"
        >
          <ChevronRight aria-hidden size={18} />
        </button>
      </div>
    </div>
  );
}
