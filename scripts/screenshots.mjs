/**
 * Takes full-page screenshots of the running site at phone and desktop width,
 * on one date for each phase of the Christmas theme.
 *
 *   npm run screenshots                          every page in the sitemap
 *   npm run screenshots -- / /about              only these pages
 *   npm run screenshots -- --season=off /about   only this phase
 *
 * Start the site first (`npm run dev`, or build and `npm run start`). Set
 * BASE_URL if it isn't on http://localhost:3000. The images go in
 * `screenshots/`, which git ignores; one with the same name is replaced.
 */
import { createRequire } from "node:module";
import path from "node:path";

const seasons = {
  candles: "2026-12-10T12:00:00",
  countdown: "2026-12-28T12:00:00",
  newyear: "2027-01-01T12:00:00",
  off: "2027-03-01T12:00:00",
};
const widths = { phone: 375, desktop: 1280 };
const outputDir = "screenshots";
const parallel = 4;

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";

function fail(message) {
  console.error(message);
  process.exit(1);
}

const args = process.argv.slice(2);
const options = args.filter((arg) => arg.startsWith("-"));
const season = options[0]?.match(/^--season=(.+)$/)?.[1];
if (options.length > 1 || (options.length === 1 && !Object.hasOwn(seasons, season ?? ""))) {
  fail(`The only option is --season=, with one of: ${Object.keys(seasons).join(", ")}.`);
}
let pages = args.filter((arg) => !arg.startsWith("-"));
if (pages.some((page) => !page.startsWith("/"))) {
  fail(`Pages must start with "/", such as /about.`);
}

// Playwright is not a dependency of the site. `require` also finds a global
// install through NODE_PATH, which `import` does not.
let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)("playwright"));
} catch {
  fail(
    "Playwright isn't installed. Cloud sessions have it. Elsewhere, run:\n" +
      "  npm install --no-save playwright && npx playwright install chromium",
  );
}

let sitemap;
try {
  sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
} catch {
  fail(`No site at ${baseUrl}. Start it first, for example with npm run dev.`);
}
if (pages.length === 0) {
  pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
}
if (pages.length === 0) fail(`Found no pages in ${baseUrl}/sitemap.xml.`);

const shots = pages.flatMap((page) =>
  (season ? [season] : Object.keys(seasons)).flatMap((phase) =>
    Object.keys(widths).map((size) => ({ page, phase, size })),
  ),
);

const browser = await chromium.launch();

async function takeShot({ page, phase, size }) {
  // Reduced motion holds the animations still, so two runs can be compared.
  const context = await browser.newContext({
    viewport: { width: widths[size], height: 900 },
    reducedMotion: "reduce",
  });
  try {
    const tab = await context.newPage();
    await tab.clock.setFixedTime(new Date(seasons[phase]));
    // "networkidle" leaves React time to fill in what depends on the date, such
    // as the days left to Christmas. At "load" that text is sometimes missing.
    const response = await tab.goto(baseUrl + page, { waitUntil: "networkidle" });
    if (!response?.ok()) throw new Error(`the page answered ${response?.status()}`);

    // Images further down load only when scrolled to, so ask for them now.
    await tab.evaluate(async () => {
      for (const image of document.images) image.loading = "eager";
      await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
      await document.fonts.ready;
    });
    const name = page === "/" ? "home" : page.slice(1).replaceAll("/", "-");
    await tab.screenshot({
      path: path.join(outputDir, `${name}-${phase}-${size}.png`),
      fullPage: true,
    });
  } finally {
    await context.close();
  }
}

let failures = 0;
const queue = [...shots];
await Promise.all(
  Array.from({ length: parallel }, async () => {
    for (let shot = queue.shift(); shot; shot = queue.shift()) {
      try {
        await takeShot(shot);
      } catch (error) {
        failures += 1;
        console.error(`${shot.page} (${shot.phase}, ${shot.size}): ${error.message}`);
      }
    }
  }),
);
await browser.close();

console.log(`${shots.length - failures} of ${shots.length} screenshots saved in ${outputDir}/`);
if (failures > 0) process.exitCode = 1;
