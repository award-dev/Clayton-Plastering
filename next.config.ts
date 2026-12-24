import type { NextConfig } from "next";

// Non-production builds must never be indexed. The header covers every route and file,
// including images and video, on top of the meta tag and robots.txt. Same rule as src/data/site.ts.
const INDEXABLE =
  process.env.SITE_INDEXABLE === "true" || (process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXABLE !== "false");

// The old Vercel address sends visitors (and search engines) to the real domain.
const OLD_HOST = "clayton-plastering-preview.vercel.app";
const LIVE = "https://www.claytonplasteringandtuckpointing.com";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 480, 640, 768, 960, 1280, 1600],
    imageSizes: [96, 160, 240, 320],
    qualities: [70, 75, 80],
  },
  async redirects() {
    // Addresses from the family's previous website (Google still lists /services, /commercial-services
    // and /contact-us), plus the usual guesses, sent to the closest new page so search history carries over.
    const OLD_PAGES: [string, string][] = [
      ["/contact-us", "/contact"],
      ["/commercial-services", "/services/eifs"],
      ["/residential-services", "/services"],
      ["/about", "/#family"],
      ["/about-us", "/#family"],
      ["/testimonials", "/#reviews"],
      ["/reviews", "/#reviews"],
      ["/faq", "/#faq"],
      ["/photo-gallery", "/gallery"],
      ["/photos", "/gallery"],
      ["/our-work", "/gallery"],
      ["/projects", "/gallery"],
      ["/service-area", "/areas"],
      ["/service-areas", "/areas"],
      ["/plastering", "/services/plaster-repair"],
      ["/tuckpointing", "/services/tuckpointing"],
      ["/stucco", "/services/stucco"],
      ["/eifs", "/services/eifs"],
      ["/home", "/"],
      ["/index.html", "/"],
    ];
    return [
      { source: "/:path*", has: [{ type: "host", value: OLD_HOST }], destination: `${LIVE}/:path*`, permanent: true },
      ...OLD_PAGES.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          ...(INDEXABLE ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]),
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
