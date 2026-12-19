"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Container } from "@/components/Container";
import { HolidayLights } from "@/components/HolidayLights";
import { SnowToggle } from "@/components/SnowToggle";
import type { NavItem } from "@/lib/navigation";

function linkClasses(active: boolean) {
  return [
    "rounded-md px-2 py-1 text-sm tracking-wide transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    active ? "text-champagne" : "text-text-muted hover:text-text",
  ].join(" ");
}

function contactClasses(active: boolean) {
  return [
    "inline-flex min-h-8 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    active
      ? "border border-champagne text-champagne"
      : "bg-champagne text-background hover:bg-text",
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
  // At the top of every page the header blends in; the border and backdrop
  // appear once the page scrolls or the mobile menu opens.
  const blendWithPage = !open && !scrolled;
  // The snow only falls on the homepage hero, so its button lives there too.
  const showSnowToggle = season === "christmas" && pathname === "/";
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
          : "border-b border-border/80 bg-background/80 backdrop-blur-md"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-6 items-center font-display text-2xl leading-none tracking-tight text-champagne transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onClick={() => setOpen(false)}
        >
          {siteName}
        </Link>

        <div className="flex items-center gap-1 md:gap-3">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                // Contact is the one action the header asks for, so it stands out.
                const isContact = item.href === "/contact";

                return (
                  <li key={item.href} className={isContact ? "ml-2" : undefined}>
                    <Link
                      href={item.href}
                      className={isContact ? contactClasses(active) : linkClasses(active)}
                      aria-current={active ? "page" : undefined}
                    >
                      {isContact ? "Get in touch" : item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {showSnowToggle ? <SnowToggle /> : null}

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-text-muted transition-colors hover:bg-surface hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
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
        <div id={menuId} className="border-t border-border bg-surface md:hidden">
          <nav aria-label="Mobile">
            <Container className="py-4">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${linkClasses(active)} block py-2`}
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
