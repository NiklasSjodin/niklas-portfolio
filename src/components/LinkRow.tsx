import type { ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { EmailLink, type EmailParts } from "@/components/EmailLink";

type LinkRowProps = {
  label: string;
  value: ReactNode;
  external?: boolean;
} & (
  | { href: string; email?: undefined }
  /** A mailto row, built in the browser so the address is not in the HTML. */
  | { email: EmailParts; href?: undefined }
);

const rowClass =
  "group flex items-center justify-between gap-6 border-b-2 border-ink py-6 transition-colors duration-150 hover:bg-signal sm:px-4";

export function LinkRow({ href, email, label, value, external = false }: LinkRowProps) {
  const content = (
    <>
      <span className="flex flex-col gap-2">
        <span className="text-base font-medium opacity-75 group-hover:opacity-100">
          {label}
        </span>
        <span className="text-2xl font-bold tracking-[-0.03em] [overflow-wrap:anywhere] sm:text-4xl">
          {value}
        </span>
      </span>
      {email ? (
        <Mail
          aria-hidden
          size={32}
          strokeWidth={2}
          className="shrink-0"
        />
      ) : (
        <ArrowUpRight
          aria-hidden
          size={32}
          strokeWidth={2}
          className="shrink-0"
        />
      )}
    </>
  );

  if (email) {
    return (
      <EmailLink {...email} className={rowClass}>
        {content}
      </EmailLink>
    );
  }

  return (
    <a
      href={href}
      className={rowClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}
