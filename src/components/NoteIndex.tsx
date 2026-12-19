"use client";

import { useState } from "react";
import { NoteCard } from "@/components/NoteCard";
import { noteCategories, type Note, type NoteCategory } from "@/lib/note-model";

type NoteIndexProps = {
  notes: Note[];
};

type Filter = NoteCategory | "all";

/** The category menu only earns its place once there are enough notes to sort. */
const MIN_NOTES_FOR_FILTER = 8;

function menuItemClass(active: boolean) {
  return [
    "inline-flex min-h-10 items-center px-3 text-base font-semibold transition-colors duration-150",
    active ? "bg-ink text-frost" : "hover:bg-ink/10",
  ].join(" ");
}

/**
 * Category quick-menu and the filtered notebook list. Filtering happens in the
 * browser so the listing stays a static page.
 */
export function NoteIndex({ notes }: NoteIndexProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? notes : notes.filter((note) => note.category === filter);

  const summary =
    visible.length === 0
      ? `No notes in ${filter}.`
      : filter === "all"
        ? `Showing all ${notes.length} notes.`
        : `Showing ${visible.length} ${visible.length === 1 ? "note" : "notes"} in ${filter}.`;

  const showFilter = notes.length >= MIN_NOTES_FOR_FILTER;

  return (
    <>
      {showFilter ? (
        <nav aria-label="Categories" className="mt-12 sm:mt-16">
          <ul className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-2">
              <button
                type="button"
                aria-pressed={filter === "all"}
                onClick={() => setFilter("all")}
                className={menuItemClass(filter === "all")}
              >
                All
              </button>
              <span aria-hidden className="mx-2 h-6 w-0.5 bg-ink/25" />
            </li>
            {noteCategories.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                  className={menuItemClass(filter === category)}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {summary}
      </p>

      {visible.length > 0 ? (
        <ol
          aria-label={filter === "all" ? "All notes" : `Notes in ${filter}`}
          className={`divide-y-2 divide-ink border-b-2 border-ink ${showFilter ? "mt-8 sm:mt-10" : ""}`}
        >
          {visible.map((note) => (
            <li key={note.slug}>
              <NoteCard note={note} />
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-10 border-t-2 border-ink pt-10 text-lg">
          {filter === "all"
            ? "Nothing in the notebook yet. Check back soon."
            : `Nothing filed under ${filter} yet.`}
        </p>
      )}
    </>
  );
}
