/**
 * Client-side state for the Christmas decorations. Both values live on
 * `<html>` and are set before first paint by `seasonInitScript`:
 *
 * - `data-season="off"` outside the season window, so the decorations take
 *   themselves down without a new deploy (they are still all behind
 *   `siteSeason` in `site.ts`).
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
 * take Christmas down.
 */
export const seasonInitScript = `try{var d=document.documentElement,n=new Date(),m=n.getMonth(),t=n.getDate();if(!(m===11||(m===0&&t<=13)||(m===10&&t>=27)))d.dataset.season="off";var s=localStorage.getItem("${storageKey}");if(s==="off"||s==="storm")d.dataset.snow=s}catch(e){}`;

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
