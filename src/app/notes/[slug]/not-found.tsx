import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
import { PageList } from "@/components/PageList";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Note not found",
};

export default async function NoteNotFound() {
  const notes = (await getAllNotes()).slice(0, 3);

  return (
    <section aria-labelledby="note-not-found-heading">
      <Masthead
        id="note-not-found-heading"
        size="lg"
        title={<>That note isn&rsquo;t in the notebook.</>}
        intro={
          <p>
            Error 404. It may have been renamed, moved or never written. Browse
            everything in the notebook, or pick up one of the latest entries
            below.
          </p>
        }
      >
        <div className="mt-8">
          <Button href="/notes" variant="signal">
            Browse all notes
          </Button>
        </div>
      </Masthead>
      <Container className="max-w-3xl py-14 sm:py-20">
        <PageList
          id="latest-notes-heading"
          heading="Latest notes"
          items={notes.map((note) => ({
            href: `/notes/${note.slug}`,
            title: note.title,
            detail: note.category,
          }))}
        />
      </Container>
    </section>
  );
}
