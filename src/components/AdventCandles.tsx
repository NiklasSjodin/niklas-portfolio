"use client";

import { useSyncExternalStore } from "react";

const dayMs = 24 * 60 * 60 * 1000;

/** How many Advent candles are lit on a given day: one more each Sunday. */
function litCandles(now: Date) {
  // Early January is still Christmas: all four stay lit.
  if (now.getMonth() === 0) {
    return 4;
  }

  const christmas = new Date(now.getFullYear(), 11, 25);
  // The fourth Sunday of Advent is the last Sunday before Christmas Day.
  const fourthSunday = christmas.getTime() - (christmas.getDay() || 7) * dayMs;

  let lit = 0;
  for (let week = 3; week >= 0; week -= 1) {
    if (now.getTime() >= fourthSunday - week * 7 * dayMs) {
      lit += 1;
    }
  }
  return lit;
}

/** A short seasonal line for the visitor's date, e.g. "8 days to Christmas Eve". */
function seasonalLine(now: Date) {
  const month = now.getMonth();
  const day = now.getDate();

  if (month === 0) {
    return day === 1 ? "Happy New Year!" : "";
  }
  if (month === 11 && day >= 27) {
    return "Happy New Year!";
  }
  if (month === 11 && day >= 24) {
    return "Merry Christmas!";
  }

  const today = new Date(now.getFullYear(), month, day);
  const christmasEve = new Date(now.getFullYear(), 11, 24);
  const days = Math.round((christmasEve.getTime() - today.getTime()) / dayMs);
  return `${days} ${days === 1 ? "day" : "days"} to Christmas Eve`;
}

const noSubscription = () => () => {};

/**
 * Four small candles in the homepage strip, lit by the visitor's own date.
 * The prerendered page shows them unlit; the browser lights them and adds a
 * countdown to Christmas Eve.
 */
export function AdventCandles() {
  const lit = useSyncExternalStore(
    noSubscription,
    () => litCandles(new Date()),
    () => 0,
  );
  const line = useSyncExternalStore(
    noSubscription,
    () => seasonalLine(new Date()),
    () => "",
  );

  return (
    <p className="seasonal flex flex-wrap items-center gap-x-3 gap-y-2 lg:shrink-0 lg:flex-col lg:items-start">
      <span className="flex items-center gap-3">
        <span className="text-text">Advent</span>
        <span
          role="img"
          aria-label={`${lit} of 4 Advent candles lit`}
          className="flex items-end gap-1.5 border-b-2 border-berry px-1"
        >
          {Array.from({ length: 4 }, (_, index) => {
            const isLit = index < lit;

            return (
              <span key={index} className="flex flex-col items-center gap-0.5">
                <span
                  className={`advent-flame ${
                    isLit ? "bg-champagne" : "bg-transparent"
                  }`}
                />
                <span
                  className={`h-3.5 w-1.5 rounded-t-[1px] ${isLit ? "bg-text/85" : "bg-text/30"}`}
                />
              </span>
            );
          })}
        </span>
      </span>
      {line ? <span className="whitespace-nowrap">{line}</span> : null}
    </p>
  );
}
