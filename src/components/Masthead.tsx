import type { ReactNode } from "react";
import { Container } from "@/components/Container";

type MastheadProps = {
  /** Id of the page's <h1>, for the section's aria-labelledby. */
  id: string;
  title: ReactNode;
  /** One or two sentences under the title. */
  intro?: ReactNode;
  /** Shown above the title, e.g. a back link. */
  before?: ReactNode;
  /** Shown under the intro, e.g. project facts. */
  children?: ReactNode;
  /** Large titles for short words ("Lab"), smaller for long project names. */
  size?: "xl" | "lg";
};

export const mastheadTitle = {
  xl: "text-[clamp(3.5rem,13vw,10rem)] leading-[0.86] tracking-[-0.055em]",
  lg: "text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.045em]",
};

/**
 * The ink band every page opens with: a big title, a short intro, and the
 * signal line along its foot that leads into the page.
 */
export function Masthead({ id, title, intro, before, children, size = "xl" }: MastheadProps) {
  return (
    <div className="on-ink bg-ink text-frost">
      <Container className="pt-10 pb-14 sm:pt-16 sm:pb-20">
        {before}
        <h1
          id={id}
          className={`font-bold text-balance ${mastheadTitle[size]} ${before ? "mt-10 sm:mt-14" : ""}`}
        >
          {title}
        </h1>
        {intro ? (
          <div className="mt-8 max-w-[38rem] text-lg leading-relaxed text-frost/80 sm:text-xl">
            {intro}
          </div>
        ) : null}
        {children}
      </Container>
      <div aria-hidden className="signal-line" />
    </div>
  );
}
