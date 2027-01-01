// Site-wide settings.
//   NEXT_PUBLIC_SITE_URL  overrides the canonical domain (default: the live www domain).
//   SITE_INDEXABLE        "true" forces indexing on, "false" forces it off.
// By default, production deploys on Vercel are indexed and everything else (branch previews,
// local builds) is kept out of search engines.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.claytonplasteringandtuckpointing.com").replace(/\/$/, "");

export const INDEXABLE =
  process.env.SITE_INDEXABLE === "true" || (process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXABLE !== "false");

/** True once the quote form's email settings are in place (see src/app/api/quote/route.ts). */
export const FORM_CONNECTED = Boolean(process.env.RESEND_API_KEY && process.env.QUOTE_TO && process.env.QUOTE_FROM);

/** The one business entity every page's structured data points back to. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/** Date the page content was last reviewed, for the sitemap. */
export const CONTENT_UPDATED = "2026-12-23";

export const absolute = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Google Tag Manager container (analytics). Loaded on the live site only, after the page is interactive. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-TP88S2Z2";
