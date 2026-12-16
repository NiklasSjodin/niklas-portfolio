/**
 * Whether the hero snow is on. The choice lives on `<html data-snow>` (set
 * before first paint by `snowInitScript`) and in localStorage, so it survives
 * reloads without a flash of snow.
 */

const storageKey = "snow";
const changeEvent = "snowchange";

/** Inline script for the document, run before the page paints. */
export const snowInitScript = `try{if(localStorage.getItem("${storageKey}")==="off")document.documentElement.dataset.snow="off"}catch(e){}`;

export function isSnowOn() {
  return document.documentElement.dataset.snow !== "off";
}

export function setSnowOn(on: boolean) {
  if (on) {
    delete document.documentElement.dataset.snow;
  } else {
    document.documentElement.dataset.snow = "off";
  }

  try {
    localStorage.setItem(storageKey, on ? "on" : "off");
  } catch {
    // Private mode or storage disabled: the choice lasts for this page only.
  }

  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeToSnow(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  return () => window.removeEventListener(changeEvent, onChange);
}
