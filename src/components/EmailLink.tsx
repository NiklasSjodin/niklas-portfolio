"use client";

import { useSyncExternalStore, type ReactNode } from "react";

/**
 * The address is sent in two parts and joined only in the browser, so it never
 * appears whole in the page's HTML for spam bots to harvest. Until then the
 * link reads "name (at) domain" and has no mailto, which still works for
 * people with JavaScript off.
 */

const noSubscription = () => () => {};

function useInBrowser() {
  return useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
}

export type EmailParts = { user: string; domain: string };

type EmailLinkProps = EmailParts & {
  className?: string;
  children: ReactNode;
};

export function EmailLink({ user, domain, className, children }: EmailLinkProps) {
  const inBrowser = useInBrowser();
  return (
    <a href={inBrowser ? `mailto:${user}@${domain}` : undefined} className={className}>
      {children}
    </a>
  );
}

/** The address as text: whole in the browser, "name (at) domain" before that. */
export function EmailText({ user, domain }: EmailParts) {
  const inBrowser = useInBrowser();
  return inBrowser ? `${user}@${domain}` : `${user} (at) ${domain}`;
}
