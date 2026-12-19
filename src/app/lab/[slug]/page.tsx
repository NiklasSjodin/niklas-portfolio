import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { ProjectSampleBadge, ProjectStack } from "@/components/ProjectCard";
import { NextItem, nextAfter } from "@/components/NextItem";
import { ProjectFigure } from "@/components/ProjectFigure";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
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

/** The entry's <h1>, which also names the article. */
const titleId = "lab-title";

export default function LabEntryPage({ params }: PageProps<"/lab/[slug]">) {
  return (
    <Suspense fallback={<div className="h-96 bg-ink" aria-hidden />}>
      <LabArticle params={params} />
    </Suspense>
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
    <article aria-labelledby={titleId}>
      <Masthead
        id={titleId}
        size="lg"
        title={entry.title}
        before={
          <Link
            href="/lab"
            className="group inline-flex min-h-10 items-center gap-2 text-base font-medium text-frost/80 hover:text-frost"
          >
            <ArrowLeft
              aria-hidden
              size={18}
              strokeWidth={2.25}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            All experiments
          </Link>
        }
        intro={<p>{entry.summary}</p>}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t-2 border-frost/25 pt-6">
          <p className="text-lg font-semibold">{labStatusLabels[entry.status]}</p>
          {entry.draft ? <ProjectSampleBadge label="Draft" /> : null}
          <ProjectStack stack={entry.topics} className="text-lg" />
        </div>
      </Masthead>

      <Container className="py-14 sm:py-20">
        {entry.images && entry.images.length > 0 ? (
          <div className="space-y-12">
            {entry.images.map((image, position) => (
              <ProjectFigure key={image.src} image={image} priority={position === 0} />
            ))}
          </div>
        ) : null}

        {entry.sections?.map((section, position) => (
          <LabSectionBlock key={section.heading} section={section} position={position} />
        ))}

        {next ? (
          <NextItem label="Next experiment" title={next.title} href={`/lab/${next.slug}`} />
        ) : null}
      </Container>
    </article>
  );
}

function LabSectionBlock({ section, position }: { section: LabSection; position: number }) {
  const headingId = `lab-section-${position}`;

  return (
    <section
      aria-labelledby={headingId}
      className="mt-16 grid gap-4 first:mt-0 sm:mt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12"
    >
      <h2 id={headingId} className="text-3xl leading-[1.02] font-bold tracking-[-0.035em] text-balance sm:text-4xl">
        {section.heading}
      </h2>
      <div className="max-w-[40rem] [&>:first-child]:mt-0">
        {section.content.map((block, index) =>
          typeof block === "string" ? (
            <p key={index} className="mt-5 text-lg leading-[1.7]">
              {block}
            </p>
          ) : (
            <ul
              key={index}
              className="mt-5 list-[square] space-y-3 pl-6 text-lg leading-[1.7] marker:text-signal"
            >
              {block.items.map((item) => (
                <li key={`${item.label ?? ""}${item.text}`} className="pl-1">
                  {item.label ? <strong className="font-bold">{item.label}: </strong> : null}
                  {item.text}
                </li>
              ))}
            </ul>
          ),
        )}
      </div>
    </section>
  );
}
