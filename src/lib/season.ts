/**
 * Client-side state for the Christmas decorations. Both values live on
 * `<html>` and are set before first paint by `seasonInitScript`:
 *
 * - `data-season` follows the visitor's date, so the decorations change and
 *   take themselves down without a new deploy (they are still all behind
 *   `siteSeason` in `site.ts`). Unset is Christmas, `countdown` is
 *   26–31 December, `newyear` is 1–13 January and `off` is the rest of the year.
 * - `data-snow` holds the visitor's snow setting, remembered in localStorage.
 */

export const snowModes = ["light", "storm", "off"] as const;

export type SnowMode = (typeof snowModes)[number];

const storageKey = "snow";
const changeEvent = "snowchange";

/**
 * Inline script for the document, run before the page paints. By the
 * visitor's own date, the season runs from 27 November, the earliest possible
 * first Sunday of Advent, to 13 January, the day Swedish homes traditionally
 * take Christmas down. From 26 December fireworks and a countdown to the new
 * year replace the candles, the sleigh and the Christmas greeting.
 */
export const seasonInitScript = `try{var d=document.documentElement,n=new Date(),m=n.getMonth(),t=n.getDate();if(!(m===11||(m===0&&t<=13)||(m===10&&t>=27)))d.dataset.season="off";else if(m===0)d.dataset.season="newyear";else if(m===11&&t>=26)d.dataset.season="countdown";var s=localStorage.getItem("${storageKey}");if(s==="off"||s==="storm")d.dataset.snow=s}catch(e){}`;

export function getSnowMode(): SnowMode {
  const value = document.documentElement.dataset.snow;
  return value === "off" || value === "storm" ? value : "light";
}

export function setSnowMode(mode: SnowMode) {
  if (mode === "light") {
    delete document.documentElement.dataset.snow;
  } else {
    document.documentElement.dataset.snow = mode;
  }

  try {
    localStorage.setItem(storageKey, mode);
  } catch {
    // Private mode or storage disabled: the choice lasts for this page only.
  }

  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeToSnow(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  return () => window.removeEventListener(changeEvent, onChange);
}

/** Whole seconds until midnight on New Year's Eve, 0 once it is January. */
export function secondsToNewYear(now: Date) {
  if (now.getMonth() === 0) {
    return 0;
  }
  const midnight = new Date(now.getFullYear() + 1, 0, 1);
  return Math.ceil((midnight.getTime() - now.getTime()) / 1000);
}

/**
 * Calls back at every whole second while the countdown is showing. At midnight
 * it moves the page on to the New Year greeting and stops.
 */
export function subscribeToCountdown(onChange: () => void) {
  const { dataset } = document.documentElement;
  let timer: number | undefined;

  function schedule() {
    timer = window.setTimeout(tick, 1000 - (Date.now() % 1000));
  }

  function tick() {
    if (secondsToNewYear(new Date()) === 0) {
      dataset.season = "newyear";
    } else {
      schedule();
    }
    onChange();
  }

  if (dataset.season === "countdown") {
    schedule();
  }
  return () => window.clearTimeout(timer);
}
