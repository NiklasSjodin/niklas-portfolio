import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { NoteContent } from "@/components/NoteContent";
import { NoteHeader } from "@/components/NoteHeader";
import { RelatedNotes } from "@/components/RelatedNotes";
import { RelatedProjects } from "@/components/RelatedProjects";
import { Container } from "@/components/Container";
import { getNoteBySlug, getNoteSlugs, getRelatedNotes } from "@/lib/notes";
import { getProjectsBySlugs } from "@/lib/projects";

export async function generateStaticParams() {
  const slugs = await getNoteSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return { title: "Note not found" };
  }

  const url = `/notes/${note.slug}`;

  return {
    title: note.title,
    description: note.description,
    alternates: { canonical: url },
    // Starter drafts are placeholders; keep them out of search results.
    robots: note.status === "draft" ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      url,
      title: note.title,
      description: note.description,
      publishedTime: note.date,
      tags: note.tags,
      authors: ["Niklas Sjödin"],
    },
    twitter: {
      card: "summary_large_image",
      title: note.title,
      description: note.description,
    },
  };
}

export default function NotePage({ params }: PageProps<"/notes/[slug]">) {
  return (
    <Suspense fallback={<NoteArticleFallback />}>
      <NoteArticle params={params} />
    </Suspense>
  );
}

async function NoteArticle({
  params,
}: Pick<PageProps<"/notes/[slug]">, "params">) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const titleId = "note-title";
  const relatedNotes = await getRelatedNotes(note);
  // Unknown project slugs are dropped, so only real projects are linked.
  const relatedProjects = getProjectsBySlugs(note.relatedProjects);

  return (
    <>
      <article aria-labelledby={titleId}>
        <NoteHeader note={note} titleId={titleId} />

        <Container className="pt-12 sm:pt-16">
          <div className="max-w-[40rem]">
            {note.status === "draft" ? (
              <p className="mb-10 border-2 border-dashed border-ink p-5 text-base leading-relaxed">
                <strong className="font-bold">Starter draft.</strong> This note
                is an outline. Sections marked Needs input are waiting for real
                experience and have not been written yet.
              </p>
            ) : null}
            <NoteContent source={note.content} />
            <RelatedProjects projects={relatedProjects} />
          </div>
        </Container>
      </article>

      <Container className="pb-14 sm:pb-20">
        <div className="max-w-[40rem]">
          <RelatedNotes notes={relatedNotes} />
        </div>
      </Container>
    </>
  );
}

function NoteArticleFallback() {
  return (
    <div className="bg-ink" aria-busy="true">
      <p className="sr-only" role="status">
        Loading note
      </p>
      <Container className="py-16">
        <div className="h-16 w-2/3 bg-frost/10" />
        <div className="mt-8 h-5 w-full max-w-xl bg-frost/10" />
      </Container>
    </div>
  );
}
