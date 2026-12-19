import Link from "next/link";

type PageListProps = {
  /** Id for the list's heading, for aria-labelledby. */
  id: string;
  heading: string;
  items: { href: string; title: string; detail?: string }[];
};

/** A short list of big links, e.g. projects to try after a missing page. */
export function PageList({ id, heading, items }: PageListProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-3xl font-bold tracking-[-0.035em]">
        {heading}
      </h2>
      <ul className="mt-6 border-t-2 border-ink">
        {items.map((item) => (
          <li key={item.href} className="border-b-2 border-ink">
            <Link
              href={item.href}
              className="flex flex-col gap-1 py-5 transition-colors duration-150 hover:bg-signal sm:px-4"
            >
              {item.detail ? <span className="text-base font-medium opacity-75">{item.detail}</span> : null}
              <span className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
