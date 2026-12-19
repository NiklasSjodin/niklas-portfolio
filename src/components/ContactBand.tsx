import type { ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/Container";
import { EmailLink, EmailText } from "@/components/EmailLink";
import { siteContact, siteEmail } from "@/lib/site";

/** Links on the raspberry block: ink on raspberry, underlined. */
const contactLink =
  "underline decoration-[color:var(--band-line)] decoration-2 underline-offset-[0.25em] transition-colors hover:decoration-current";

type ContactBandProps = {
  /** h1 on the Contact page, h2 where it closes another page. */
  headingLevel?: "h1" | "h2";
  id?: string;
  title?: string;
  children?: ReactNode;
  className?: string;
};

/**
 * The raspberry contact block: the one loud block on a page, where a visit
 * should end. Email first and largest, then LinkedIn and GitHub.
 */
export function ContactBand({
  headingLevel: Heading = "h2",
  id = "contact-heading",
  title = "Have something in mind?",
  children = <p>Questions, ideas or just saying hello: the inbox is open.</p>,
  className = "py-20 sm:py-28",
}: ContactBandProps) {
  return (
    <section aria-labelledby={id} className="band band-accent">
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
        <ul className="flex flex-col gap-4">
          {siteEmail ? (
            <li>
              <EmailLink
                {...siteEmail}
                className={`inline-flex items-center gap-3 text-xl font-medium [overflow-wrap:anywhere] sm:text-2xl ${contactLink}`}
              >
                <Mail aria-hidden size={24} className="shrink-0" />
                <EmailText {...siteEmail} />
              </EmailLink>
            </li>
          ) : null}
          <li>
            <a
              href={siteContact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-3 text-xl ${contactLink}`}
            >
              <ArrowUpRight aria-hidden size={22} />
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={siteContact.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-3 text-xl ${contactLink}`}
            >
              <ArrowUpRight aria-hidden size={22} />
              GitHub
            </a>
          </li>
        </ul>
      </Container>
    </section>
  );
}
