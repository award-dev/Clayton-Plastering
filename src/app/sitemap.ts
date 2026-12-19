import type { MetadataRoute } from "next";

import { areaHref, areas } from "@/data/areas";
import { serviceHref, servicePages } from "@/data/servicePages";
import { absolute, CONTENT_UPDATED } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_UPDATED);
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: absolute(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1),
    page("/services", 0.9),
    ...servicePages.map((s) => page(serviceHref(s.slug), 0.9)),
    page("/areas", 0.8),
    ...areas.map((a) => page(areaHref(a.slug), 0.8)),
    page("/gallery", 0.7),
    page("/contact", 0.7),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
    page("/accessibility", 0.2, "yearly"),
  ];
}
