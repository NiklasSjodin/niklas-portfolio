"use client";

import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

/**
 * The current year, for the copyright line. The prerendered page shows the
 * year the site was built; the browser swaps in the visitor's own year, so the
 * footer never goes stale between deploys.
 */
export function CurrentYear() {
  return useSyncExternalStore(
    noSubscription,
    () => new Date().getFullYear(),
    () => Number(process.env.NEXT_PUBLIC_BUILD_YEAR),
  );
}
