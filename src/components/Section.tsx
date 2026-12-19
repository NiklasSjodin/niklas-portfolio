import type { ReactNode } from "react";
import { Container } from "@/components/Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  ariaLabelledBy?: string;
};

/** A frost band of content with the site's vertical rhythm. */
export function Section({
  children,
  id,
  className = "",
  containerClassName = "",
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`py-14 sm:py-20 ${className}`.trim()}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
