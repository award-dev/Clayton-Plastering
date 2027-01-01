import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";

import { areaPlaces, areas } from "@/data/areas";
import { business } from "@/data/business";
import { servicePages, serviceHref } from "@/data/servicePages";
import { absolute, BUSINESS_ID, GTM_ID, INDEXABLE, SITE_URL } from "@/data/site";

import "./globals.css";

// Fonts are self-hosted (OFL, via Fontsource), subset to the characters on the site.
// Nothing is loaded from Google's servers. See CREDITS.md.
// Display face: Libre Caslon Text. Caslon is the type of old builders' pattern books, and the Text cut
// has sturdy strokes that stay readable from captions up to the hero.
const caslon = localFont({
  src: [
    { path: "../fonts/libre-caslon-text-latin-400-normal.sub.woff2", style: "normal", weight: "400" },
    { path: "../fonts/libre-caslon-text-latin-700-normal.sub.woff2", style: "normal", weight: "700" },
    { path: "../fonts/libre-caslon-text-latin-400-italic.sub.woff2", style: "italic", weight: "400" },
  ],
  variable: "--font-caslon",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

const instrument = localFont({
  src: [{ path: "../fonts/instrument-sans-latin-wght-normal.sub.woff2", style: "normal", weight: "400 700" }],
  variable: "--font-instrument",
  display: "swap",
  fallback: ["Helvetica Neue", "Helvetica", "sans-serif"],
});

const title = "Plastering & Tuckpointing in St. Louis | Clayton Plastering";
const description =
  "Sixth-generation family plasterers in St. Louis: plaster repair, cornices, tuckpointing, masonry, stucco and EIFS. Fully insured. Free estimates: (314) 726-6359.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Inner pages set only their own part; the brand is added here. Keep page parts under ~38 characters.
  title: { default: title, template: "%s | Clayton Plastering" },
  description,
  // Non-production builds: never indexed, followed or archived (also sent as X-Robots-Tag and in robots.txt).
  // At launch, SITE_INDEXABLE=true switches all three. See src/data/site.ts.
  robots: INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
    : { index: false, follow: false, noarchive: true, nocache: true, googleBot: { index: false, follow: false, noarchive: true } },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: business.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Restored ornamental plaster cornice beside the words Six generations of St. Louis plaster" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#eef0ea",
  width: "device-width",
  initialScale: 1,
};

// The one business entity. Service and town pages point back to it by @id.
// TODO(client): add the Yelp and Instagram page links to sameAs once we have them (the intake lists both).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: business.name,
  legalName: business.legalName,
  url: SITE_URL,
  telephone: business.phoneE164,
  email: business.email,
  image: `${SITE_URL}/og.jpg`,
  slogan: business.brandLine,
  logo: `${SITE_URL}/icon.png`,
  areaServed: areas.flatMap(areaPlaces),
  openingHours: business.hours.map((h) => h.schema).filter(Boolean),
  paymentAccepted: business.payment.join(", "),
  founder: { "@type": "Person", name: 'Maurice J. "Moe" Dalton' },
  employee: business.owners.map((name) => ({ "@type": "Person", name })),
  sameAs: [business.links.facebook, business.ratings.bbb.url, business.links.yelp].filter(Boolean),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Plastering, masonry and stucco services",
    itemListElement: servicePages.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: absolute(serviceHref(s.slug)) } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${caslon.variable} ${instrument.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-green focus:px-4 focus:py-3 focus:font-semibold focus:text-lime"
        >
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {INDEXABLE && GTM_ID && (
          // Google Tag Manager. afterInteractive: it loads once the page is already usable, so it never delays it.
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
