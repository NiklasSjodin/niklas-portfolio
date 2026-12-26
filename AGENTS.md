<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Working on this repo

Niklas Sjödin's personal site, https://niklasjodin.se. All content lives in the
repo. `README.md` explains every content field; read it before changing
anything in `src/content/`.

## Commands

Use Node 22, as CI does (ESLint needs 20.19+ or 22.13+), and npm.

- Install: `npm ci`. Not `npm install`, which rewrites the lockfile.
- Dev server, drafts and samples visible: `npm run dev` → http://localhost:3000
- **Before every commit**, the same checks as CI:
  `npm run lint && npx next typegen && npx tsc --noEmit && npm run build`
  (without `typegen`, a clean checkout fails with "Cannot find name 'PageProps'")
- Production build with drafts: `SHOW_DRAFTS=true npm run build`, then `npm run start`

- Screenshots of the running site: `npm run screenshots -- --season=off / /about`
  saves phone and desktop images in `screenshots/`. Without a season it takes all
  four phases of the Christmas theme, without pages the whole sitemap.

There are no tests; don't add a test framework unless asked. Look at visual
changes at phone width as well as desktop.

## Gotchas

- **Fonts are Latin only**, in `src/assets/`. Letters outside it, such as Polish
  ones, fall back to a system font. Don't switch to `next/font/google`: it makes
  every build depend on Google.
- **Cache Components:** `new Date()` in a server component fails the build; read
  the date in the browser, as `CurrentYear` does. Keep the loaders' file reads
  synchronous. In `[slug]` pages, await `params` inside `<Suspense>`.
- **The Christmas theme follows the browser's date**, 27 November to 2 January.
  `npm run screenshots` sets the date for you. In your own Playwright script, call
  `page.clock.setFixedTime()` before `goto`.
- **Bad content fails the build** with an error naming the file or slug. New
  fields need a check in their `src/lib` loader. Image sizes only have to be
  above zero, so check yourself that they match the file.
- **The palette is copied as hex** in `src/lib/share-image.tsx` and in
  `themeColor` in `src/app/layout.tsx`. Change them with `globals.css`.
- **Bands:** `band-linen` remaps the site tokens, so ordinary components work
  inside it. New band styling uses the `--band-*` variables.
- Match request input against loaded slugs; never build a file path from it.

## Hard rules

- **Never invent facts about Niklas or his work:** no made-up projects,
  employers, metrics, users, links, dates or quotes. Unknown content becomes a
  draft, an `outline` or a `<NeedsInput>` placeholder, and you say so. Captions
  say when a screenshot shows made-up data; keep that.
- **Don't publish for him:** leave `status`, `sample` and `draft` alone unless asked.
- Bump `nowUpdated` whenever `now.ts` changes.
- Ask before adding third-party scripts, fonts, analytics, embeds or remote
  images (the CSP blocks them), or any dependency that ships to the browser.
  Don't add a dependency for something a few lines of code can do.
- No secrets in the repo. The email in `site.ts` is public on purpose.
- If a content field or workflow changes, update `README.md` in the same change.

## Design preferences

- Spruce ink and linen carry the page. Saffron (`accent`) is kept to about a
  tenth of it: one saffron block, where the page ends (`ContactBand`, or
  `NextItem` on project and Lab pages; `compact` on short pages).
- `berry` is for the seasonal art only. Chips and pills are outlined, never filled.
- Colours only from the tokens in `globals.css`, no hex in components. Dark
  theme only. One font family, plus the mono for code.
- Ask before adding colours, gradients, shadows or an animation library.
- Reuse `Container` and `Section` rather than new wrappers.
- Accessibility is a requirement: alt text, visible focus, `aria-labelledby` on
  sections, standalone links at least 24px tall, `prefers-reduced-motion`.
- Copy is plain, factual British English, in the first person where Niklas is
  speaking. Dates are shown as "6 November 2026".

## Working with Niklas

- He is a backend engineer (C#/.NET, integrations): explain frontend and Next
  choices briefly, skip backend basics.
- Reply in the language he wrote in, Swedish or English. Code, copy and commits
  stay in English.
- If it's unclear which page or element he means, say which you picked in one
  line and carry on. His names for things: **hero / intro** (top of Home),
  **year story / story card** (`YearStory`, beside the headline), **Selected
  work** (the `ProjectBand` rows on Home), **facts box** (top of a project
  page), **chips** (`stack`), **In season badge** (`seasonal`).
- Say what you verified and what you didn't. Show visual changes with a screenshot.
- Commit subjects and PR titles describe the visible result in plain English,
  sentence case, no prefix ("Hang the string of lights on every page"). The body
  says what a visitor would notice and why, not a file list. PRs go into
  `master` with a merge commit.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
