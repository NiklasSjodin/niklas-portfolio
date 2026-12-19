"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Slide = { key: string; content: ReactNode };

/**
 * playing: the current segment fills, then the story moves on (CSS animation,
 * see .story-fill in globals.css). paused: the fill stops where it is.
 * stopped: the visitor took over, or the story reached the end.
 */
type Mode = "playing" | "paused" | "stopped";

const control =
  "inline-flex size-9 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:border-accent hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:border-border aria-disabled:hover:text-text-muted";

/**
 * A short story in the style of the Wrapped tools: a segmented bar along the
 * top and one sentence per slide. It plays through once and stops; hover pauses
 * it, and with reduced motion it does not move on its own at all.
 */
export function YearStory({ heading, slides }: { heading: string; slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("playing");
  const last = slides.length - 1;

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

  if (slides.length === 0) return null;

  return (
    <div className="story min-w-0 flex-1">
      <div aria-hidden className="flex gap-1.5">
        {slides.map((slide, position) => (
          <span key={slide.key} className="h-1 flex-1 overflow-hidden rounded-full bg-accent/20">
            <span
              // A new key restarts the fill whenever this segment becomes current again.
              key={position === index ? `${slide.key}-${index}-${mode === "stopped" ? "s" : "p"}` : slide.key}
              className="story-fill block h-full bg-champagne"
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

      <div className="mt-5 flex items-center justify-between gap-4">
        <h2 id="story-heading" className="text-sm text-accent">
          {heading}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={control}
            onClick={() => go(index - 1)}
            aria-disabled={index === 0}
            aria-label="Previous"
          >
            <ChevronLeft aria-hidden size={16} />
          </button>
          <button
            type="button"
            className={`${control} motion-reduce:hidden`}
            onClick={togglePlay}
            aria-label={mode === "playing" ? "Pause" : "Play"}
          >
            {mode === "playing" ? <Pause aria-hidden size={14} /> : <Play aria-hidden size={14} />}
          </button>
          <button
            type="button"
            className={control}
            onClick={() => go(index + 1)}
            aria-disabled={index === last}
            aria-label="Next"
          >
            <ChevronRight aria-hidden size={16} />
          </button>
        </div>
      </div>

      {/* Every slide sits in the same grid cell, so the band keeps the height of
          the longest one and nothing below it jumps. */}
      <div
        className="story-slides mt-4 grid"
        aria-live={mode === "playing" ? "off" : "polite"}
        aria-atomic="true"
      >
        {slides.map((slide, position) => (
          <div
            key={slide.key}
            aria-hidden={position !== index}
            inert={position !== index}
            className={`[grid-area:1/1] max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-text text-pretty sm:text-4xl ${
              position === index ? "" : "invisible"
            }`}
          >
            <span className="sr-only">
              {position + 1} of {slides.length}:{" "}
            </span>
            {slide.content}
          </div>
        ))}
      </div>
    </div>
  );
}
