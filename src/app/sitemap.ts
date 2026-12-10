import type { MetadataRoute } from "next";
import { getLabEntries, hasLabPage } from "@/lib/lab";
import { getNavItems } from "@/lib/navigation";
import { getAllNotes } from "@/lib/notes";
import { getAllProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allNotes = await getAllNotes();
  const pages = getNavItems({
    hasNotes: allNotes.length > 0,
    hasLab: getLabEntries().length > 0,
  }).map((item) => ({
    url: item.href === "/" ? siteUrl : `${siteUrl}${item.href}`,
  }));

  // Starter drafts are marked noindex, so they stay out of the sitemap too.
  const notes = allNotes
    .filter((note) => note.status === "published")
    .map((note) => ({
      url: `${siteUrl}/notes/${note.slug}`,
      lastModified: new Date(`${note.date}T00:00:00Z`),
    }));

  // Sample outlines are marked noindex, so they stay out of the sitemap too.
  const projectPages = getAllProjects()
    .filter((project) => !project.sample)
    .map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
    }));

  // Drafts are left out of production builds and marked noindex otherwise.
  const labPages = getLabEntries()
    .filter((entry) => !entry.draft && hasLabPage(entry))
    .map((entry) => ({ url: `${siteUrl}/lab/${entry.slug}` }));

  return [...pages, ...notes, ...projectPages, ...labPages];
}
