# Niklas — Portfolio

Personal website of Niklas Sjödin, built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Stack

- Next.js (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- ESLint
- Lucide icons
- npm

## Getting started

Requirements: npm and Node.js 22, the version CI uses (20.19+ or 22.13+
required).

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the local development server   |
| `npm run build` | Create a production build            |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |
| `npm run screenshots` | Save screenshots of the running site in `screenshots/` |

`npm run screenshots` needs the site running in another terminal, and
Playwright, which is not a dependency of the site. To install it without
changing `package.json`, run
`npm install --no-save playwright && npx playwright install chromium`. It takes
every page at phone and desktop width, in each phase of the Christmas theme.
To take fewer, name the pages or the phase (`candles`, `countdown`, `newyear`
or `off`): `npm run screenshots -- --season=off / /about`.

## Project structure

- `src/app` — routes and root layout
- `src/components` — reusable UI (`Container`, `Button`, `Section`, navigation, note and project components)
- `src/content/notes` — Notes, one `.mdx` file per note
- `src/content/projects.ts` — project entries
- `src/content/lab.ts` — Lab entries, the smaller experiments on `/lab`
- `src/content/now.ts` — the Now list (`/now`, and the milestone in the year story)
- `src/content/skills.ts` — the skill groups near the end of the homepage
- `src/types/project.ts` — the `Project` model
- `src/lib` — shared constants (navigation, site), the notes/projects loaders, and the share-image renderer
- `src/app/opengraph-image.tsx`, `src/app/*/[slug]/opengraph-image.tsx` — link preview images
- `src/app/feed.xml`, `robots.ts`, `sitemap.ts` — RSS feed of published notes, robots and sitemap

## Drafts and samples

Starter-draft notes and sample projects show up while running `npm run dev`
and are left out of production builds, so the live site only shows finished
work. Their URLs return 404 in production. To preview a production build with
them, run `SHOW_DRAFTS=true npm run build`, then `npm run start`. The Notes and Lab links disappear from
the menu until each has at least one published entry, and `/notes` returns 404
until then too.

No database, CMS, authentication, or backend API is included.

## Writing notes

Notes are MDX files in `src/content/notes/`. The file name is the URL slug
(lowercase kebab-case), so `my-note.mdx` is served at `/notes/my-note`. Each
file starts with YAML frontmatter:

```mdx
---
title: "Note title"
description: "One or two sentences, used on the listing page and in search/social previews."
date: "2026-11-06"          # YYYY-MM-DD
category: "Engineering"     # see below
tags: ["dotnet", "testing"]
status: "published"         # or "draft" (shows a "Starter draft" label and is not indexed)
relatedProjects: ["some-project"]   # optional, see below
---
```

Allowed categories: `Engineering`, `AI & Productivity`, `Smart Home &
Automation`, `Personal Thoughts`, `Technical implementation`. Invalid
frontmatter fails the build with a message naming the file.

Reading time is calculated automatically. In the body, use normal Markdown plus
fenced code blocks (add a language, e.g. ` ```csharp `). In starter drafts,
wrap sections that still need real content in `<NeedsInput title="...">`.

`relatedProjects` takes slugs from `src/content/projects.ts`. Slugs that are
not in that list are ignored, so a note never links to a project that does
not exist.

## Editing projects

Projects live in `src/content/projects.ts`, in display order. The `slug` is
the URL (`developer-assistant` is `/projects/developer-assistant`). Every
project has a `context` (`"work"` or `"personal"`, shown as a badge on cards)
and a `year`; both appear in the facts box at the top of the project page,
with the status and the `stack`. `stack` lists the main technologies by
display name (`["Next.js", "PostgreSQL"]`) and is shown as chips on the
homepage, the projects index and the project page; `tags` are topic slugs used
to relate notes and projects. Set `sample` to `false` once an entry describes real
work. Add `links.github` or
`links.demo` only when that URL exists; leave them out otherwise. Invalid
entries fail the build and name the slug.

`summary` is the short line on cards; `description` is the longer text on the
project page. All fields and their types are in `src/types/project.ts`.

A project page can have a write-up and screenshots:

- `sections`: `{ heading, body, image? }` blocks; separate paragraphs in `body`
  with a blank line. An optional `image` is shown under that section's text.
- `images`: `{ src, alt, width, height, caption? }` screenshots shown at the top
  of the page. The first one is also the cover on project cards, unless
  `cover` is set. Put the files in `public/projects/<slug>/` and use
  `src: "/projects/<slug>/file.jpg"`; `width` and `height` are the file's pixel
  size.
- `role` and `outcome`: optional lines for the facts box on the project page,
  for what I did and what came of it. Keep them factual.
- `cover`: an optional image for the project card, for when the top of the
  first screenshot is not the most telling part. The project rows show the
  whole image, uncropped, so any shape works; about 16:10 keeps the rows even.

Other optional fields:

- `metaDescription`: a description for search and link previews, at most 155
  characters. Without it, `description` is used.
- `seasonal`: a line on why the project fits Christmas, shown with an "In
  season" badge while the Christmas theme is on.
- `outline`: prompts for what still has to be written, shown as a "still to
  write" list. Remove it once the write-up is real.

Screenshots on project pages open at full size when clicked.

The homepage shows every project under "Selected work", in the same order as
the file, as a large image beside its summary and stack chips. The image
alternates sides from one project to the next. On the homepage and on
`/projects`, the whole row, image included, links to the project.

## Lab

`src/content/lab.ts` holds smaller experiments that don't need a full case
study: `{ slug, title, topics, summary, metaDescription?, status, images?, sections?, draft }`.
`metaDescription` works as it does for projects, with `summary` as the fallback. `status`
is `"experiment"`, `"in-progress"` or `"in-use"`. They are shown as cards on
`/lab`, which sits after Projects in the menu. An entry with `sections` gets
its own page at `/lab/<slug>` and its card links there. Each section is a
`heading` plus `content`: strings are paragraphs, and `{ items: [{ label?, text }] }`
is a bullet list (`label` is shown in bold before the text).
`images` take the same shape as project screenshots; put the files in
`public/lab/<slug>/`. The first image is also the cover on the Lab card. The
two Home Assistant images are mock-ups with invented names, not screenshots.

Entries with `draft: true` follow the same rule as other drafts: visible while
developing or with `SHOW_DRAFTS=true`, left out of production. Like Notes, the
Lab link disappears from the menu and the sitemap until at least one entry is
published.

## Now page

Edit `src/content/now.ts` and bump `nowUpdated` when the list changes. `/now`
shows the whole list. Each item has a `label` and a `summary`, and optionally
`detail`, `href` (an internal link) and `progress`
(`{ done, total, current }`, shown as a bar in the year story).

## The year story on the homepage

The story card beside the hero headline ("2026 so far", or "2026 in review"
once that year is over) is a short story in the
style of the Wrapped tools: the portrait is its cover, then one sentence per
slide. Its sentences are worked out from the content, so there is
nothing to edit by hand (`src/lib/year-in-review.tsx`):

- how many projects have this year's `year`, and how many are `completed`
- which of them have `context: "work"`
- the first Now item with `progress`: its label, milestone and a milestone bar
- how many Lab entries there are, and how many are `"in-use"`

"This year" is the year of `nowUpdated`. A sentence with nothing to say (no
work projects, say) is left out.

## Availability

`siteAvailability` in `src/lib/site.ts` is the small badge under the homepage
hero buttons and on the About and Contact pages, e.g. "Not looking, happy to
chat". Set it to `undefined` to hide it.

## Contact email

Set `siteContact.email` in `src/lib/site.ts` to show an email row on the
Contact page.
