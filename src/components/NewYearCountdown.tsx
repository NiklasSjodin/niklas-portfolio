"use client";

import { useSyncExternalStore } from "react";
import { SmallFireworks } from "@/components/Fireworks";
import { secondsToNewYear, subscribeToCountdown } from "@/lib/season";

function split(seconds: number) {
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
  };
}

function count(value: number, unit: string) {
  return `${value} ${unit}${value === 1 ? "" : "s"}`;
}

/** A short line, e.g. "5 days 14 hours to 2027". Seconds only in the last minute. */
function countdownLine(now: Date) {
  const left = secondsToNewYear(now);
  if (left === 0) {
    return `Happy ${now.getFullYear()}!`;
  }

  const { days, hours, minutes, seconds } = split(left);
  const parts =
    days > 0
      ? [count(days, "day"), hours > 0 ? count(hours, "hour") : ""]
      : hours > 0
        ? [count(hours, "hour"), minutes > 0 ? count(minutes, "minute") : ""]
        : [minutes > 0 ? count(minutes, "minute") : count(seconds, "second")];

  return `${parts.filter(Boolean).join(" ")} to ${now.getFullYear() + 1}`;
}

/** Takes the Advent candles' place under the hero buttons from 26 December. */
export function NewYearLine() {
  const line = useSyncExternalStore(
    subscribeToCountdown,
    () => countdownLine(new Date()),
    () => "",
  );

  return (
    <p className="seasonal season-fireworks flex flex-wrap items-center gap-x-3 gap-y-2 lg:flex-col lg:items-start">
      <span className="flex items-center gap-3">
        <span className="text-text">New Year</span>
        <SmallFireworks />
      </span>
      {/* A blank line until the browser fills it in, so the page doesn’t jump.
          On phones it has its own row, as "11 hours 30 minutes to 2027" would wrap. */}
      <span className="w-full sm:w-auto">{line || "\u00a0"}</span>
    </p>
  );
}

/**
 * The large countdown in the greeting band, to midnight on the visitor's own
 * clock. The prerendered page holds dashes until the browser fills them in.
 */
export function NewYearTimer({ className = "" }: { className?: string }) {
  const left = useSyncExternalStore<number | null>(
    subscribeToCountdown,
    () => secondsToNewYear(new Date()),
    () => null,
  );

  return (
    <div
      role="timer"
      aria-label="Time left until the new year"
      className={`season-countdown flex justify-center gap-2 sm:gap-6 ${className}`}
    >
      {Object.entries(split(left ?? 0)).map(([unit, value]) => (
        <div key={unit} className={`w-18 sm:w-24 ${unit === "seconds" ? "countdown-seconds" : ""}`}>
          <span className="block font-display text-4xl leading-none tracking-tight text-text tabular-nums sm:text-6xl">
            {left === null ? "–" : unit === "days" ? value : String(value).padStart(2, "0")}
          </span>{" "}
          <span className="mt-2 block text-sm text-text-muted">
            {value === 1 ? unit.slice(0, -1) : unit}
          </span>
        </div>
      ))}
    </div>
  );
}
