export const siteUrl = "https://niklasjodin.se";

export const siteName = "Niklas Sjödin";

/** Primary line on the home hero, below the name. */
export const siteHeadline = "Backend engineer";

/** Secondary home hero line, smaller type. */
export const siteTagline = "Curious by default.";

/**
 * Shown as a small badge on the homepage portrait and on About and Contact.
 * Set to `undefined` to hide it.
 */
export const siteAvailability: string | undefined = undefined;

/** Combined line for root OG image subtitle. */
export const siteHeroLine = `${siteHeadline}. ${siteTagline}`;

/** Default meta description for the site (layout, JSON-LD). */
export const siteDescription = `The personal site of ${siteName}. Backend engineer · .NET & integrations. ${siteTagline} Side projects and how to get in touch.`;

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
 * homepage and a greeting on Home and Contact. From 26 December the candles and
 * greeting become a New Year countdown with fireworks, by the visitor's date. Set to `undefined` to take them all
 * down; they also hide themselves after 2 January.
 */
export const siteSeason: "christmas" | undefined = "christmas";

/** The notes feed, as a `<link rel="alternate">` for page metadata. */
export const rssAlternate = {
  "application/rss+xml": [{ url: "/feed.xml", title: `Notes · ${siteName}` }],
};
