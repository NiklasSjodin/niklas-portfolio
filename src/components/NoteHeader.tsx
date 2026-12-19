import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Masthead } from "@/components/Masthead";
import type { Note } from "@/lib/notes";
import {
  NoteCategoryLabel,
  NoteDraftBadge,
  NoteMetadata,
  NoteTags,
} from "@/components/NoteMetadata";

type NoteHeaderProps = {
  note: Note;
  titleId: string;
};

/** The note's masthead: back link, category, title, description and meta. */
export function NoteHeader({ note, titleId }: NoteHeaderProps) {
  return (
    <header>
      <Masthead
        id={titleId}
        size="lg"
        title={note.title}
        before={
          <Link
            href="/notes"
            className="group inline-flex min-h-10 items-center gap-2 text-base font-medium text-frost/80 hover:text-frost"
          >
            <ArrowLeft
              aria-hidden
              size={18}
              strokeWidth={2.25}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            All notes
          </Link>
        }
        intro={<p>{note.description}</p>}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t-2 border-frost/25 pt-6">
          <NoteCategoryLabel category={note.category} />
          {note.status === "draft" ? <NoteDraftBadge /> : null}
          <NoteMetadata note={note} />
          <NoteTags tags={note.tags} />
        </div>
      </Masthead>
    </header>
  );
}
