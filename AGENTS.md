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
- There is no test suite and no GitHub Actions CI. Don't add a test framework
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
- Icons: `lucide-react`. Font via `next/font`: Familjen Grotesk for
  everything; `src/assets/FamiljenGrotesk-Bold.ttf` is the static copy the
  share images use.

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
  the RSS `<link>`). Right now **all
  four notes are drafts**, so Notes doesn't exist on the live site.
- **Static by design.** Every page is prerendered. File reads in loaders are
  synchronous (`readFileSync`) so Cache Components counts them as part of the
  static shell; don't convert them to `fs/promises`. Dynamic `[slug]` pages
  await `params` inside a `<Suspense>` child, following the existing pages.
- **Slugs** are lowercase kebab-case and are the URL. Request input is only
  matched against loaded slugs, never used to build a file path. Keep it that way.
- **Share images:** each route has an `opengraph-image.tsx` that calls
  `renderShareImage()` in `src/lib/share-image.tsx`. A new route needs one.
- **Site settings** live in `src/lib/site.ts`: URL, name, headline, contact,
  `siteAvailability` (badge, `undefined` hides it), `siteSeason`.
- **Seasonal theme:** `siteSeason = "christmas"` turns on snow over the
  homepage masthead, the Advent candles and the greeting in the footer. An inline script (`src/lib/season.ts`)
  also hides them by the visitor's date outside 27 Nov – 13 Jan via
  `html[data-season="off"]`. Seasonal elements carry the `.seasonal` class.

## Design rules

- **Two main colours and one loud one, nothing else.** Tokens in
  `globals.css`: `ink` (deep blue) and `frost` (cool white) are the main pair
  and swap roles between dark and light bands; `signal` (orange) is the loud
  one and does the work: the signal line, the current item, the one call to
  act. Use opacities of these (`text-frost/80`, `bg-ink/15`) for quieter
  tones. No raw hex in components (the share image is the exception: it can't
  read CSS). Never set small text in `signal` on `frost`: it fails contrast.
  Ink text on signal is fine.
- Every page opens with `Masthead` (an ink band with a big title and the
  signal line along its foot); content sits on frost below it. Dark bands
  carry the `on-ink` class so the focus ring turns signal there.
- Width comes from `Container` (`max-w-6xl`) and vertical rhythm from
  `Section`; reuse them instead of new wrappers.
- One typeface, Familjen Grotesk, set big, bold and tight for headings. Square
  corners, no shadows, no gradients. The only ambient motion is the signal
  line drawing in once per page (plus the seasonal snow); ask before adding
  more, or any animation library.
- Accessibility is a requirement, not polish: semantic landmarks,
  `aria-labelledby` on sections, alt text on every image, visible focus,
  standalone links at least 24px tall, and `prefers-reduced-motion` respected
  by any animation.
- Images: `width`/`height` must be the file's real pixel size. Cards crop
  covers to 16:10 from the top.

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
- PRs are squash-merged into `master`; titles follow the same style.

## Working with Niklas

- He is a backend engineer (C#/.NET, integrations), so explain frontend and
  Next-specific choices briefly; skip explaining backend basics.
- He may write in Swedish or English. Reply in the language he used; code,
  copy and commits stay in English.
- He refers to the site by what he sees. Common names and where they live:
  - **hero / masthead** — the ink band at the top of the homepage,
    `src/app/page.tsx` (`#hero-heading`): big name, duotone portrait, intro;
    on other pages the ink title band is `Masthead`
  - **signal line** — the orange line under every masthead; on the homepage
    it also runs down the left of Selected work as the rail
  - **Right now strip** — the line under the masthead: first Now item (with
    milestone bar if it has `progress`) and, in season, the Advent candles
  - **Selected work** — the project rows on the homepage (`#work`), every
    project from `projects.ts` in file order, each hanging off the rail
  - **orange contact block** — "Have something in mind?" at the end of the
    homepage
  - **facts box** — status, context, year, stack, role, outcome in the
    masthead of a project page
  - **stack** — the plain list of technologies on project rows and pages
  - **In season badge** — a project's `seasonal` line, shown only in season
  - **Starter draft / Sample label** — what drafts and samples show in dev
  - **snow toggle, candles, greeting** — the Christmas theme (the greeting is
    the footer line)
- When a request is ambiguous about *which* page or element, say which one you
  picked in one line and continue, rather than stopping to ask.
- Report what you verified (lint, types, build, screenshot) and what you
  didn't. Show visual changes with a screenshot when you can.
