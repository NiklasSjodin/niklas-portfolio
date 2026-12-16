"use client";

import { CloudSnow, Snowflake } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getSnowMode, setSnowMode, snowModes, subscribeToSnow, type SnowMode } from "@/lib/season";

const modeLabels: Record<SnowMode, string> = {
  light: "light snow",
  storm: "snowstorm",
  off: "no snow",
};

/** Cycles the hero snow: light, then snowstorm, then off. */
export function SnowToggle() {
  const mode = useSyncExternalStore(subscribeToSnow, getSnowMode, () => "light" as const);
  const next = snowModes[(snowModes.indexOf(mode) + 1) % snowModes.length];
  const label = `Snow: ${modeLabels[mode]}. Switch to ${modeLabels[next]}.`;
  const Icon = mode === "storm" ? CloudSnow : Snowflake;

  return (
    <button
      type="button"
      onClick={() => setSnowMode(next)}
      title={label}
      className={`seasonal inline-flex items-center justify-center rounded-md p-2 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
        mode === "off" ? "text-text-muted hover:text-text" : "text-champagne"
      }`}
    >
      <span className="sr-only">{label}</span>
      <Icon aria-hidden size={18} />
    </button>
  );
}
