import type { MetadataRoute } from "next";

import { INDEXABLE, SITE_URL } from "@/data/site";

// Preview: disallow everything. At launch (SITE_INDEXABLE=true): allow everything except the form endpoint,
// and point crawlers at the sitemap.
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
