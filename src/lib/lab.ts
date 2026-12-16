import { labEntries, type LabEntry } from "@/content/lab";
import { showUnfinished } from "@/lib/visibility";

export { labStatusLabels } from "@/content/lab";
export type { LabEntry, LabList, LabSection, LabStatus } from "@/content/lab";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Fail the build on a malformed or duplicate slug, like projects do.
const seen = new Set<string>();
for (const entry of labEntries) {
  if (!SLUG_PATTERN.test(entry.slug)) {
    throw new Error(`Invalid lab entry "${entry.slug}": slug must be lowercase kebab-case.`);
  }
  if (seen.has(entry.slug)) {
    throw new Error(`Invalid lab entry "${entry.slug}": slug is used twice.`);
  }
  seen.add(entry.slug);
  if (entry.metaDescription !== undefined && entry.metaDescription.length > 155) {
    throw new Error(
      `Invalid lab entry "${entry.slug}": metaDescription must be at most 155 characters.`,
    );
  }
}

/** Lab entries for this build: drafts only while developing or previewing. */
export function getLabEntries(): LabEntry[] {
  return labEntries.filter((entry) => showUnfinished || !entry.draft);
}

/** Whether an entry has a write-up, and so a page of its own. */
export function hasLabPage(entry: LabEntry): boolean {
  return entry.sections !== undefined && entry.sections.length > 0;
}

/** Slugs of every entry with a page, drafts included, for `generateStaticParams`. */
export function getLabPageSlugs(): string[] {
  return labEntries.filter(hasLabPage).map((entry) => entry.slug);
}

/** Look an entry up by slug. Only entries visible in this build, with a page. */
export function getLabEntryBySlug(slug: string): LabEntry | undefined {
  if (!SLUG_PATTERN.test(slug)) return undefined;
  return getLabEntries().find((entry) => entry.slug === slug && hasLabPage(entry));
}
