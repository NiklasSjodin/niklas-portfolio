import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

// Read synchronously so the images are prerendered at build time. Familjen
// Grotesk, the site's own face, as static WOFF files (the renderer can't read
// WOFF2 or variable fonts). Licence: src/assets/FamiljenGrotesk-OFL.txt.
const regular = readFileSync(
  path.join(process.cwd(), "src/assets/familjen-grotesk-latin-400-normal.woff"),
);
const semibold = readFileSync(
  path.join(process.cwd(), "src/assets/familjen-grotesk-latin-600-normal.woff"),
);
const portrait = `data:image/jpeg;base64,${readFileSync(
  path.join(process.cwd(), "public/niklas.jpg"),
).toString("base64")}`;

/* The share image can't read CSS, so the palette is repeated here.
   Keep it in step with the tokens in src/app/globals.css. */
const spruce = "#13201a";
const surface = "#1d2e26";
const text = "#f0eee7";
const muted = "rgba(240, 238, 231, 0.72)";
const saffron = "#f2b632";

type ShareImageProps = {
  /** Small label above the title, in sentence case, e.g. "Project by Niklas Sjödin". */
  eyebrow: string;
  title: string;
  subtitle?: string;
};

/**
 * The 1200×630 preview shown when a link to the site is shared: the site's
 * spruce, Familjen Grotesk and the portrait as a card, with the saffron strip
 * along the bottom that ends every page.
 */
export function renderShareImage({ eyebrow, title, subtitle }: ShareImageProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: spruce,
          color: text,
          fontFamily: "Familjen Grotesk",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 64,
            padding: "0 88px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 30, color: muted }}>{eyebrow}</div>
            <div
              style={{
                fontSize: title.length > 24 ? 84 : 108,
                fontWeight: 600,
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                marginTop: 20,
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                style={{
                  fontSize: subtitle.length > 90 ? 32 : 38,
                  lineHeight: 1.35,
                  color: muted,
                  marginTop: 28,
                  maxWidth: 680,
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>
          <div
            style={{
              display: "flex",
              width: 300,
              height: 375,
              borderRadius: 32,
              overflow: "hidden",
              background: surface,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
            <img
              src={portrait}
              alt=""
              width={300}
              height={375}
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
        <div style={{ height: 28, background: saffron }} />
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Familjen Grotesk", data: regular, weight: 400 },
        { name: "Familjen Grotesk", data: semibold, weight: 600 },
      ],
    },
  );
}
