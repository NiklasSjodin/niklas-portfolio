import type { Metadata } from "next";
import { EmailText } from "@/components/EmailLink";
import { LinkRow } from "@/components/LinkRow";
import { Section } from "@/components/Section";
import { siteAvailability, siteContact, siteEmail, siteSeason } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Niklas Sjödin about backend and integration work, software, or Home Assistant.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Section ariaLabelledBy="contact-heading" className="pt-14 sm:pt-20">
      <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-20">
        <div>
          <p className="mb-6 font-mono text-xs tracking-[0.22em] text-accent uppercase">
            Contact
          </p>
          <h1
            id="contact-heading"
            className="font-display text-5xl leading-[1.08] tracking-tight text-text sm:text-6xl"
          >
            Have something in mind?
          </h1>
          {siteAvailability ? (
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-text">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              {siteAvailability}
            </p>
          ) : null}
          <div className="mt-10 max-w-xl space-y-6 text-lg leading-relaxed text-text-muted">
            <p>
              I’m always happy to connect with people who share an interest in
              technology, software development or just enjoy exchanging ideas.
            </p>
            <p>
              Have a project in mind, a question, or simply want to say hello?
              Feel free to reach out.
            </p>
          </div>
        </div>

        <div className="md:pt-24">
          <h2 className="mb-2 font-mono text-xs tracking-[0.22em] text-accent uppercase">
            Get in touch
          </h2>
          <ul className="border-t border-border">
            {siteEmail ? (
              <li>
                <LinkRow
                  email={siteEmail}
                  label="Email"
                  value={<EmailText {...siteEmail} />}
                />
              </li>
            ) : null}
            <li>
              <LinkRow
                href={siteContact.linkedin}
                label="LinkedIn"
                value="Niklas Sjödin"
                external
              />
            </li>
            <li>
              <LinkRow
                href={siteContact.github}
                label="GitHub"
                value="NiklasSjodin"
                external
              />
            </li>
          </ul>

          {/* The seasonal greeting band says the same while it is shown. */}
          <p
            className={`mt-12 font-display text-2xl text-champagne ${siteSeason ? "unseasonal" : ""}`}
          >
            Thanks for stopping by.
          </p>
        </div>
      </div>
    </Section>
  );
}
