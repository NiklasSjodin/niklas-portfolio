import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "signal" | "ink" | "outline";

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * signal: the one loud action on a screen. ink: a solid action on frost.
 * outline: a quieter action, in the colour of the text around it.
 */
const variantClasses: Record<ButtonVariant, string> = {
  signal: "bg-signal text-ink hover:bg-frost",
  ink: "bg-ink text-frost hover:bg-signal hover:text-ink",
  outline: "border-2 border-current hover:bg-current/10",
};

function classes(variant: ButtonVariant, className: string) {
  return [
    "inline-flex min-h-12 items-center justify-center gap-2 px-6 text-base font-bold transition-colors duration-150",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function isLinkProps(props: ButtonProps): props is ButtonAsLink {
  return typeof props.href === "string";
}

export function Button(props: ButtonProps) {
  if (isLinkProps(props)) {
    const { children, className = "", variant = "ink", href, external } =
      props;
    const classNames = classes(variant, className);

    if (external) {
      return (
        <a
          href={href}
          className={classNames}
          target="_blank"
          rel="noopener noreferrer"
        >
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

  const {
    children,
    className = "",
    variant = "ink",
    type = "button",
    ...rest
  } = props;

  return (
    <button type={type} className={classes(variant, className)} {...rest}>
      {children}
    </button>
  );
}
