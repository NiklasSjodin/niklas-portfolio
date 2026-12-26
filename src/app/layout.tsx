import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getLabEntries } from "@/lib/lab";
import { getNavItems } from "@/lib/navigation";
import { getAllNotes } from "@/lib/notes";
import { rssAlternate, siteContact, siteDescription, siteName, siteSeason, siteUrl } from "@/lib/site";
import { seasonInitScript } from "@/lib/season";
import "./globals.css";

// The fonts are kept in the repo, so a build never has to download them. They
// are the variable Latin files from Google Fonts; licences sit beside them.
const familjen = localFont({
  src: "../assets/familjen-grotesk-latin-variable.woff2",
  variable: "--font-familjen",
  weight: "400 700",
});

// Only code in notes uses the mono face, so it isn't preloaded on every page.
const geistMono = localFont({
  src: "../assets/geist-mono-latin-variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  preload: false,
});

/** Phone browsers tint their address bar to match the page background. */
export const viewport: Viewport = {
  themeColor: "#13201a",
};

const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} · Backend engineer, C# / .NET`,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
  },
};

/** The RSS feed is advertised only once there are notes in it. */
export async function generateMetadata(): Promise<Metadata> {
  const notes = await getAllNotes();
  if (notes.length === 0) return baseMetadata;
  return { ...baseMetadata, alternates: { types: rssAlternate } };
}

/** Tells search engines this site is a person's profile. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl,
  image: `${siteUrl}/niklas.jpg`,
  jobTitle: "Backend Engineer",
  knowsAbout: ["C#", ".NET", "System integrations", "Azure Functions", "Azure DevOps"],
  sameAs: [siteContact.linkedin, siteContact.github],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const notes = await getAllNotes();
  const navItems = getNavItems({
    hasNotes: notes.length > 0,
    hasLab: getLabEntries().length > 0,
  });

  return (
    <html
      lang="en"
      // The season script may set data-season and data-snow before React hydrates.
      suppressHydrationWarning
      // Smooth scrolling is for links within a page; Next turns it off while changing page.
      data-scroll-behavior="smooth"
      className={`${familjen.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {siteSeason ? (
          // Applies the season window and the stored snow choice before the page paints.
          <script dangerouslySetInnerHTML={{ __html: seasonInitScript }} />
        ) : null}
        <script
          type="application/ld+json"
          // Static data from this file, with "<" escaped so it cannot close the tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-accent focus:outline-2 focus:outline-offset-2 focus:outline-ring"
        >
          Skip to content
        </a>
        <Header navItems={navItems} siteName={siteName} season={siteSeason} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer hasNotes={notes.length > 0} />
      </body>
    </html>
  );
}
