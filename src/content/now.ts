/**
 * What I'm focused on right now, listed on `/now`. The homepage's year story
 * picks up the first item with `progress`. Update `nowUpdated` whenever the list changes.
 */

export type NowItem = {
  /** One word, shown as a small label, e.g. "Building". */
  label: string;
  /** One sentence, shown large. The part before the first comma names the item. */
  summary: string;
  /** Optional extra detail, shown under the summary. */
  detail?: string;
  /** Optional internal link, e.g. "/projects/glass-atlas". */
  href?: string;
  /** Optional milestone progress, shown as a bar in the homepage's year story. */
  progress?: {
    done: number;
    total: number;
    /** What the current milestone is about, e.g. "storage locations". */
    current: string;
  };
};

export const nowUpdated = "2026-12-19";

export const nowItems: NowItem[] = [
  {
    label: "Building",
    summary:
      "Home Inventory, a local-first app for keeping track of everything we own at home, starting with the Christmas decorations.",
    detail:
      "Five of eight milestones are done, most recently photos and custom attributes. Now on milestone 6: storage locations and containers, so every item has a place and every box a list of what is inside. A dashboard and backups come after that.",
    href: "/projects/home-inventory",
    progress: { done: 5, total: 8, current: "storage locations" },
  },
  {
    label: "Finished",
    summary:
      "Glass Atlas, my ice cream catalogue and tasting journal with weighted ratings, rankings and preference insights.",
    detail:
      "All seven milestones are done, so now it is mostly about using it, one scoop at a time.",
    href: "/projects/glass-atlas",
  },
  {
    label: "Tinkering",
    summary:
      "Home Assistant, and finding clever ways to connect everyday devices at home.",
    href: "/lab",
  },
  {
    label: "Training",
    summary:
      "Strength training, working towards getting a little stronger and more consistent.",
  },
];
