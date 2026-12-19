"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Container } from "@/components/Container";
import { SnowToggle } from "@/components/SnowToggle";
import type { NavItem } from "@/lib/navigation";

/** The current page carries a signal bar under its name. */
function linkClasses(active: boolean) {
  return [
    "relative inline-flex min-h-10 items-center px-2 text-[0.95rem] font-medium transition-colors duration-150",
    "after:absolute after:inset-x-2 after:bottom-1 after:h-1 after:bg-signal after:transition-transform after:duration-200 after:origin-left",
    active ? "text-frost after:scale-x-100" : "text-frost/70 hover:text-frost after:scale-x-0 hover:after:scale-x-100",
  ].join(" ");
}

type HeaderProps = {
  navItems: readonly NavItem[];
  /**
   * From `src/lib/site.ts`, passed in rather than imported: importing that
   * file here would ship all of it, the email address included, to the browser.
   */
  siteName: string;
  season?: "christmas";
};

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header({ navItems, siteName, season }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  // The snow only falls on the homepage masthead, so its button lives there too.
  const showSnowToggle = season === "christmas" && pathname === "/";

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      // On short screens (a phone held sideways) the header scrolls away instead of
      // staying pinned, so it doesn't take a fifth of the screen.
      className="on-ink sticky top-0 z-40 bg-ink text-frost [@media(max-height:500px)]:static"
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center text-lg font-bold tracking-[-0.02em]"
          onClick={() => setOpen(false)}
        >
          {siteName}
        </Link>

        <div className="flex items-center gap-1 md:gap-2">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-2">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={linkClasses(active)}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {showSnowToggle ? <SnowToggle /> : null}

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center text-frost md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
          </button>
        </div>
      </Container>

      {open ? (
        <div id={menuId} className="border-t border-frost/15 md:hidden">
          <nav aria-label="Mobile">
            <Container className="pt-2 pb-6">
              <ul className="flex flex-col">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${linkClasses(active)} min-h-12! w-full text-2xl! font-bold tracking-[-0.03em] after:bottom-2!`}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
