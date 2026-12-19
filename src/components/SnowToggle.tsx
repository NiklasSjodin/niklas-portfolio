"use client";

import { CloudSnow, Snowflake } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getSnowMode, setSnowMode, snowModes, subscribeToSnow, type SnowMode } from "@/lib/season";

const modeLabels: Record<SnowMode, string> = {
  light: "light snow",
  storm: "snowstorm",
  off: "no snow",
};

/** Cycles the masthead snow: light, then snowstorm, then off. */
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
      className={`seasonal inline-flex size-10 items-center justify-center transition-colors ${
        mode === "off" ? "text-frost/60 hover:text-frost" : "text-signal"
      }`}
    >
      <span className="sr-only">{label}</span>
      <Icon aria-hidden size={18} />
    </button>
  );
}
