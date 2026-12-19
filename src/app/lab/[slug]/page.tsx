import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { ProjectSampleBadge, ProjectStack } from "@/components/ProjectCard";
import { NextItem, nextAfter } from "@/components/NextItem";
import { ProjectFigure } from "@/components/ProjectFigure";
import { Section } from "@/components/Section";
import { siteName, siteUrl } from "@/lib/site";
import {
  getLabEntries,
  getLabEntryBySlug,
  getLabPageSlugs,
  hasLabPage,
  labStatusLabels,
  type LabSection,
} from "@/lib/lab";

export function generateStaticParams() {
  return getLabPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/lab/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLabEntryBySlug(slug);

  if (!entry) {
    return { title: "Experiment not found" };
  }

  const description = entry.metaDescription ?? entry.summary;
  const url = `/lab/${entry.slug}`;
  const image = {
    url: `${siteUrl}${url}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: `${entry.title} — an experiment by ${siteName}`,
  };

  return {
    title: entry.title,
    description,
    alternates: { canonical: url },
    robots: entry.draft ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      url,
      title: entry.title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description,
      images: { url: image.url, alt: image.alt },
    },
  };
}

/** The entry's <h1>, which also names the page section. */
const titleId = "lab-title";

export default function LabEntryPage({ params }: PageProps<"/lab/[slug]">) {
  return (
    <Section ariaLabelledBy={titleId}>
      <div className="max-w-3xl">
        <Link
          href="/lab"
          className="inline-flex min-h-6 items-center gap-2 rounded-md text-sm text-text-muted transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <ArrowLeft aria-hidden size={16} />
          All experiments
        </Link>
        <Suspense fallback={<div className="mt-12 h-64" aria-hidden />}>
          <LabArticle params={params} />
        </Suspense>
      </div>
    </Section>
  );
}

async function LabArticle({ params }: Pick<PageProps<"/lab/[slug]">, "params">) {
  const { slug } = await params;
  const entry = getLabEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const next = nextAfter(getLabEntries().filter(hasLabPage), entry.slug);

  return (
    <>
      <article aria-labelledby={titleId}>
        <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
            Lab · {labStatusLabels[entry.status]}
          </p>
          {entry.draft ? <ProjectSampleBadge label="Draft" /> : null}
        </div>

        <h1
          id={titleId}
          className="mt-4 font-display text-4xl tracking-tight text-text text-balance sm:text-5xl md:text-6xl"
        >
          {entry.title}
        </h1>

        <ProjectStack stack={entry.topics} className="mt-5" />

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
          {entry.summary}
        </p>

        {entry.images && entry.images.length > 0 ? (
          <div className="mt-10 space-y-10">
            {entry.images.map((image, position) => (
              <ProjectFigure key={image.src} image={image} priority={position === 0} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border-t border-border" />
        )}

        {entry.sections?.map((section, position) => (
          <LabSectionBlock key={section.heading} section={section} position={position} />
        ))}
      </article>
      {next ? (
        <NextItem label="Next experiment" title={next.title} href={`/lab/${next.slug}`} />
      ) : null}
    </>
  );
}

function LabSectionBlock({ section, position }: { section: LabSection; position: number }) {
  const headingId = `lab-section-${position}`;

  return (
    <section aria-labelledby={headingId} className="mt-12 max-w-2xl">
      <h2 id={headingId} className="font-display text-3xl tracking-tight text-text">
        {section.heading}
      </h2>
      {section.content.map((block, index) =>
        typeof block === "string" ? (
          <p key={index} className="mt-5 text-lg leading-relaxed text-text-muted">
            {block}
          </p>
        ) : (
          <ul
            key={index}
            className="mt-5 list-disc space-y-3 pl-6 text-lg leading-relaxed text-text-muted marker:text-accent"
          >
            {block.items.map((item) => (
              <li key={`${item.label ?? ""}${item.text}`} className="pl-1">
                {item.label ? (
                  <strong className="font-medium text-text">{item.label}: </strong>
                ) : null}
                {item.text}
              </li>
            ))}
          </ul>
        ),
      )}
    </section>
  );
}
