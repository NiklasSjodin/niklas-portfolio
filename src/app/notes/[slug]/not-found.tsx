import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { RelatedNotes } from "@/components/RelatedNotes";
import { Section } from "@/components/Section";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Note not found",
};

export default async function NoteNotFound() {
  const notes = (await getAllNotes()).slice(0, 3);

  return (
    <Section ariaLabelledBy="note-not-found-heading">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm text-text-muted">
          Error 404
        </p>
        <h1
          id="note-not-found-heading"
          className="font-display text-4xl tracking-tight text-text sm:text-5xl"
        >
          That note isn&rsquo;t in the notebook.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-text-muted">
          It may have been renamed, moved or never written. Browse everything
          in the notebook, or pick up one of the latest entries below.
        </p>
        <div className="mt-8">
          <Button href="/notes">Browse all notes</Button>
        </div>
      </div>

      <div className="max-w-2xl">
        <RelatedNotes notes={notes} heading="Latest notes" />
      </div>
    </Section>
  );
}
