import type { CSSProperties } from "react";

type Burst = {
  /** Position and width as Tailwind classes. */
  className: string;
  colour: "linen" | "berry";
  /** Seconds, fixed so the server and the browser render the same show. */
  duration: number;
  delay: number;
};

/** Around the text, never behind it; phones only get the ones over the trees. */
const bursts: Burst[] = [
  { className: "left-[7%] top-[12%] w-36 hidden lg:block", colour: "linen", duration: 6, delay: 0 },
  { className: "right-[8%] top-[8%] w-32 hidden lg:block", colour: "berry", duration: 7, delay: -2.5 },
  { className: "left-[14%] bottom-24 w-32 hidden sm:block", colour: "berry", duration: 6.5, delay: -4 },
  { className: "right-[14%] bottom-28 w-32 hidden sm:block", colour: "linen", duration: 7.5, delay: -5.5 },
  { className: "left-[6%] bottom-24 w-20 sm:left-[34%] sm:w-24", colour: "linen", duration: 7, delay: -1.2 },
  { className: "left-[40%] bottom-28 w-16 sm:hidden", colour: "berry", duration: 6, delay: -3.4 },
  { className: "right-[6%] bottom-24 w-20 sm:right-[34%] sm:w-24", colour: "linen", duration: 6.5, delay: -4.8 },
];

/**
 * The finale: larger, fuller bursts that join in at midnight and stay for the
 * New Year. Several can open within a second, so keep them small and thin: lit
 * all at once they must cover less than 21,824px², the WCAG 2.3.1 limit
 * (about 13,000px² today).
 */
const finale: Burst[] = [
  { className: "left-[1%] top-[38%] w-48 hidden lg:block", colour: "linen", duration: 5, delay: -1 },
  { className: "right-[1%] top-[36%] w-52 hidden lg:block", colour: "linen", duration: 5.5, delay: -3.2 },
  { className: "left-[24%] bottom-36 w-36 hidden sm:block", colour: "linen", duration: 5.5, delay: -4.3 },
  { className: "right-[24%] bottom-40 w-36 hidden sm:block", colour: "berry", duration: 5, delay: -2.2 },
  { className: "left-1/2 -translate-x-1/2 bottom-32 w-44 hidden sm:block", colour: "linen", duration: 6, delay: -1.7 },
  { className: "left-[14%] bottom-44 w-28 sm:hidden", colour: "berry", duration: 5, delay: -1.6 },
  { className: "right-[12%] bottom-44 w-32 sm:hidden", colour: "linen", duration: 5.5, delay: -3 },
];

const angles = Array.from({ length: 12 }, (_, index) => index * 30);

const colourClasses: Record<Burst["colour"], string> = {
  linen: "fill-linen stroke-linen",
  berry: "fill-berry stroke-berry",
};

/**
 * One burst around 0,0: long and short rays, each ending in a spark. Drawn
 * once under an id and repeated with <use>, which keeps the page small; the
 * colour comes from each <use>.
 */
function BurstShape({ id, rayWidth, sparkRadius }: { id: string; rayWidth: number; sparkRadius: number }) {
  return (
    <g id={id}>
      {angles.map((angle, index) => {
        const length = index % 2 === 0 ? 44 : 32;
        return (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d={`M0 -14 L0 -${length - 8}`} strokeWidth={rayWidth} strokeLinecap="round" />
            <circle cx="0" cy={-length} r={sparkRadius} stroke="none" />
          </g>
        );
      })}
    </g>
  );
}

function timing(duration: number, delay: number) {
  return { "--firework-duration": `${duration}s`, "--firework-delay": `${delay}s` } as CSSProperties;
}

/**
 * Fireworks over the greeting band from 26 December, with a finale from
 * midnight on New Year's Eve. Decorative only. With
 * reduced motion or the snow button on "off" the bursts hang still.
 */
export function Fireworks() {
  return (
    <div aria-hidden className="season-fireworks still-offscreen pointer-events-none absolute inset-0">
      <svg className="absolute size-0">
        <defs>
          <BurstShape id="firework" rayWidth={1.8} sparkRadius={2} />
          {/* The finale adds a ring of loose sparks between the rays. */}
          <g id="firework-finale">
            <use href="#firework" />
            {angles.map((angle) => (
              <circle key={angle} cx="0" cy="-39" r="1.3" stroke="none" transform={`rotate(${angle + 15})`} />
            ))}
          </g>
        </defs>
      </svg>
      {[...bursts, ...finale].map((burst, index) => (
        <svg
          key={index}
          viewBox="-50 -50 100 100"
          className={`absolute overflow-visible ${index >= bursts.length ? "season-new-year" : ""} ${burst.className}`}
          style={timing(burst.duration, burst.delay)}
        >
          <path d="M0 90 L0 0" pathLength={1} strokeWidth="1.5" className="firework-trail fill-none stroke-linen" />
          <g className="firework-burst">
            <use
              href={index >= bursts.length ? "#firework-finale" : "#firework"}
              className={colourClasses[burst.colour]}
            />
          </g>
        </svg>
      ))}
    </div>
  );
}

/** Three small bursts in a row, where the Advent candles stood. */
export function SmallFireworks() {
  return (
    <span aria-hidden className="still-offscreen block h-7 w-21">
      <svg viewBox="0 0 84 28" className="size-full">
        <defs>
          <BurstShape id="firework-small" rayWidth={5} sparkRadius={4} />
        </defs>
        {[14, 42, 70].map((x, index) => (
          <g key={x} transform={`translate(${x} 14) scale(0.28)`} style={timing(4.5, index * -1.5)}>
            <g className="firework-burst">
              <use href="#firework-small" className={colourClasses[index === 1 ? "berry" : "linen"]} />
            </g>
          </g>
        ))}
      </svg>
    </span>
  );
}
