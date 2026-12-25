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
 * New Year. Few enough at a time to keep well under three flashes a second.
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

const rays = Array.from({ length: 12 }, (_, index) => index * 30);

/**
 * One burst drawn around 0,0: long and short rays, each ending in a spark.
 * `full` adds a ring of loose sparks between the rays.
 */
function BurstRays({
  colour,
  bold = false,
  full = false,
}: {
  colour: Burst["colour"];
  bold?: boolean;
  full?: boolean;
}) {
  return (
    <g className={colour === "linen" ? "fill-linen stroke-linen" : "fill-berry stroke-berry"}>
      {rays.map((angle, index) => {
        const length = index % 2 === 0 ? 44 : 32;
        return (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d={`M0 -14 L0 -${length - 8}`} strokeWidth={bold ? 5 : 1.8} strokeLinecap="round" />
            <circle cx="0" cy={-length} r={bold ? 4 : 2} stroke="none" />
          </g>
        );
      })}
      {full
        ? rays.map((angle) => (
            <circle key={angle} cx="0" cy="-39" r="1.3" stroke="none" transform={`rotate(${angle + 15})`} />
          ))
        : null}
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
    <div aria-hidden className="season-fireworks pointer-events-none absolute inset-0">
      {[...bursts, ...finale].map((burst, index) => (
        <svg
          key={index}
          viewBox="-50 -50 100 100"
          className={`absolute overflow-visible ${index >= bursts.length ? "season-new-year" : ""} ${burst.className}`}
          style={timing(burst.duration, burst.delay)}
        >
          <path d="M0 90 L0 0" pathLength={1} strokeWidth="1.5" className="firework-trail fill-none stroke-linen" />
          <g className="firework-burst">
            <BurstRays colour={burst.colour} full={index >= bursts.length} />
          </g>
        </svg>
      ))}
    </div>
  );
}

/** Three small bursts in a row, where the Advent candles stood. */
export function SmallFireworks() {
  return (
    <svg aria-hidden viewBox="0 0 84 28" className="h-7 w-21 overflow-visible">
      {[14, 42, 70].map((x, index) => (
        <g key={x} transform={`translate(${x} 14) scale(0.28)`} style={timing(4.5, index * -1.5)}>
          <g className="firework-burst">
            <BurstRays colour={index === 1 ? "berry" : "linen"} bold />
          </g>
        </g>
      ))}
    </svg>
  );
}
