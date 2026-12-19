export const siteUrl = "https://niklasjodin.se";

export const siteName = "Niklas Sjödin";

/** Primary line on the home hero, below the name. */
export const siteHeadline = "Backend engineer";

/** One line on what I do, for the share image and meta description. */
export const siteTagline = "I build .NET integrations that fail loudly and are boring to operate.";

/**
 * Shown in the homepage facts row ("Open to") and on About and Contact,
 * e.g. "Not looking, happy to chat". Set to `undefined` to hide it.
 */
export const siteAvailability: string | undefined = undefined;

/**
 * Where I'm based, shown in the homepage facts row ("Based in"),
 * e.g. "Stockholm, Sweden". Set to `undefined` to hide it.
 */
export const siteLocation: string | undefined = undefined;

/** Combined line for root OG image subtitle. */
export const siteHeroLine = `${siteHeadline}. ${siteTagline}`;

/** Default meta description for the site (layout, JSON-LD). */
export const siteDescription = `The personal site of ${siteName}, a backend engineer who builds .NET integrations. Selected work, side projects and how to get in touch.`;

export const siteContact: {
  /** Shown on the Contact page when set. */
  email?: string;
  linkedin: string;
  github: string;
} = {
  email: "niklassjodin@hotmail.com",
  linkedin: "https://www.linkedin.com/in/niklas-sj%C3%B6din-626438b9",
  github: "https://github.com/NiklasSjodin",
};

/** The email address split at the @, for `EmailLink`. Undefined when there is none. */
export const siteEmail = siteContact.email
  ? {
      user: siteContact.email.slice(0, siteContact.email.lastIndexOf("@")),
      domain: siteContact.email.slice(siteContact.email.lastIndexOf("@") + 1),
    }
  : undefined;


/**
 * Seasonal decorations: hero snow with a header toggle, Advent candles on the
 * homepage and a greeting in the footer. Set to `undefined` to take them all
 * down, e.g. after Tjugondag Knut (13 January).
 */
export const siteSeason: "christmas" | undefined = "christmas";

/** The notes feed, as a `<link rel="alternate">` for page metadata. */
export const rssAlternate = {
  "application/rss+xml": [{ url: "/feed.xml", title: `Notes · ${siteName}` }],
};
