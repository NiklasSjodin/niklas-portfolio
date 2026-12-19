import type { Metadata } from "next";
import { NoteIndex } from "@/components/NoteIndex";
import { Container } from "@/components/Container";
import { Masthead } from "@/components/Masthead";
import { getAllNotes } from "@/lib/notes";

export async function generateMetadata(): Promise<Metadata> {
  const notes = await getAllNotes();

  return {
    title: "Notes",
    description:
      "A personal technical notebook: engineering, AI-assisted development, smart home automation and the occasional reflection.",
    alternates: { canonical: "/notes" },
    // An empty notebook is a thin page; keep it out of search until a note is published.
    robots: notes.length === 0 ? { index: false, follow: true } : undefined,
  };
}

export default async function NotesPage() {
  const notes = await getAllNotes();
  const hasDrafts = notes.some((note) => note.status === "draft");

  return (
    <section aria-labelledby="notes-heading">
      <Masthead
        id="notes-heading"
        title="Notes"
        intro={
          <>
            <p>
              A personal technical notebook. Engineering, tooling, automation
              and the occasional reflection, written to think things through
              rather than to publish on a schedule.
            </p>
            {hasDrafts ? (
              <p className="mt-4 text-base">
                Entries marked Starter draft are outlines. The writing is still
                to come.
              </p>
            ) : null}
          </>
        }
      />
      <Container className="pb-14 sm:pb-20">
        {notes.length > 0 ? (
          <NoteIndex notes={notes} />
        ) : (
          <p className="pt-14 text-lg">Nothing in the notebook yet. Check back soon.</p>
        )}
      </Container>
    </section>
  );
}
