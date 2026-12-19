import { projects as projectContent } from "@/content/projects";
import {
  projectBands,
  projectContexts,
  projectStatuses,
  type Project,
  type ProjectImage,
  type ProjectLinks,
} from "@/types/project";
import { showUnfinished } from "@/lib/visibility";

export type { Project } from "@/types/project";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function invalid(slug: string, problem: string): never {
  throw new Error(`Invalid project "${slug}": ${problem}`);
}

function requireText(slug: string, value: string, key: string): string {
  if (value.trim() === "") {
    return invalid(slug, `"${key}" must be a non-empty string.`);
  }
  return value.trim();
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function readLinks(slug: string, links: ProjectLinks | undefined): ProjectLinks | undefined {
  if (!links) return undefined;

  const github = links.github?.trim();
  const demo = links.demo?.trim();
  if (github && !isHttpUrl(github)) {
    return invalid(slug, `"links.github" must be an http(s) URL.`);
  }
  if (demo && !isHttpUrl(demo)) {
    return invalid(slug, `"links.demo" must be an http(s) URL.`);
  }
  if (!github && !demo) return undefined;

  return {
    ...(github ? { github } : {}),
    ...(demo ? { demo } : {}),
  };
}

const IMAGE_RULE = `needs a "/"-rooted src, alt text, width and height.`;

function isValidImage(image: ProjectImage): boolean {
  return (
    image.src.startsWith("/") &&
    image.alt.trim() !== "" &&
    image.width > 0 &&
    image.height > 0
  );
}

function readProject(project: Project, seen: Set<string>): Project {
  const slug = project.slug.trim();
  if (!SLUG_PATTERN.test(slug)) {
    return invalid(slug || "(missing slug)", "slug must be lowercase kebab-case.");
  }
  if (seen.has(slug)) return invalid(slug, "duplicate slug.");
  seen.add(slug);

  if (!(projectStatuses as readonly string[]).includes(project.status)) {
    return invalid(slug, `"status" must be one of: ${projectStatuses.join(", ")}.`);
  }
  if (!(projectContexts as readonly string[]).includes(project.context)) {
    return invalid(slug, `"context" must be one of: ${projectContexts.join(", ")}.`);
  }
  if (project.band !== undefined && !(projectBands as readonly string[]).includes(project.band)) {
    return invalid(slug, `"band" must be one of: ${projectBands.join(", ")}.`);
  }
  if (!Number.isInteger(project.year) || project.year < 2000 || project.year > 2100) {
    return invalid(slug, `"year" must be a four-digit year.`);
  }
  if (project.cover !== undefined && !isValidImage(project.cover)) {
    return invalid(slug, `"cover" ${IMAGE_RULE}`);
  }
  if (typeof project.sample !== "boolean") {
    return invalid(slug, `"sample" must be true or false.`);
  }
  if (
    !Array.isArray(project.tags) ||
    project.tags.some((tag) => typeof tag !== "string" || tag.trim() === "")
  ) {
    return invalid(slug, `"tags" must be a list of non-empty strings.`);
  }
  if (
    !Array.isArray(project.stack) ||
    project.stack.length === 0 ||
    project.stack.some((item) => typeof item !== "string" || item.trim() === "")
  ) {
    return invalid(slug, `"stack" must be a non-empty list of non-empty strings.`);
  }
  if (
    project.outline !== undefined &&
    (!Array.isArray(project.outline) ||
      project.outline.some((item) => typeof item !== "string" || item.trim() === ""))
  ) {
    return invalid(slug, `"outline" must be a list of non-empty strings.`);
  }

  if (
    project.sections !== undefined &&
    (!Array.isArray(project.sections) ||
      project.sections.some(
        (section) => section.heading.trim() === "" || section.body.trim() === "",
      ))
  ) {
    return invalid(slug, `every entry in "sections" needs a heading and a body.`);
  }
  if (
    project.images !== undefined &&
    (!Array.isArray(project.images) || !project.images.every(isValidImage))
  ) {
    return invalid(slug, `every entry in "images" ${IMAGE_RULE}`);
  }
  if (project.sections?.some((section) => section.image && !isValidImage(section.image))) {
    return invalid(slug, `every image in "sections" ${IMAGE_RULE}`);
  }

  const links = readLinks(slug, project.links);

  return {
    slug,
    title: requireText(slug, project.title, "title"),
    summary: requireText(slug, project.summary, "summary"),
    description: requireText(slug, project.description, "description"),
    ...(project.metaDescription
      ? { metaDescription: requireMetaDescription(slug, project.metaDescription) }
      : {}),
    status: project.status,
    context: project.context,
    year: project.year,
    ...(project.role ? { role: requireText(slug, project.role, "role") } : {}),
    ...(project.outcome ? { outcome: requireText(slug, project.outcome, "outcome") } : {}),
    sample: project.sample,
    tags: project.tags.map((tag) => tag.trim()),
    stack: project.stack.map((item) => item.trim()),
    ...(project.sections ? { sections: project.sections } : {}),
    ...(project.images ? { images: project.images } : {}),
    ...(project.cover ? { cover: project.cover } : {}),
    ...(project.outline ? { outline: project.outline.map((item) => item.trim()) } : {}),
    ...(links ? { links } : {}),
    ...(project.seasonal ? { seasonal: requireText(slug, project.seasonal, "seasonal") } : {}),
    ...(project.band ? { band: project.band } : {}),
  };
}

/** Search engines cut descriptions at around 155 characters. */
function requireMetaDescription(slug: string, value: string): string {
  const text = requireText(slug, value, "metaDescription");
  if (text.length > 155) {
    return invalid(slug, `"metaDescription" must be at most 155 characters, not ${text.length}.`);
  }
  return text;
}

const allProjects: readonly Project[] = (() => {
  const seen = new Set<string>();
  return projectContent.map((project) => readProject(project, seen));
})();

/**
 * Projects visible in this build, in the order of the content file. Samples
 * are left out of production.
 */
const projects: readonly Project[] = allProjects.filter(
  (project) => showUnfinished || !project.sample,
);

export function getAllProjects(): Project[] {
  return [...projects];
}

/**
 * Every project's slug, samples included. Used for `generateStaticParams`, so
 * a hidden sample is prerendered as a 404 rather than resolved on request.
 */
export function getProjectSlugs(): string[] {
  return allProjects.map((project) => project.slug);
}

/**
 * Look a project up by slug. The slug is only matched against the in-memory
 * list, so request input never reaches a file path.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  if (!SLUG_PATTERN.test(slug)) return undefined;
  return projects.find((project) => project.slug === slug);
}

/**
 * Resolve project slugs for a note. Unknown slugs are dropped, so a note never
 * links to a project that does not exist. Order follows the slugs given.
 */
export function getProjectsBySlugs(slugs: readonly string[] = []): Project[] {
  return slugs.flatMap((slug) => {
    const project = getProjectBySlug(slug);
    return project ? [project] : [];
  });
}
