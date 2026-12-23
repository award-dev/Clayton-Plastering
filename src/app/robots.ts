import type { MetadataRoute } from "next";

import { INDEXABLE, SITE_URL } from "@/data/site";

// Non-production builds: disallow everything. Production (see src/data/site.ts): allow everything except the form endpoint,
// and point crawlers at the sitemap.
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
