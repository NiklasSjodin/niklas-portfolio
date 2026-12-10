/**
 * Lab: smaller experiments that don't need a full case study.
 *
 * Entries with `draft: true` are outlines: they show while developing locally
 * (or with SHOW_DRAFTS=true) and are left out of the live site. Replace the
 * summary with what you actually built, then set `draft` to false.
 */
export type LabEntry = {
  title: string;
  /** What the experiment shows, in a few words, e.g. "Automation and integrations". */
  demonstrates: string;
  /** One or two sentences about what it is and what it does. */
  summary: string;
  /** Optional technologies, by display name. */
  stack?: string[];
  /** Optional link: a repository, a note or a project page. */
  href?: string;
  draft: boolean;
};

export const labEntries: readonly LabEntry[] = [
  {
    title: "Home Assistant",
    demonstrates: "Automation and integrations",
    summary:
      "Draft: which devices and services are connected, and one automation you are happy with.",
    stack: ["Home Assistant"],
    draft: true,
  },
  {
    title: "Self-hosted infrastructure",
    demonstrates: "Linux, Docker, networking",
    summary: "Draft: what runs at home, on what hardware, and how it is reached.",
    stack: ["Linux", "Docker"],
    draft: true,
  },
  {
    title: "Personal automations",
    demonstrates: "APIs and scripting",
    summary: "Draft: a script or small service that saves you time, and which APIs it talks to.",
    draft: true,
  },
  {
    title: "Small developer utilities",
    demonstrates: "Problem-solving",
    summary: "Draft: a small tool you built to fix an everyday annoyance at the keyboard.",
    draft: true,
  },
  {
    title: "Hardware experiments",
    demonstrates: "Software/hardware integration",
    summary: "Draft: a board, a sensor or a gadget, and what the software does with it.",
    draft: true,
  },
];
