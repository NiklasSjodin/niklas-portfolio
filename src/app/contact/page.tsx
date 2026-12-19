import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { siteAvailability, siteSeason } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Niklas Sjödin about backend and integration work, software, or Home Assistant.",
  alternates: { canonical: "/contact" },
};

/** The contact page is the saffron block itself: the loud colour where a visit ends. */
export default function ContactPage() {
  return (
    <ContactBand
      headingLevel="h1"
      greeting="after"
      // Fills down to the footer. In season a strip of ink at the top keeps the
      // string of lights visible; the season script hides it outside the window.
      sectionClassName={`fill-main flex flex-col justify-center ${
        siteSeason ? "[html:not([data-season=off])_&]:mt-10 sm:[html:not([data-season=off])_&]:mt-12" : ""
      }`}
      className="py-20 sm:py-28 lg:py-36"
    >
      <p>
        Questions about my work or one of the projects here, an idea, or just
        saying hello: the inbox is open.
      </p>
      {siteAvailability ? (
        <p className="inline-flex items-center gap-2 rounded-full border border-[color:var(--band-line)] px-4 py-2 text-sm">
          <span aria-hidden className="size-2 rounded-full bg-current" />
          {siteAvailability}
        </p>
      ) : null}
      {/* The seasonal greeting band says the same while it is shown. */}
      <p className={siteSeason ? "unseasonal" : undefined}>Thanks for stopping by.</p>
    </ContactBand>
  );
}
