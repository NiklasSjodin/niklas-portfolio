import Link from "next/link";
import type { Note } from "@/lib/notes";
import {
  NoteCategoryLabel,
  NoteDraftBadge,
  NoteMetadata,
  NoteTags,
} from "@/components/NoteMetadata";

type NoteCardProps = {
  note: Note;
};

/**
 * A single entry in the notebook index. Deliberately a ruled row rather than a
 * boxed card; the whole row is clickable through the title link.
 */
export function NoteCard({ note }: NoteCardProps) {
  return (
    <article className="group relative grid gap-4 py-10 sm:grid-cols-[12rem_1fr] sm:gap-10">
      <NoteMetadata note={note} layout="stacked" className="sm:pt-2" />

      <div className="max-w-[44rem]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <NoteCategoryLabel category={note.category} />
          {note.status === "draft" ? <NoteDraftBadge /> : null}
        </div>

        <h2 className="mt-3 text-3xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-5xl">
          <Link
            href={`/notes/${note.slug}`}
            className="outline-none decoration-signal decoration-[0.12em] underline-offset-[0.12em] group-hover:underline after:absolute after:inset-0 focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
          >
            {note.title}
          </Link>
        </h2>

        <p className="mt-4 text-lg leading-relaxed">
          {note.description}
        </p>

        <div className="mt-5">
          <NoteTags tags={note.tags} />
        </div>
      </div>
    </article>
  );
}
