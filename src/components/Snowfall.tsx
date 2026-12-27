import type { CSSProperties } from "react";

type Flake = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
};

/**
 * Fixed, spread-out values instead of random ones, so the server and the
 * browser render the same snow.
 */
function makeFlakes(count: number, seed: number, speed: number, sizeBoost: number): Flake[] {
  return Array.from({ length: count }, (_, index) => {
    const n = index + seed;
    return {
      left: (n * 37 + 11) % 100,
      size: 2 + ((n * 5) % 4) + sizeBoost,
      duration: (11 + ((n * 7) % 9)) * speed,
      delay: -((n * 3.3) % 18) * speed,
      sway: 6 + ((n * 11) % 14),
      opacity: 0.25 + ((n * 13) % 45) / 100,
    };
  });
}

const lightFlakes = makeFlakes(28, 0, 1, 0);
/** Extra flakes, bigger and faster, shown only in snowstorm mode. */
const stormFlakes = makeFlakes(56, 5, 0.5, 1);

function Flakes({ flakes, className = "" }: { flakes: Flake[]; className?: string }) {
  return flakes.map((flake, index) => (
    <span
      key={index}
      className={`snowflake-track ${className}`.trim()}
      style={
        {
          left: `${flake.left}%`,
          "--flake-duration": `${flake.duration}s`,
          "--flake-delay": `${flake.delay}s`,
        } as CSSProperties
      }
    >
      <span
        className="snowflake"
        style={
          {
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            "--flake-sway": `${flake.sway}px`,
            "--flake-duration": `${flake.duration / 3}s`,
          } as CSSProperties
        }
      />
    </span>
  ));
}

/**
 * Snow behind a section. Decorative only: hidden from assistive tech, set by
 * the header snow button and turned off by a reduced-motion preference.
 */
export function Snowfall() {
  return (
    <div
      aria-hidden
      className="snowfall seasonal still-offscreen pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <Flakes flakes={lightFlakes} />
      <Flakes flakes={stormFlakes} className="snowflake-storm" />
    </div>
  );
}

/** A soft, uneven line of settled snow along the top of its parent. */
export function Snowbank() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 10"
      preserveAspectRatio="none"
      className="snowbank seasonal pointer-events-none absolute inset-x-0 bottom-full h-2.5 w-full text-text/55"
    >
      <path
        fill="currentColor"
        d="M0 10 Q 6 4 14 9.5 Q 24 2 38 9.6 Q 44 7 52 9.8 Q 66 1 84 9.5 Q 92 6 100 9.8 Q 112 3 126 9.6 Q 140 0 160 9.4 Q 168 6 176 9.8 Q 190 2 206 9.6 Q 214 6 222 9.8 Q 236 1 254 9.5 Q 266 4 278 9.7 Q 292 0 312 9.4 Q 320 6 328 9.8 Q 342 2 358 9.6 Q 368 5 378 9.7 Q 390 3 400 9 L 400 10 Z"
      />
    </svg>
  );
}
