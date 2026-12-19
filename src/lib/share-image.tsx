import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

// Read synchronously so the images are prerendered at build time.
const grotesk = readFileSync(
  path.join(process.cwd(), "src/assets/FamiljenGrotesk-Bold.ttf"),
);
const portrait = `data:image/jpeg;base64,${readFileSync(
  path.join(process.cwd(), "public/niklas.jpg"),
).toString("base64")}`;

/** The site's three colours. The image can't read CSS, so they are repeated here. */
const ink = "#1b2160";
const frost = "#eef1f5";
const signal = "#ff4f00";

type ShareImageProps = {
  /** Small label above the title, e.g. "Project". */
  eyebrow: string;
  title: string;
  subtitle?: string;
};

/**
 * The 1200×630 preview shown when a link to the site is shared: an ink card
 * with the title in big type, the portrait, and the signal line along the foot.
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
          background: ink,
          color: frost,
          fontFamily: "Familjen Grotesk",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 56,
            padding: "72px 80px 64px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 34, color: frost, opacity: 0.75 }}>{eyebrow}</div>
            <div
              style={{
                fontSize: title.length > 28 ? 84 : 116,
                lineHeight: 0.92,
                letterSpacing: "-0.045em",
                marginTop: 20,
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div style={{ fontSize: 40, marginTop: 28, opacity: 0.85 }}>{subtitle}</div>
            ) : null}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
          <img
            src={portrait}
            alt=""
            width={240}
            height={300}
            style={{ objectFit: "cover", filter: "grayscale(1)" }}
          />
        </div>
        <div style={{ height: 24, background: signal }} />
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [{ name: "Familjen Grotesk", data: grotesk, weight: 700 }],
    },
  );
}
