import Link from "next/link";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import {
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

type MDXComponents = NonNullable<MDXRemoteProps["components"]>;

function Heading2(props: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      className="mt-16 text-3xl leading-[1.02] font-bold tracking-[-0.035em] text-balance sm:text-4xl"
      {...props}
    />
  );
}

function Heading3(props: ComponentPropsWithoutRef<"h3">) {
  return (
    <h3 className="mt-10 text-2xl font-bold tracking-[-0.025em]" {...props} />
  );
}

function Paragraph(props: ComponentPropsWithoutRef<"p">) {
  return (
    <p className="mt-6 text-lg leading-[1.7] first:mt-0" {...props} />
  );
}

function Anchor({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  const className = "link font-medium";

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  );
}

function UnorderedList(props: ComponentPropsWithoutRef<"ul">) {
  return (
    <ul
      className="mt-6 list-[square] space-y-2 pl-6 text-lg leading-[1.7] marker:text-signal"
      {...props}
    />
  );
}

function OrderedList(props: ComponentPropsWithoutRef<"ol">) {
  return (
    <ol
      className="mt-6 list-decimal space-y-2 pl-6 text-lg leading-[1.7] marker:font-bold"
      {...props}
    />
  );
}

function ListItem(props: ComponentPropsWithoutRef<"li">) {
  return <li className="pl-1" {...props} />;
}

function Blockquote(props: ComponentPropsWithoutRef<"blockquote">) {
  return (
    <blockquote
      className="mt-8 border-l-8 border-signal pl-6 text-2xl leading-snug font-semibold tracking-[-0.02em] [&_p]:mt-4 [&_p]:text-[inherit] [&_p]:leading-[inherit] [&>p:first-child]:mt-0"
      {...props}
    />
  );
}

function Strong(props: ComponentPropsWithoutRef<"strong">) {
  return <strong className="font-bold" {...props} />;
}

function Rule() {
  return <hr className="my-14 border-t-2 border-ink" />;
}

function InlineCode(props: ComponentPropsWithoutRef<"code">) {
  return (
    <code
      className="bg-ink/10 px-1.5 py-0.5 font-mono text-[0.875em]"
      {...props}
    />
  );
}

function getLanguage(children: ReactNode): string | undefined {
  if (!isValidElement<{ className?: string }>(children)) return undefined;
  return /language-([\w-]+)/.exec(children.props.className ?? "")?.[1];
}

/** Fenced code block. The scroll region is focusable so keyboard users can pan it. */
function CodeBlock({ children, ...rest }: ComponentPropsWithoutRef<"pre">) {
  const language = getLanguage(children);

  return (
    <figure className="on-ink mt-8 overflow-hidden bg-ink text-frost">
      {language ? (
        <figcaption className="border-b-2 border-frost/20 px-4 py-2 text-sm font-semibold text-frost/75">
          {language}
        </figcaption>
      ) : null}
      <pre
        tabIndex={0}
        className="overflow-x-auto p-4 font-mono text-sm leading-7 focus-visible:-outline-offset-4 sm:p-5 [&>code]:rounded-none [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[1em] [&>code]:text-inherit"
        {...rest}
      >
        {children}
      </pre>
    </figure>
  );
}

type NeedsInputProps = {
  title?: string;
  children: ReactNode;
};

/**
 * Marks a section of a starter draft that still needs the author's own
 * experience. Never fill these with invented details.
 */
function NeedsInput({ title, children }: NeedsInputProps) {
  return (
    <aside className="mt-8 border-2 border-dashed border-ink p-5 sm:p-6">
      <p className="text-base font-bold">
        Needs input{title ? `: ${title}` : ""}
      </p>
      <div className="mt-3 [&>:first-child]:mt-0 [&_p]:mt-3 [&_p]:text-base [&_p]:leading-7 [&_ul]:mt-3 [&_ul]:text-base [&_ul]:leading-7">
        {children}
      </div>
    </aside>
  );
}

export const mdxComponents: MDXComponents = {
  h2: Heading2,
  h3: Heading3,
  p: Paragraph,
  a: Anchor,
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  blockquote: Blockquote,
  strong: Strong,
  hr: Rule,
  code: InlineCode,
  pre: CodeBlock,
  NeedsInput,
};
