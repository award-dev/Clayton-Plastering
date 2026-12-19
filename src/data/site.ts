// Site-wide settings that change at launch. Set these in Vercel when the site goes live:
//   NEXT_PUBLIC_SITE_URL = https://www.claytonplasteringandtuckpointing.com   (the domain the family owns)
//   SITE_INDEXABLE       = true                                               (turns off noindex, opens robots.txt)
// Until then the preview stays out of search engines on every route.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://clayton-plastering-preview.vercel.app").replace(/\/$/, "");

export const INDEXABLE = process.env.SITE_INDEXABLE === "true";

/** The one business entity every page's structured data points back to. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/** Date the page content was last reviewed, for the sitemap. */
export const CONTENT_UPDATED = "2026-12-19";

export const absolute = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
