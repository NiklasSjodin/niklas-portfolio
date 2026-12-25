import type { ProjectImage } from "@/types/project";

/**
 * Lab: smaller experiments that don’t need a full case study.
 *
 * An entry with `sections` gets its own page at `/lab/<slug>`, and its card on
 * `/lab` links there. Entries with `draft: true` are outlines: they show while
 * developing locally (or with SHOW_DRAFTS=true) and are left out of the live
 * site. Replace the summary with what you actually built, then set `draft` to
 * false.
 */

export const labStatuses = ["experiment", "in-progress", "in-use"] as const;

export type LabStatus = (typeof labStatuses)[number];

export const labStatusLabels: Record<LabStatus, string> = {
  experiment: "Experiment",
  "in-progress": "In progress",
  "in-use": "In use",
};

/** A bullet list inside a section. `label` is shown in bold before the text. */
export type LabList = {
  items: { label?: string; text: string }[];
};

/** A titled block on the entry page: paragraphs (strings) and lists, in order. */
export type LabSection = {
  heading: string;
  content: (string | LabList)[];
};

export type LabEntry = {
  /** URL slug. Lowercase kebab-case. Served at `/lab/[slug]` when there are sections. */
  slug: string;
  title: string;
  /** Short topics shown under the title, e.g. ["Home automation", "YAML"]. */
  topics: string[];
  /** One or two sentences: what it is and what it does. */
  summary: string;
  /** Optional search and social description, at most 155 characters. Defaults to `summary`. */
  metaDescription?: string;
  status: LabStatus;
  /**
   * Optional screenshots or mock-ups, shown at the top of the entry page. The
   * first one is also the cover on the Lab card.
   */
  images?: ProjectImage[];
  /** Optional write-up. With sections, the entry gets its own page. */
  sections?: LabSection[];
  draft: boolean;
};

