import type { ReactNode } from "react";
import { Container } from "@/components/Container";

type SectionProps = {
  children: ReactNode;
  className?: string;
  ariaLabelledBy?: string;
};

export function Section({ children, className = "", ariaLabelledBy }: SectionProps) {
  return (
    <section
      aria-labelledby={ariaLabelledBy}
      className={`py-16 sm:py-24 ${className}`.trim()}
    >
      <Container>{children}</Container>
    </section>
  );
}
