const bulbCount = 14;

/**
 * A string of small lights hanging under the homepage header, alternating
 * champagne and berry and glowing one after another.
 */
export function HolidayLights() {
  return (
    <div aria-hidden className="holiday-lights seasonal pointer-events-none absolute inset-x-0 top-full">
      <div className="relative mx-auto flex max-w-5xl justify-between px-6 sm:px-8">
        {/* The wire, drooping like the bulbs. */}
        <svg
          viewBox="0 0 100 8"
          preserveAspectRatio="none"
          className="absolute inset-x-6 top-0 h-2 w-[calc(100%-3rem)] text-text/20 sm:inset-x-8 sm:w-[calc(100%-4rem)]"
        >
          <path d="M0 1 Q 50 13 100 1" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {Array.from({ length: bulbCount }, (_, index) => (
          <span
            key={index}
            className={`holiday-bulb ${index % 2 === 0 ? "bg-champagne" : "bg-berry"}`}
            style={{
              animationDelay: `${(index % 7) * 0.45}s`,
              // A gentle droop between the ends of the string.
              marginTop: `${3 + Math.round(Math.sin((index / (bulbCount - 1)) * Math.PI) * 6)}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
