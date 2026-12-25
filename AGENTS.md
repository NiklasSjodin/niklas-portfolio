<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Working on this repo

Niklas Sjödin's personal site (https://niklasjodin.se): a static portfolio
with projects, Lab experiments, notes, a Now page, About and Contact. No
database, CMS, auth or backend API. All content lives in the repo.

This file is for agents. `README.md` is the owner's guide to editing content and
has the full field reference; read it before changing a content file.

## Commands

Node 20+ and npm (the lockfile is npm, don't switch package manager).

- Install: `npm ci`
- Dev server: `npm run dev` → http://localhost:3000 (drafts and samples visible)
- **Verify before every commit:** `npm run lint && npx next typegen && npx tsc --noEmit && npm run build`
  - `npx next typegen` is required before `tsc` on a clean checkout: route types
    such as `PageProps` and `LayoutProps` are generated, not imported. Without it
    `tsc` fails with "Cannot find name 'PageProps'".
  - `npm run build` is the real test: it validates all content and prerenders
    every page, so a broken note, project or Lab entry fails here with an error
    that names the file or slug.
- Preview drafts in a production build: `SHOW_DRAFTS=true npm run build`
- GitHub Actions (`.github/workflows/ci.yml`) runs those same checks on every PR.
- There is no test suite. Don't add a test framework
  unless asked. Vercel builds every PR branch and posts a preview link on the
  PR; a failing Vercel check means `npm run build` fails, so reproduce it locally.
- To look at a change, run the dev server and screenshot with Playwright
  (preinstalled in cloud sessions). Check a phone width (~375px) as well as desktop.

## Stack

- Next.js 16 App Router with `cacheComponents: true` and `partialPrefetching`
  (see `next.config.ts`). Read `node_modules/next/dist/docs/` before using a
  Next API you're unsure of; the Cache Components rules differ from older Next.
- React 19, TypeScript strict, `@/*` → `src/*`.
- Tailwind CSS v4, configured in CSS (`src/app/globals.css`), not in a JS config.
- MDX for notes via `next-mdx-remote/rsc`; frontmatter parsed with `yaml`.
- Icons: `lucide-react`. Fonts via `next/font`: Familjen Grotesk (body and,
  heavier, `font-display` headings) and Geist Mono (code in notes, not
  preloaded). One family on purpose; don't add a second without asking.

## How it is built

```
src/app/         routes, root layout, share images, feed.xml, robots, sitemap
src/components/  UI. Server components by default; "use client" only where needed
src/content/     ALL site content: projects.ts, lab.ts, now.ts, skills.ts, notes/*.mdx
src/lib/         loaders + validation (projects, notes, lab), site settings, helpers
src/types/       the Project model
public/          images: public/projects/<slug>/, public/lab/<slug>/, niklas.jpg
```

**Content flows one way:** `src/content/*` → loader in `src/lib/*` (validates,
filters drafts) → pages and components. Pages never import from `src/content/`
directly; they call `getAllProjects()`, `getAllNotes()`, `getLabEntries()`,
`getProjectBySlug()` and friends.

- **Validation fails the build on purpose.** Loaders throw on a bad slug,
  duplicate slug, unknown category/status, missing image size, meta
  description over 155 characters, etc. When you add a field, add its check in
  the loader, matching the existing `invalid(slug, problem)` style.
- **Drafts:** `showUnfinished` in `src/lib/visibility.ts` is true in dev or with
  `SHOW_DRAFTS=true`. Notes with `status: "draft"`, projects with `sample: true`
  and Lab entries with `draft: true` appear only then. `generateStaticParams`
  uses *all* slugs (drafts included) so hidden ones prerender as 404.
- **Empty sections hide themselves:** Notes and Lab drop out of the menu and
  sitemap when they have no published entry (Notes also leaves the footer and
  the RSS `<link>`, and `/notes` returns 404). Right now **all
  four notes are drafts**, so Notes doesn't exist on the live site.
- **Static by design.** Every page is prerendered. File reads in loaders are
  synchronous (`readFileSync`) so Cache Components counts them as part of the
  static shell; don't convert them to `fs/promises`. Dynamic `[slug]` pages
  await `params` inside a `<Suspense>` child, following the existing pages.
- **Slugs** are lowercase kebab-case and are the URL. Request input is only
  matched against loaded slugs, never used to build a file path. Keep it that way.
- **Share images:** each route has an `opengraph-image.tsx` that calls
  `renderShareImage()` in `src/lib/share-image.tsx`. A new route needs one.
  It repeats the palette as hex (it can't read CSS) and uses the static
  Familjen Grotesk WOFF files in `src/assets/`; keep both in step with
  `globals.css`.
- **Site settings** live in `src/lib/site.ts`: URL, name, headline, contact,
  `siteAvailability` (badge, `undefined` hides it), `siteSeason`.
- **Seasonal theme:** `siteSeason = "christmas"` turns on snow, sleigh, lights,
  Advent candles and the greeting band. `ContactBand` renders the greeting only
  when given `greeting`: Home puts it before the saffron block (so the page still
  ends on saffron) and Contact after it; other pages have none. An inline script
  (`src/lib/season.ts`) also hides them by the visitor's date outside 27 Nov – 2 Jan via
  `html[data-season="off"]`. Seasonal elements carry the `.seasonal` class.
  From 26 Dec the same script sets `data-season="countdown"`, then `"newyear"`
  from 1 Jan: a countdown and fireworks replace the candles, sleigh and
  Christmas greeting, with a denser finale once it is `"newyear"`. Everything is prerendered and CSS shows one version, by
  `.season-christmas`, `.season-countdown`, `.season-new-year` or
  `.season-fireworks` (both New Year phases).

## Design rules

- Two strong colours and one accent: spruce ink (`background`, `surface`) and
  `linen` (`linen-ink` for text on it), with saffron `accent` kept to about a
  tenth of the page (buttons, links, the current story segment). `accent` is
  for text and fills on spruce. On linen, links and buttons use the linen ink and
  saffron only underlines (handled in `.band-linen`). `berry` is a Christmas red
  for the seasonal art only (Santa, the red bulbs, the In season dot), never
  for everyday UI. Seasonal art uses `linen` for its warm light.
- Colours only from the tokens in `globals.css`: `background`, `surface`,
  `linen`, `linen-ink`, `accent`, `berry`, `text`, `text-muted`,
  `border`, `ring`.
  Use them as Tailwind classes (`bg-surface`, `text-accent`). No raw hex in
  components (the share image is the exception: it can't read CSS).
- Bands (`band band-linen`, `-ink`, `-surface`, `-accent`) set `--band-bg`,
  `--band-ink`, `--band-accent`, `--band-muted` and `--band-line`. Inside
  `band-linen` the site tokens (`text`, `text-muted`, `border`, `surface`,
  `accent`) are remapped to their linen equivalents, so ordinary components
  work there; new band-specific styling still uses the `--band-*` variables.
  The story slides use linen, saffron and surface.
- Every page follows one rhythm: an ink title, linen for the facts or the list
  (`ProjectBand` rows alternate linen and ink), and one saffron block where a
  visit ends: `ContactBand` on Home, Projects, About, Lab, Now, Notes, the 404
  pages and Contact (where it is the page; `compact` on short pages such as
  Lab and Now, so saffron stays near a tenth), `NextItem` on project and Lab pages. Keep it to one per page.
- Dark theme only. Layout width comes from `Container` (`max-w-5xl`) and
  vertical rhythm from `Section`; reuse them instead of new wrappers.
- Headings use `font-display`. Outside the bands, keep the quiet look: no new
  colours, gradients, shadows or animation libraries without asking.
- Accessibility is a requirement, not polish: semantic landmarks,
  `aria-labelledby` on sections, alt text on every image, visible focus,
  standalone links at least 24px tall, and `prefers-reduced-motion` respected
  by any animation.
- Chips and pills are outlined, never filled, so no fourth tone creeps in.
- Images: `width`/`height` must be the file's real pixel size. Project rows
  (`ProjectBand`) show covers whole at their own proportions; Lab cards crop
  to 16:10 from the top.

## Rules no tool checks

- **Never invent facts about Niklas or his work.** No made-up projects,
  employers, metrics, users, links, dates or quotes. Leave `links.github` /
  `links.demo` out unless the URL exists. Unknown content becomes a draft or an
  `outline` / `<NeedsInput>` placeholder, and you say so.
- **Don't publish on his behalf:** don't flip `status`, `sample` or `draft` to
  published unless asked. Bump `nowUpdated` whenever `now.ts` changes.
- **Copy:** British English, plain and factual, first person where it's
  Niklas speaking. Dates in content are `YYYY-MM-DD`; shown as "6 November 2026".
  Some mock-ups and screenshots use invented demo data, and captions say so;
  keep that honest.
- **Security headers and CSP** in `next.config.ts` are deliberate. Don't add
  third-party scripts, fonts, analytics, embeds or remote images (CSP blocks
  them anyway); ask first if a change needs one.
- **No secrets** in the repo; `.env*` is git-ignored. The contact email in
  `site.ts` is intentionally public.
- **Dependencies:** don't add one for something a few lines of code can do. Ask
  before adding anything that ships to the browser.
- `README.md` documents content editing. If you change a content field or a
  content workflow, update the README in the same change.

## Git and PRs

- Commit subjects describe the visible result in plain English, sentence case,
  no prefix: "Hang the string of lights on every page". The body says what a
  visitor would notice and why, not a file list.
- PRs are merged into `master` with a merge commit; titles follow the same style.

## Working with Niklas

- He is a backend engineer (C#/.NET, integrations), so explain frontend and
  Next-specific choices briefly; skip explaining backend basics.
- He may write in Swedish or English. Reply in the language he used; code,
  copy and commits stay in English.
- He refers to the site by what he sees. Common names and where they live:
  - **hero / intro** — top of the homepage, `src/app/page.tsx` (`#hero-heading`);
    headline and tagline from `site.ts`
  - **year story / story card** (was the intro strip) — the card beside the
    hero headline: the portrait as cover, then Wrapped-style slides computed
    from content in `src/lib/year-in-review.tsx`, played by `YearStory`; in
    season the Advent candles (New Year countdown from 26 Dec) sit under the hero buttons
  - **Selected work** — the project bands on the homepage (`#work`), every
    project from `projects.ts` in file order, alternating linen and ink, the
    screenshot alternating sides
  - **facts box** — status, context, year, stack, role, outcome at the top of
    a project page
  - **chips** — the `stack` items on cards and project pages
  - **In season badge** — a project's `seasonal` line, shown only in season
  - **Starter draft / Sample label** — what drafts and samples show in dev
  - **snow toggle, sleigh, lights, candles, greeting, countdown, fireworks** — the Christmas theme
- When a request is ambiguous about *which* page or element, say which one you
  picked in one line and continue, rather than stopping to ask.
- Report what you verified (lint, types, build, screenshot) and what you
  didn't. Show visual changes with a screenshot when you can.
