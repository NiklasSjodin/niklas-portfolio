import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactBand } from "@/components/ContactBand";
import { NoteCard } from "@/components/NoteCard";
import { Section } from "@/components/Section";
import { getAllNotes } from "@/lib/notes";

export async function generateMetadata(): Promise<Metadata> {
  const notes = await getAllNotes();

  if (notes.length === 0) {
    return { title: "Page not found" };
  }

  return {
    title: "Notes",
    description:
      "A personal technical notebook: engineering, AI-assisted development, smart home automation and the occasional reflection.",
    alternates: { canonical: "/notes" },
  };
}

export default function NotesPage() {
  // Inside Suspense, so the server's 404 still has the site's menu and a title.
  return (
    <Suspense>
      <Notebook />
    </Suspense>
  );
}

async function Notebook() {
  const notes = await getAllNotes();

  // The page doesn't exist until there is a note to show, like its menu link.
  if (notes.length === 0) {
    notFound();
  }

  const hasDrafts = notes.some((note) => note.status === "draft");

  return (
    <>
      <Section ariaLabelledBy="notes-heading">
        <header className="max-w-2xl">
          <h1
            id="notes-heading"
            className="font-display text-4xl tracking-tight text-text sm:text-5xl"
          >
            Notes
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            A personal technical notebook. Engineering, tooling, automation and
            the occasional reflection, written to think things through rather
            than to publish on a schedule.
          </p>
          {hasDrafts ? (
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              Entries marked{" "}
              <span className="text-accent">Starter draft</span> are outlines.
              The writing is still to come.
            </p>
          ) : null}
        </header>

        <ol
          aria-label="All notes"
          className="mt-12 divide-y divide-border border-y border-border sm:mt-16"
        >
          {notes.map((note) => (
            <li key={note.slug}>
              <NoteCard note={note} />
            </li>
          ))}
        </ol>
      </Section>

      <ContactBand title="Thoughts on something you read?">
        <p>Agree, disagree or spotted a mistake? I’d like to hear it.</p>
      </ContactBand>
    </>
  );
}