export const labEntries: readonly LabEntry[] = [
  {
    slug: "smarter-lighting",
    title: "Smarter lighting with Home Assistant",
    topics: ["Home automation", "Home Assistant", "YAML", "Smart device integrations"],
    metaDescription:
      "Home Assistant automations that turn selected lights on when it gets dark, using the sun integration and a few extra conditions.",
    summary:
      "Home Assistant automations that turn selected lights on when it gets dark outside. They use the sun integration and a few extra conditions, so the lights come on when they are needed without anyone reaching for a switch.",
    status: "in-use",
    draft: false,
    images: [
      {
        src: "/lab/smarter-lighting/lighting.jpg",
        alt: "Mock-up of a Home Assistant lighting view: two cards at the top, All contacts and Movie night, then light and plug cards grouped by room: living room, kitchen, office, bedroom, hallway and balcony.",
        width: 2400,
        height: 1810,
        caption:
          "A mock-up of the lighting view, recreated with invented device names. Quick actions at the top, then the lights grouped by room.",
      },
    ],
    sections: [
      {
        heading: "The idea",
        content: [
          "I wanted lighting that reacts to what is actually happening, not to a fixed schedule or a switch. Before a light comes on, the automation checks whether it is dark outside and whether a few other conditions are met.",
        ],
      },
      {
        heading: "The implementation",
        content: [
          "Using Home Assistant automations, I combined multiple conditions to control when lighting should activate.",
          "The setup considers:",
          {
            items: [
              { label: "Environmental conditions", text: "Whether it’s dark outside." },
              {
                label: "Time of day",
                text: "Using the sun integration to determine appropriate lighting periods.",
              },
              {
                label: "System conditions",
                text: "Additional predefined conditions that determine when an automation is allowed to run.",
              },
              {
                label: "Device control",
                text: "Activating selected connected lights through smart-home integrations.",
              },
            ],
          },
        ],
      },
      {
        heading: "Technical details",
        content: [
          {
            items: [
              { text: "Home Assistant Green" },
              { text: "YAML automations" },
              { text: "Home Assistant Sun integration" },
              { text: "Conditional automation logic" },
              { text: "Smart plugs and connected lighting" },
              { text: "Entity-based device control" },
            ],
          },
        ],
      },
      {
        heading: "The interesting part",
        content: [
          "Switching a light on is the easy part. The work is in the conditions, and they can be wrong without anything looking broken.",
          "One of mine was meant to hold from dusk until sunrise, but only said “after sunset”. In Home Assistant, that on its own stops being true at midnight. Adding “before sunrise” to the same condition makes it cover the whole night.",
          "Keeping the conditions separate from the actions made that a one-line fix.",
        ],
      },
      {
        heading: "The result",
        content: [
          "Selected lights come on by themselves when it gets dark, and the automations stay easy to read and change.",
        ],
      },
    ],
  },
  {
    slug: "home-assistant-dashboard",
    title: "Building a smarter Home Assistant dashboard",
    topics: ["Home automation", "Home Assistant", "Mushroom", "browser_mod"],
    metaDescription:
      "A Home Assistant dashboard built with Mushroom cards and browser_mod: compact everyday controls up front, popups for the details.",
    summary:
      "A Home Assistant dashboard built with Mushroom cards and browser_mod. The controls I use every day are compact and up front, and everything else opens in a popup, so the main view stays uncluttered.",
    status: "in-use",
    draft: false,
    images: [
      {
        src: "/lab/home-assistant-dashboard/dashboard.jpg",
        alt: "Mock-up of a Home Assistant dashboard: eight cards for Lighting, House, Climate, Media, Network, Security, Cleaning and System; a room overview with a room picker showing lights, power, temperature and a warning; an Auto lighting chip; now playing on a speaker; TV status; a recommended playlist; and four camera feeds.",
        width: 2400,
        height: 1424,
        caption:
          "A mock-up of the dashboard, recreated with invented names and values. Area cards at the top, a room overview with a room picker, then media and cameras.",
      },
    ],
    sections: [
      {
        heading: "The idea",
        content: [
          "Home Assistant offers extensive control over connected devices, but having access to every entity doesn’t necessarily make the interface easy to use.",
          "I wanted a dashboard that prioritises frequently used controls while keeping additional functionality accessible without overwhelming the main interface.",
          "Everyday things should be quick, without losing what makes Home Assistant flexible.",
        ],
      },
      {
        heading: "The implementation",
        content: [
          "I’ve been using Mushroom components to create compact and consistent controls for household lighting.",
          "One example is combining Mushroom light chips with browser_mod to provide quick access to controls and more detailed interactions through popups.",
          "This creates two levels of interaction:",
          {
            items: [
              {
                label: "Quick controls",
                text: "Compact lighting controls that are accessible directly from the dashboard.",
              },
              {
                label: "Detailed controls",
                text: "Contextual popups that provide additional device controls without navigating away from the current view.",
              },
            ],
          },
          "The dashboard uses Home Assistant entities to connect the interface with devices from different smart-home integrations.",
        ],
      },
      {
        heading: "Technical details",
        content: [
          {
            items: [
              { text: "Home Assistant Green" },
              { text: "Mushroom cards and chips" },
              { text: "browser_mod" },
              { text: "Home Assistant entities" },
              { text: "YAML dashboard configuration" },
              { text: "Smart-home integrations" },
            ],
          },
        ],
      },
      {
        heading: "The interesting part",
        content: [
          "The challenge is finding the right balance between functionality and simplicity.",
          "Home Assistant exposes a large amount of information and control, but not everything deserves a permanent place on the dashboard.",
          "By combining compact controls with contextual popups, the interface stays relatively minimal while still providing access to more detailed functionality.",
        ],
      },
      {
        heading: "The result",
        content: [
          "A cleaner dashboard: the controls I use most sit right on it, and the details are one popup away.",
        ],
      },
    ],
  },
  {
    slug: "self-hosted-infrastructure",
    title: "Self-hosted infrastructure",
    topics: ["Linux", "Docker", "Networking"],
    summary: "Draft: what runs at home, on what hardware, and how it is reached.",
    status: "experiment",
    draft: true,
  },
  {
    slug: "personal-automations",
    title: "Personal automations",
    topics: ["APIs", "Scripting"],
    summary: "Draft: a script or small service that saves you time, and which APIs it talks to.",
    status: "experiment",
    draft: true,
  },
  {
    slug: "developer-utilities",
    title: "Small developer utilities",
    topics: ["Problem-solving"],
    summary: "Draft: a small tool you built to fix an everyday annoyance at the keyboard.",
    status: "experiment",
    draft: true,
  },
  {
    slug: "hardware-experiments",
    title: "Hardware experiments",
    topics: ["Software/hardware integration"],
    summary: "Draft: a board, a sensor or a gadget, and what the software does with it.",
    status: "experiment",
    draft: true,
  },
];
