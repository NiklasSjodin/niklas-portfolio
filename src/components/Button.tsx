import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "accent" | "secondary";

type ButtonProps = {
  children: ReactNode;
  href: string;
  className?: string;
  variant?: ButtonVariant;
  /** Opens in a new tab, for links to other sites. */
  external?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  // Hover mixes the accent towards the background, so it shows on ink (darker
  // saffron) and on linen, where the accent is the ink (lighter ink).
  accent:
    "bg-accent text-background hover:bg-[color-mix(in_srgb,var(--accent)_78%,var(--background))] focus-visible:bg-[color-mix(in_srgb,var(--accent)_78%,var(--background))]",
  secondary:
    "border border-border bg-surface text-text hover:border-accent hover:text-accent",
};

/** A link that looks like a button. */
export function Button({
  children,
  href,
  className = "",
  variant = "accent",
  external = false,
}: ButtonProps) {
  const classNames = [
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (external) {
    return (
      <a href={href} className={classNames} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames}>
      {children}
    </Link>
  );
}
