import type { ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/Container";
import { EmailLink, EmailText } from "@/components/EmailLink";
import { SeasonsGreeting } from "@/components/SeasonsGreeting";
import { siteContact, siteEmail, siteSeason } from "@/lib/site";

/** Links on the saffron block: ink on saffron, underlined. */
const contactLink =
  "underline decoration-[color:var(--band-line)] decoration-2 underline-offset-[0.25em] transition-colors hover:decoration-current";

type ContactBandProps = {
  /** h1 on the Contact page, h2 where it closes another page. */
  headingLevel?: "h1" | "h2";
  id?: string;
  title?: string;
  /** The intro under the heading. Not shown in the compact block. */
  children?: ReactNode;
  className?: string;
  /** Classes for the section itself, such as a top margin that leaves ink showing. */
  sectionClassName?: string;
  /**
   * Where the Christmas greeting goes while in season; left out, there is
   * none. Only Home ("before", so the page still ends on saffron) and Contact
   * ("after") show it, so it stays a welcome and a goodbye.
   */
  greeting?: "before" | "after";
  /**
   * One row at about half the height, for short pages (Lab, Now) where the
   * full block would make saffron a fifth of the page.
   */
  compact?: boolean;
};

/** Email first and largest, then LinkedIn and GitHub. */
function ContactLinks({ compact }: { compact: boolean }) {
  const size = compact ? "text-lg" : "text-xl";
  const iconSize = compact ? 18 : 22;

  return (
    <ul
      className={
        compact
          ? "flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-nowrap"
          : "flex flex-col gap-4"
      }
    >
      {siteEmail ? (
        <li>
          <EmailLink
            {...siteEmail}
            className={`inline-flex items-center gap-3 font-medium [overflow-wrap:anywhere] ${
              compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
            } ${contactLink}`}
          >
            <Mail aria-hidden size={compact ? 20 : 24} className="shrink-0" />
            <EmailText {...siteEmail} />
          </EmailLink>
        </li>
      ) : null}
      <li>
        <a
          href={siteContact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2.5 ${size} ${contactLink}`}
        >
          <ArrowUpRight aria-hidden size={iconSize} />
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href={siteContact.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2.5 ${size} ${contactLink}`}
        >
          <ArrowUpRight aria-hidden size={iconSize} />
          GitHub
        </a>
      </li>
    </ul>
  );
}

/**
 * The saffron contact block: the one loud block on a page, where a visit
 * should end.
 */
export function ContactBand({
  headingLevel: Heading = "h2",
  id = "contact-heading",
  title = "Have something in mind?",
  children = <p>Questions, ideas or just saying hello: the inbox is open.</p>,
  className = "py-20 sm:py-28",
  sectionClassName = "",
  greeting,
  compact = false,
}: ContactBandProps) {
  const christmas = siteSeason === "christmas";

  return (
    <>
      {christmas && greeting === "before" ? <SeasonsGreeting compact={compact} /> : null}
      <section aria-labelledby={id} className={`band band-accent ${sectionClassName}`}>
        {compact ? (
          <Container className="flex flex-col gap-6 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <Heading
              id={id}
              className="font-display text-4xl leading-none tracking-[-0.03em] text-balance lg:whitespace-nowrap"
            >
              {title}
            </Heading>
            <ContactLinks compact />
          </Container>
        ) : (
          <Container className={`grid gap-12 md:grid-cols-2 md:items-end md:gap-16 ${className}`}>
            <div>
              <Heading
                id={id}
                className="font-display text-5xl leading-[0.98] tracking-[-0.035em] text-balance lg:text-6xl"
              >
                {title}
              </Heading>
              <div className="mt-6 max-w-md space-y-4 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                {children}
              </div>
            </div>
            <ContactLinks compact={false} />
          </Container>
        )}
      </section>
      {christmas && greeting === "after" ? <SeasonsGreeting compact={compact} /> : null}
    </>
  );
}
