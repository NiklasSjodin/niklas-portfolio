import { formatNoteDate, type Note } from "@/lib/note-model";

type NoteMetadataProps = {
  note: Pick<Note, "date" | "readingTimeMinutes">;
  /** `stacked` puts date and reading time on separate lines (listing rows). */
  layout?: "inline" | "stacked";
  className?: string;
};

export function NoteMetadata({
  note,
  layout = "inline",
  className = "",
}: NoteMetadataProps) {
  const base = "text-base font-medium opacity-75";

  if (layout === "stacked") {
    return (
      <p className={`${base} flex flex-col gap-1 ${className}`.trim()}>
        <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
        <span>{note.readingTimeMinutes} min read</span>
      </p>
    );
  }

  return (
    <p
      className={`${base} flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`.trim()}
    >
      <time dateTime={note.date}>{formatNoteDate(note.date)},</time>
      <span>{note.readingTimeMinutes} min read</span>
    </p>
  );
}

export function NoteCategoryLabel({ category }: Pick<Note, "category">) {
  return (
    <span className="text-base font-semibold">{category}</span>
  );
}

export function NoteDraftBadge() {
  return (
    <span className="inline-flex items-center border-2 border-dashed border-current px-2 py-0.5 text-sm font-bold">
      Starter draft
    </span>
  );
}

export function NoteTags({ tags }: Pick<Note, "tags">) {
  if (tags.length === 0) return null;

  return (
    <ul
      aria-label="Tags"
      className="flex flex-wrap gap-x-4 gap-y-1 text-base opacity-75"
    >
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
