import { getLabEntryBySlug, getLabPageSlugs } from "@/lib/lab";
import { renderShareImage, shareImageSize } from "@/lib/share-image";
import { siteName } from "@/lib/site";

export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getLabPageSlugs().map((slug) => ({ slug }));
}

export default async function LabImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getLabEntryBySlug(slug);

  return renderShareImage({
    eyebrow: `Lab experiment by ${siteName}`,
    title: entry?.title ?? "Experiment",
    subtitle: entry ? (entry.metaDescription ?? entry.summary) : undefined,
  });
}
