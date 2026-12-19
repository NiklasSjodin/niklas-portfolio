import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { EmailText } from "@/components/EmailLink";
import { LinkRow } from "@/components/LinkRow";
import { Masthead } from "@/components/Masthead";
import { siteAvailability, siteContact, siteEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Niklas Sjödin about backend and integration work, software, or Home Assistant.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-heading">
      <Masthead
        id="contact-heading"
        title="Have something in mind?"
        size="lg"
        intro={
          <>
            <p>
              Questions about my work or one of the projects here, an idea, or
              just saying hello: the inbox is open.
            </p>
            {siteAvailability ? (
              <p className="mt-5 flex items-center gap-2 font-semibold text-frost">
                <span aria-hidden className="size-2.5 bg-signal" />
                {siteAvailability}
              </p>
            ) : null}
          </>
        }
      />

      <Container className="py-14 sm:py-20">
        <h2 className="sr-only">Ways to get in touch</h2>
        <ul className="border-t-2 border-ink">
          {siteEmail ? (
            <li>
              <LinkRow email={siteEmail} label="Email" value={<EmailText {...siteEmail} />} />
            </li>
          ) : null}
          <li>
            <LinkRow href={siteContact.linkedin} label="LinkedIn" value="Niklas Sjödin" external />
          </li>
          <li>
            <LinkRow href={siteContact.github} label="GitHub" value="NiklasSjodin" external />
          </li>
        </ul>
      </Container>
    </section>
  );
}
