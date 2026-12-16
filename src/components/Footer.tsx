import { ArrowUpRight, Mail, Rss } from "lucide-react";
import { Container } from "@/components/Container";
import { CurrentYear } from "@/components/CurrentYear";
import { EmailLink } from "@/components/EmailLink";
import { siteContact, siteEmail, siteName } from "@/lib/site";

const footerLinkClass =
  "inline-flex min-h-6 items-center gap-2 py-1 font-mono text-xs tracking-wide text-accent transition-colors hover:text-champagne focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

type FooterProps = {
  /** The RSS link is shown only once there are notes to subscribe to. */
  hasNotes: boolean;
  /** Adds a seasonal greeting after the copyright line. */
  season?: "christmas";
};

export function Footer({ hasNotes, season }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="flex flex-col gap-4 py-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <CurrentYear /> {siteName}.
          {season === "christmas" ? (
            <span className="seasonal text-champagne"> Merry Christmas!</span>
          ) : null}
        </p>
        <nav aria-label="Contact and feeds" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {siteEmail ? (
            <EmailLink {...siteEmail} className={footerLinkClass}>
              <Mail aria-hidden size={14} />
              Email
            </EmailLink>
          ) : null}
          <a
            href={siteContact.linkedin}
            className={footerLinkClass}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ArrowUpRight aria-hidden size={14} />
            LinkedIn
          </a>
          <a
            href={siteContact.github}
            className={footerLinkClass}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ArrowUpRight aria-hidden size={14} />
            GitHub
          </a>
          {hasNotes ? (
            <a href="/feed.xml" className={footerLinkClass}>
              <Rss aria-hidden size={14} />
              RSS feed
            </a>
          ) : null}
        </nav>
      </Container>
    </footer>
  );
}
