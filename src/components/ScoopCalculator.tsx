"use client";

import { useId, useState } from "react";

/**
 * The Glass Atlas tasting score, as described on its project page: a weighted
 * average of the qualities actually rated, with the weights rescaled when a
 * quality is left out. Ratings run from 1 to 10 in half points.
 */
const qualities = [
  { name: "Taste", weight: 35, start: 8.5 },
  { name: "Texture", weight: 25, start: 8 },
  { name: "Sweetness", weight: 15, start: 7 },
  { name: "Appearance", weight: 10, start: 7.5 },
  { name: "Value", weight: 15, start: 7.5 },
] as const;

type Rating = { rated: boolean; value: number };

function overall(ratings: readonly Rating[]) {
  let sum = 0;
  let weights = 0;
  ratings.forEach((rating, index) => {
    if (!rating.rated) return;
    sum += rating.value * qualities[index].weight;
    weights += qualities[index].weight;
  });
  return weights === 0 ? undefined : sum / weights;
}

export function ScoopCalculator() {
  const id = useId();
  const [ratings, setRatings] = useState<Rating[]>(() =>
    qualities.map((quality) => ({ rated: true, value: quality.start })),
  );
  const score = overall(ratings);

  const update = (index: number, change: Partial<Rating>) =>
    setRatings((current) =>
      current.map((rating, position) => (position === index ? { ...rating, ...change } : rating)),
    );

  return (
    <form
      aria-labelledby={`${id}-title`}
      onSubmit={(event) => event.preventDefault()}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <h3 id={`${id}-title`} className="sr-only">
        Ice cream score calculator
      </h3>
      <p className="flex items-baseline gap-3">
        <output
          htmlFor={qualities.map((_, index) => `${id}-${index}`).join(" ")}
          aria-live="polite"
          className="font-display text-7xl leading-none text-champagne tabular-nums sm:text-8xl"
        >
          {score === undefined ? "–" : score.toFixed(1)}
        </output>
        <span className="text-sm text-text-muted">
          {score === undefined ? "Rate at least one quality" : "overall, out of 10"}
        </span>
      </p>

      <ul className="mt-6 flex flex-col gap-1">
        {qualities.map((quality, index) => {
          const rating = ratings[index];
          const inputId = `${id}-${index}`;

          return (
            <li
              key={quality.name}
              className={`grid grid-cols-[1.5rem_minmax(0,1fr)_2.25rem] items-center gap-x-3 gap-y-1 py-1.5 sm:min-h-11 sm:grid-cols-[1.5rem_minmax(0,7.5rem)_minmax(0,1fr)_2.25rem] sm:py-0 transition-opacity motion-reduce:transition-none ${
                rating.rated ? "" : "opacity-50"
              }`}
            >
              <input
                type="checkbox"
                checked={rating.rated}
                onChange={(event) => update(index, { rated: event.target.checked })}
                aria-label={`Include ${quality.name.toLowerCase()}`}
                className="size-4.5 accent-accent"
              />
              <label htmlFor={inputId} className="text-sm text-text">
                {quality.name}
                <span className="ml-1.5 text-xs text-text-muted">{quality.weight}%</span>
              </label>
              <input
                id={inputId}
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={rating.value}
                disabled={!rating.rated}
                onChange={(event) => update(index, { value: Number(event.target.value) })}
                className="col-span-3 row-start-2 h-6 w-full accent-champagne disabled:cursor-not-allowed sm:col-span-1 sm:col-start-3 sm:row-start-1"
              />
              <span aria-hidden className="col-start-3 row-start-1 text-right text-sm text-text tabular-nums sm:col-start-4">
                {rating.value}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-5 text-sm leading-relaxed text-text-muted">
        Untick a quality to leave it out, as if it went unrated.
      </p>
    </form>
  );
}
