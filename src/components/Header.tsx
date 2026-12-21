"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/Container";
import { HolidayLights } from "@/components/HolidayLights";
import { SnowToggle } from "@/components/SnowToggle";
import type { NavItem } from "@/lib/navigation";

function linkClasses(active: boolean) {
  return [
    "rounded-md px-2 py-1 text-sm tracking-wide transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    active ? "text-accent" : "text-text-muted hover:text-text",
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
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // At the top of every page the header blends in; the border and backdrop
  // appear once the page scrolls or the mobile menu opens.
  const blendWithPage = !open && !scrolled;
  // The lights are on every page, and the snow button also stills them (and
  // the greeting on Home and Contact), so it is on every page too (WCAG 2.2.2: moving content needs
  // a way to stop it).
  const showSnowToggle = season === "christmas";
  // The string of lights hangs under the header on every page.
  const showLights = season === "christmas" && !open && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]); // Re-check after each navigation, which usually scrolls to the top.

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        // The menu unmounts on close; without this a focused menu link would
        // drop keyboard focus back to the top of the page.
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      // On short screens (a phone held sideways) the header scrolls away instead of
      // staying pinned, so it doesn't take a fifth of the screen.
      className={`sticky top-0 z-40 transition-colors duration-300 [@media(max-height:500px)]:static ${
        blendWithPage
          ? "bg-transparent"
          : // Solid spruce: a see-through header turns a muddy grey over linen.
            "border-b border-border/80 bg-background"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-6 items-center font-display text-2xl leading-none tracking-tight text-text transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onClick={() => setOpen(false)}
        >
          {siteName}
        </Link>

        <div className="flex items-center gap-1 md:gap-3">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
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
            ref={menuButtonRef}
            type="button"
            className="inline-flex items-center justify-center rounded-md size-11 text-text-muted transition-colors hover:bg-surface hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
          </button>
        </div>
      </Container>

      {/* Only at the top of the page, so the lights never hang over the content. */}
      {showLights ? <HolidayLights /> : null}

      {open ? (
        <div id={menuId} className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile">
            <Container className="pt-4 pb-8">
              <ul className="flex flex-col">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        // Large, in the heading face: the menu is the whole screen's job here.
                        className={`block rounded-md py-2.5 font-display text-3xl tracking-[-0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                          active ? "text-accent" : "text-text hover:text-accent"
                        }`}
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
