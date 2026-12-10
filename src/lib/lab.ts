import { labEntries, type LabEntry } from "@/content/lab";
import { showUnfinished } from "@/lib/visibility";

export type { LabEntry } from "@/content/lab";

/** Lab entries for this build: drafts only while developing or previewing. */
export function getLabEntries(): LabEntry[] {
  return labEntries.filter((entry) => showUnfinished || !entry.draft);
}
