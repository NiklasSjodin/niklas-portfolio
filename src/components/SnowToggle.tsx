"use client";

import { Snowflake } from "lucide-react";
import { useSyncExternalStore } from "react";
import { isSnowOn, setSnowOn, subscribeToSnow } from "@/lib/snow";

export function SnowToggle() {
  const on = useSyncExternalStore(subscribeToSnow, isSnowOn, () => true);

  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setSnowOn(!on)}
      title={on ? "Turn snow off" : "Turn snow on"}
      className={`inline-flex items-center justify-center rounded-md p-2 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
        on ? "text-champagne" : "text-text-muted hover:text-text"
      }`}
    >
      <span className="sr-only">Snow</span>
      <Snowflake aria-hidden size={18} />
    </button>
  );
}
