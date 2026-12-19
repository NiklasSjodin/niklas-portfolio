/** Statuses a project may use. Samples should be `experiment` or `in-progress`. */
export const projectStatuses = ["experiment", "in-progress", "completed"] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

export const projectStatusLabels: Record<ProjectStatus, string> = {
  experiment: "Experiment",
  "in-progress": "In progress",
  completed: "Completed",
};

/** Where a project was built: in a job, or in my own time. */
export const projectContexts = ["work", "personal"] as const;

export type ProjectContext = (typeof projectContexts)[number];

export const projectContextLabels: Record<ProjectContext, string> = {
  work: "Work",
  personal: "Personal",
};

/**
 * The colour band a project sits on, on the homepage. Each colour comes from
 * the project's own screenshots; the values live in `globals.css`.
 */
export const projectBands = ["plum", "forest", "linen", "pistachio"] as const;

export type ProjectBand = (typeof projectBands)[number];

/** Bands light enough to need dark text. */
export const lightProjectBands: readonly ProjectBand[] = ["linen", "pistachio"];

/** Optional external links. Omit a field, or the whole object, when it does not exist. */
export type ProjectLinks = {
  github?: string;
  demo?: string;
};

/** A screenshot stored in `public/`, e.g. `/projects/glass-atlas/catalog.jpg`. */
export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

/** A titled block of prose on the project page, e.g. "What it does". */
export type ProjectSection = {
  heading: string;
  /** Plain text. Separate paragraphs with a blank line. */
  body: string;
  /** Optional screenshot shown under this section's text. */
  image?: ProjectImage;
};

export type Project = {
  /** URL slug. Lowercase kebab-case. Served at `/projects/[slug]`. */
  slug: string;
  title: string;
  /** Short line for cards and related-project rows. */
  summary: string;
  /** Unique description for the detail page and for search/social previews. */
  description: string;
  /**
   * Optional shorter description for search and social previews, at most 155
   * characters, so it is not cut off. Defaults to `description`.
   */
  metaDescription?: string;
  status: ProjectStatus;
  /** Built at work or in my own time. Shown on cards and in the facts box. */
  context: ProjectContext;
  /** The year the project was built, or started if it spans several. */
  year: number;
  /** Optional: what I did on it, e.g. "Idea, design and development". */
  role?: string;
  /** Optional: the result, e.g. who uses it. Keep it factual. */
  outcome?: string;
  /** Topic tags, used to relate notes and projects. */
  tags: string[];
  /** Main technologies, by display name, e.g. ["Next.js", "PostgreSQL"]. Shown as chips. */
  stack: string[];
  /** Optional write-up shown on the project page, in order. */
  sections?: ProjectSection[];
  /**
   * Optional screenshots shown at the top of the project page, in order.
   * The first one is also the cover image on project cards.
   */
  images?: ProjectImage[];
  /**
   * Optional card cover, when the top of the first screenshot is not the
   * most telling part. Cropped to 16:10 from the top; defaults to `images[0]`.
   */
  cover?: ProjectImage;
  /**
   * Prompts for sections that still need real content. Rendered as a
   * "still to write" list. Remove once the write-up is real.
   */
  outline?: string[];
  /**
   * `true` marks a placeholder entry: it shows a Sample label and is kept
   * out of search results. Set to `false` when the entry describes real work.
   */
  sample: boolean;
  links?: ProjectLinks;
  /**
   * Optional line on why the project fits the Christmas season. Shown with an
   * "In season" badge only while `siteSeason` in `src/lib/site.ts` is on.
   */
  seasonal?: string;
  /** Optional colour band on the homepage; without one the project sits on the page background. */
  band?: ProjectBand;
};
