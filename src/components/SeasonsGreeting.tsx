import { Container } from "@/components/Container";
import { Fireworks } from "@/components/Fireworks";
import { NewYearTimer } from "@/components/NewYearCountdown";

const width = 1200;
const height = 170;
const ground = 162;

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
  y: 10 + ((index * 23) % 70),
  r: index % 4 === 0 ? 1.6 : 1,
}));

/** A reindeer in full flight, drawn around its body's centre. */
function Reindeer({ x, y, lead = false }: { x: number; y: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="stroke-[color-mix(in_srgb,var(--linen)_80%,var(--background))]" strokeWidth="1.6" strokeLinecap="round" fill="none">
        {/* Legs stretched out in a leap, antlers and tail. */}
        <path d="M6 2 L13 5 M5 2.5 L10 8 M-6 2 L-13 4 M-5 2.5 L-11 7.5" />
        <path d="M11 -12 L8.5 -18 M9.8 -15 L6.5 -16.5 M12.2 -12 L12.8 -18.5 M12.5 -15.5 L15 -17" strokeWidth="1.1" />
        <path d="M-8.5 -1.5 L-11 -3.5" />
      </g>
      <g className="fill-[color-mix(in_srgb,var(--linen)_80%,var(--background))]">
        <ellipse cx="0" cy="0" rx="9" ry="4" />
        <path d="M5 -2.5 L10 -10 L13 -9 L8.5 0.5 Z" />
        <ellipse cx="13.5" cy="-10.3" rx="3.6" ry="2.1" transform="rotate(12 13.5 -10.3)" />
      </g>
      {lead ? <circle cx="17.2" cy="-9.4" r="1.4" className="sleigh-nose fill-berry" /> : null}
    </g>
  );
}

/**
 * Santa in his sleigh, pulled by two reindeer, flying across the sky above
 * the trees now and then. Parked in the sky for reduced motion.
 */
function SantaSleigh() {
  return (
    <div aria-hidden className="sleigh season-christmas pointer-events-none absolute top-4 left-0 w-24 sm:top-6 sm:w-32">
      {/* Rises and dips as it goes, tilting into each climb and dive. */}
      <div className="sleigh-wave">
        <svg viewBox="0 0 112 40" className="sleigh-bob block w-full overflow-visible">
          {/* Reins from Santa to the reindeer. */}
          <path
            d="M29 15 Q 48 22 69 15 M78 13 Q 88 18 97 13"
            fill="none"
            strokeWidth="0.8"
            className="stroke-[color-mix(in_srgb,var(--linen)_55%,var(--background))]"
          />
          <Reindeer x={62} y={21} />
          <Reindeer x={90} y={19} lead />

          {/* The sleigh: runner, struts and body. */}
          <g className="fill-none stroke-linen" strokeWidth="1.6" strokeLinecap="round">
            <path d="M3 33 Q 1 37 7 37 L 40 37 Q 46 37 46 32" />
            <path d="M13 37 L13 31 M34 37 L34 31" />
          </g>
          {/* The sack of presents, then Santa: hat, face, beard and coat. */}
          <ellipse cx="10" cy="17" rx="6" ry="7" className="fill-[color-mix(in_srgb,var(--linen)_45%,var(--background))]" />
          <circle cx="24" cy="18" r="6.5" className="fill-berry" />
          <circle cx="25.5" cy="9.5" r="3.4" className="fill-[color-mix(in_srgb,var(--linen)_85%,white)]" />
          <path d="M22 13 Q 25.5 17.5 29 12.5 Q 27 11.5 25.5 12.5 Q 24 11.5 22 13 Z" className="fill-text" />
          <path d="M22.3 8 L 28.8 7.6 L 17.5 2.5 Z" className="fill-berry" />
          <circle cx="17.3" cy="2.6" r="1.4" className="fill-text" />
          <path d="M4 31 L 7.5 21 Q 8.5 18 11.5 19 L 13.5 24 L 37 24 Q 41 24 42 27.5 L 42.5 31 Z" className="fill-linen" />
        </svg>
      </div>
    </div>
  );
}

/**
 * A quiet closing band before the footer: a greeting over a row of fir trees
 * in the snow, in the site's colours. From 26 December it counts down to the
 * new year under fireworks instead; the visitor's date picks the version
 * (`data-season`, see `season.ts`) and CSS shows it.
 */
export function SeasonsGreeting({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-labelledby="seasons-greeting-heading"
      className={`seasons-greeting seasonal relative overflow-hidden ${compact ? "pt-10 sm:pt-12" : "pt-16 sm:pt-20"}`}
    >
      <Fireworks />
      <Container className="relative text-center">
        <h2
          id="seasons-greeting-heading"
          className={`mx-auto max-w-2xl font-display leading-[1.05] tracking-tight text-text text-balance ${compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"}`}
        >
          <span className="season-christmas">Merry Christmas and a happy New Year.</span>
          <span className="season-countdown">Counting down to the new year.</span>
          <span className="season-new-year">Happy New Year!</span>
        </h2>
        <NewYearTimer className={compact ? "mt-5" : "mt-8"} />
        <p className={`mx-auto max-w-md leading-relaxed text-text-muted ${compact ? "mt-3" : "mt-5"}`}>
          <span className="season-christmas">
            Thanks for stopping by this year. I hope the holidays bring you rest,
            good food and a few quiet evenings.
          </span>
          <span className="season-countdown">
            Thanks for stopping by this year. I hope the next one is good to you.
          </span>
          <span className="season-new-year">
            A fresh year and a clean page. Here’s to new ideas, good company and
            things worth building.
          </span>
        </p>
      </Container>

      {/* Open sky for the fireworks between the text and the trees. */}
      <div aria-hidden className="season-fireworks h-16" />
      {/* More of it for the finale, about the height the countdown took. */}
      <div aria-hidden className="season-new-year h-24" />
      <div className={`relative ${compact ? "mt-2" : "mt-6"}`}>
        <SantaSleigh />
        <svg
          aria-hidden
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMax slice"
          className={`block w-full ${compact ? "h-24 sm:h-28" : "h-36 sm:h-44"}`}
        >
          {stars.map((star, index) => (
            <circle
              key={index}
              cx={star.x}
              cy={star.y}
              r={star.r}
              className="greeting-star fill-linen"
              style={{ animationDelay: `${(index % 5) * 0.8}s` }}
            />
          ))}
          {/* Solid colours, so overlapping trees and trunks never show through. */}
          <path d={backRow} className="fill-[color-mix(in_srgb,var(--surface)_70%,var(--background))]" />
          <path d={frontRow} className="fill-[color-mix(in_srgb,var(--linen)_16%,var(--surface))]" />
          {/* Snow on the ground. */}
          <path
            d={`M0 ${height} L0 ${ground - 2} Q 150 ${ground - 7} 300 ${ground - 2} T 600 ${ground - 2} T 900 ${ground - 2} T ${width} ${ground - 2} L ${width} ${height} Z`}
            className="fill-[color-mix(in_srgb,var(--text)_62%,var(--background))]"
          />
        </svg>
      </div>
    </section>
  );
}
