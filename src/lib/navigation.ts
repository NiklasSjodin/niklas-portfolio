export type NavItem = {
  href: string;
  label: string;
};

export const navItems: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/lab", label: "Lab" },
  { href: "/notes", label: "Notes" },
  { href: "/about", label: "About" },
  { href: "/now", label: "Now" },
  { href: "/contact", label: "Contact" },
];

/**
 * Navigation for the current build. Notes and Lab are left out until they
 * have at least one entry to show, so the menu never leads to an empty page.
 */
export function getNavItems({
  hasNotes,
  hasLab,
}: {
  hasNotes: boolean;
  hasLab: boolean;
}): NavItem[] {
  return navItems.filter(
    (item) =>
      (hasNotes || item.href !== "/notes") && (hasLab || item.href !== "/lab"),
  );
}
