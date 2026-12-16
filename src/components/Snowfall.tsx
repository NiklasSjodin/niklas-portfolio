import type { CSSProperties } from "react";

const flakeCount = 28;

/**
 * Fixed, spread-out values instead of random ones, so the server and the
 * browser render the same snow.
 */
const flakes = Array.from({ length: flakeCount }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  size: 2 + ((index * 5) % 4),
  duration: 11 + ((index * 7) % 9),
  delay: -((index * 3.3) % 18),
  sway: 6 + ((index * 11) % 14),
  opacity: 0.25 + ((index * 13) % 45) / 100,
}));

/**
 * Light snow behind the homepage hero. Decorative only: hidden from assistive
 * tech, turned off by the header toggle and by a reduced-motion preference.
 */
export function Snowfall() {
  return (
    <div aria-hidden className="snowfall pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {flakes.map((flake, index) => (
        <span
          key={index}
          className="snowflake-track"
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
      ))}
    </div>
  );
}
