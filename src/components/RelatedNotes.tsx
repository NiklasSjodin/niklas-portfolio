import Link from "next/link";
import type { Note } from "@/lib/notes";
import { NoteCategoryLabel } from "@/components/NoteMetadata";

type RelatedNotesProps = {
  notes: Note[];
  heading?: string;
};

export function RelatedNotes({ notes, heading = "More from the notebook" }: RelatedNotesProps) {
  if (notes.length === 0) return null;

  return (
    <section aria-labelledby="related-notes-heading" className="mt-20">
      <h2
        id="related-notes-heading"
        className="text-sm text-text-muted"
      >
        {heading}
      </h2>

      <ul className="mt-4 border-t border-border">
        {notes.map((note) => (
          <li key={note.slug} className="border-b border-border">
            <Link
              href={`/notes/${note.slug}`}
              className="group flex items-center justify-between gap-6 py-5 transition-colors duration-300 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span className="flex flex-col gap-1.5">
                <NoteCategoryLabel category={note.category} />
                <span className="font-display text-2xl text-text transition-colors duration-300 group-hover:text-accent">
                  {note.title}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
