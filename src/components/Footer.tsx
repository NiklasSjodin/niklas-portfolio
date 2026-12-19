import { Container } from "@/components/Container";
import { CurrentYear } from "@/components/CurrentYear";
import { EmailLink } from "@/components/EmailLink";
import { siteContact, siteEmail, siteName, siteSeason } from "@/lib/site";

const footerLinkClass =
  "inline-flex min-h-10 items-center text-lg font-medium text-frost underline decoration-signal decoration-2 underline-offset-[0.3em] transition-[text-decoration-thickness] hover:decoration-4";

type FooterProps = {
  /** The RSS link is shown only once there are notes to subscribe to. */
  hasNotes: boolean;
};

export function Footer({ hasNotes }: FooterProps) {
  return (
    <footer className="on-ink mt-auto bg-ink text-frost">
      <Container className="grid gap-10 py-14 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:py-16">
        <div>
          <p className="max-w-[22ch] text-3xl leading-[1.05] font-bold tracking-[-0.03em] text-balance sm:text-4xl">
            {siteSeason === "christmas" ? (
              <>
                <span className="seasonal">Merry Christmas and a happy New Year.</span>
                <span className="unseasonal">Thanks for stopping by.</span>
              </>
            ) : (
              "Thanks for stopping by."
            )}
          </p>
          <p className="mt-4 text-frost/70">
            © <CurrentYear /> {siteName}
          </p>
        </div>
        <nav aria-label="Contact and feeds">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {siteEmail ? (
              <li>
                <EmailLink {...siteEmail} className={footerLinkClass}>
                  Email
                </EmailLink>
              </li>
            ) : null}
            <li>
              <a href={siteContact.linkedin} className={footerLinkClass} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={siteContact.github} className={footerLinkClass} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            {hasNotes ? (
              <li>
                <a href="/feed.xml" className={footerLinkClass}>
                  RSS feed
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
