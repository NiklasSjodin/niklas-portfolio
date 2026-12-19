import Link from "next/link";
import type { Note } from "@/lib/notes";
import { NoteCategoryLabel } from "@/components/NoteMetadata";

type RelatedNotesProps = {
  notes: Note[];
};

export function RelatedNotes({ notes }: RelatedNotesProps) {
  if (notes.length === 0) return null;

  return (
    <section aria-labelledby="related-notes-heading" className="mt-20">
      <h2
        id="related-notes-heading"
        className="text-3xl font-bold tracking-[-0.035em]"
      >
        More from the notebook
      </h2>

      <ul className="mt-6 border-t-2 border-ink">
        {notes.map((note) => (
          <li key={note.slug} className="border-b-2 border-ink">
            <Link
              href={`/notes/${note.slug}`}
              className="group flex items-center justify-between gap-6 py-5 transition-colors duration-150 hover:bg-signal sm:px-4"
            >
              <span className="flex flex-col gap-1.5">
                <NoteCategoryLabel category={note.category} />
                <span className="text-2xl font-bold tracking-[-0.03em]">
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
