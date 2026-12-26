import { labEntries, labStatuses, type LabEntry } from "@/content/lab";
import { IMAGE_RULE, isValidImage } from "@/lib/images";
import { showUnfinished } from "@/lib/visibility";

export { labStatusLabels } from "@/content/lab";
export type { LabEntry, LabList, LabSection, LabStatus } from "@/content/lab";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function invalid(slug: string, problem: string): never {
  throw new Error(`Invalid lab entry "${slug}": ${problem}`);
}

// Fail the build on a malformed entry, drafts included, like projects do.
const seen = new Set<string>();
for (const entry of labEntries) {
  const { slug } = entry;
  if (!SLUG_PATTERN.test(slug)) {
    invalid(slug || "(missing slug)", "slug must be lowercase kebab-case.");
  }
  if (seen.has(slug)) invalid(slug, "duplicate slug.");
  seen.add(slug);

  if (entry.title.trim() === "") invalid(slug, `"title" must be a non-empty string.`);
  if (entry.summary.trim() === "") invalid(slug, `"summary" must be a non-empty string.`);
  if (entry.metaDescription !== undefined && entry.metaDescription.length > 155) {
    invalid(slug, `"metaDescription" must be at most 155 characters, not ${entry.metaDescription.length}.`);
  }
  if (!(labStatuses as readonly string[]).includes(entry.status)) {
    invalid(slug, `"status" must be one of: ${labStatuses.join(", ")}.`);
  }
  if (typeof entry.draft !== "boolean") {
    invalid(slug, `"draft" must be true or false.`);
  }
  if (entry.topics.some((topic) => topic.trim() === "")) {
    invalid(slug, `"topics" must be a list of non-empty strings.`);
  }
  if (entry.images && !entry.images.every(isValidImage)) {
    invalid(slug, `every entry in "images" ${IMAGE_RULE}`);
  }
  if (
    entry.sections?.some(
      (section) => section.heading.trim() === "" || section.content.length === 0,
    )
  ) {
    invalid(slug, `every entry in "sections" needs a heading and content.`);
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
