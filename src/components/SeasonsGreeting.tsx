import { Container } from "@/components/Container";
import { siteName } from "@/lib/site";

const width = 1200;
const ground = 112;

/** A stylised fir: three tiers and a short trunk, standing on the ground. */
function firPath(x: number, height: number) {
  const top = ground - height;
  const halfWidth = height * 0.3;
  const trunk = Math.max(2, height * 0.04);
  const tiers = [0.42, 0.7, 0.9].map((share, index) => ({
    y: top + height * share,
    outer: halfWidth * ((index + 1.4) / 3.4),
  }));

  const right = tiers.flatMap(({ y, outer }, index) => [
    `${x + outer} ${y}`,
    ...(index < tiers.length - 1 ? [`${x + outer * 0.45} ${y}`] : []),
  ]);
  const left = tiers
    .flatMap(({ y, outer }, index) => [
      ...(index < tiers.length - 1 ? [`${x - outer * 0.45} ${y}`] : []),
      `${x - outer} ${y}`,
    ])
    .reverse();
  const lastY = tiers[tiers.length - 1].y;

  return [
    `M${x} ${top}`,
    ...right.map((point) => `L${point}`),
    `L${x + trunk} ${lastY}`,
    `L${x + trunk} ${ground}`,
    `L${x - trunk} ${ground}`,
    `L${x - trunk} ${lastY}`,
    ...left.map((point) => `L${point}`),
    "Z",
  ].join(" ");
}

/** Fixed, spread-out values instead of random ones, so every render matches. */
function forest(count: number, seed: number, minHeight: number, spread: number) {
  return Array.from({ length: count }, (_, index) => {
    const n = index + seed;
    const x = ((index + 0.5) / count) * width + (((n * 29) % 21) - 10) * 2;
    const height = minHeight + ((n * 37) % spread);
    return firPath(x, height);
  }).join(" ");
}

const backRow = forest(30, 3, 34, 36);
const frontRow = forest(13, 7, 56, 46);

const stars = Array.from({ length: 14 }, (_, index) => ({
  x: ((index * 83 + 40) % width),
  y: 8 + ((index * 23) % 40),
  r: index % 4 === 0 ? 1.6 : 1,
}));

/**
 * A quiet closing band before the footer: a greeting over a row of fir trees
 * in the snow, in the site's colours.
 */
export function SeasonsGreeting() {
  return (
    <section aria-labelledby="seasons-greeting-heading" className="seasonal relative overflow-hidden pt-6 sm:pt-10">
      <Container className="relative text-center">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
          Season&rsquo;s greetings
        </p>
        <h2
          id="seasons-greeting-heading"
          className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-text text-balance sm:text-5xl"
        >
          Merry Christmas <span className="text-champagne">and a happy New Year.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-text-muted">
          Thanks for stopping by this year. I hope the holidays bring you rest,
          good food and a few quiet evenings.
        </p>
        <p className="mt-4 font-display text-2xl text-champagne">{siteName.split(" ")[0]}</p>
      </Container>

      <svg
        aria-hidden
        viewBox={`0 0 ${width} 120`}
        preserveAspectRatio="xMidYMax slice"
        className="mt-10 block h-24 w-full sm:h-32"
      >
        {stars.map((star, index) => (
          <circle
            key={index}
            cx={star.x}
            cy={star.y}
            r={star.r}
            className="greeting-star fill-champagne"
            style={{ animationDelay: `${(index % 5) * 0.8}s` }}
          />
        ))}
        {/* Solid colours, so overlapping trees and trunks never show through. */}
        <path d={backRow} className="fill-[color-mix(in_srgb,var(--accent)_14%,var(--background))]" />
        <path d={frontRow} className="fill-[color-mix(in_srgb,var(--accent)_28%,var(--background))]" />
        {/* Snow on the ground. */}
        <path
          d={`M0 120 L0 ${ground - 2} Q 150 ${ground - 7} 300 ${ground - 2} T 600 ${ground - 2} T 900 ${ground - 2} T ${width} ${ground - 2} L ${width} 120 Z`}
          className="fill-[color-mix(in_srgb,var(--text)_62%,var(--background))]"
        />
      </svg>
    </section>
  );
}
