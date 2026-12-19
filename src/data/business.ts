// Everything the page says about the business lives here.
// Facts carry their source. Unknowns are marked TODO(client) and render as "Owner to confirm".
// First gathered November 2026 from the website, BBB, Facebook and Google.
// Updated 19 December 2026 from the client's intake form (filled in by Sandra Mohan). Where the intake and the
// older sources disagree, the intake wins.

export const AS_OF = "December 2026";

export const business = {
  name: "Clayton Plastering & Tuckpointing",
  shortName: "Clayton Plastering",
  // Source: intake ("the way it should appear on the site"). Also on BBB.
  legalName: "Clayton Plastering & Tuckpointing, LLC",
  // Source: intake tagline, "6th Generation plasterers serving St. Louis".
  brandLine: "6th generation plasterers serving St. Louis",
  generation: 6,
  // Source: intake.
  phone: "(314) 726-6359",
  phoneE164: "+13147266359",
  // Source: intake.
  email: "plasteringandtuckpointing@gmail.com",
  // Source: website. Used only for schema and links, never as the preview's own address.
  currentWebsite: "https://www.claytonplasteringandtuckpointing.com",
  city: "St. Louis",
  region: "MO",
  // Source: intake. Service-area business: the street address is never shown.
  address: null as string | null,
  serviceAreaOnly: true,
  serviceArea: "St. Louis and the surrounding area",
  serviceAreaConfirmed: true,
  // Source: intake, in the order given. ZIPs are the ones the client listed. Each town has a page at /areas/<slug>.
  serviceTowns: [
    { name: "Clayton", zip: "63105", slug: "clayton-mo" },
    { name: "Richmond Heights", slug: "richmond-heights-mo" },
    { name: "Kirkwood", slug: "kirkwood-mo" },
    { name: "Webster Groves and Rock Hill", slug: "webster-groves-rock-hill-mo" },
    { name: "University City", zip: "63130", slug: "university-city-mo" },
    { name: "Lindell and the Forest Park area", zip: "63112", slug: "forest-park-lindell" },
    { name: "Ladue", zip: "63124", slug: "ladue-mo" },
    { name: "Chesterfield", zip: "63005", slug: "chesterfield-mo" },
    { name: "Sappington", zip: "63126", slug: "sappington-mo" },
    { name: "Affton", zip: "63123", slug: "affton-mo" },
    { name: "South City and Tower Grove", zip: "63139", slug: "south-city-tower-grove" },
    { name: "Eureka", slug: "eureka-mo" },
    { name: "Washington", slug: "washington-mo" },
    { name: "Union", slug: "union-mo" },
  ],
  // Source: intake ("Anywhere you don't go? out of state").
  missouriOnly: true,
  // Source: intake ("What year did you start? 1970"). The intake's story also says "family owned and operated since 1960s".
  // TODO(client): which should the site say? Until then the copy names no start year.
  foundedYear: null as number | null,
  // Source: intake.
  llcYear: 2004,
  // Source: intake. Jesse and his son Michael have run the business since 2024.
  owners: ["Jesse Dalton Mohan", "Michael Maurice Mohan"],
  ownerFirstName: "Jesse",
  // Source: intake. Weekdays only, no emergency or after-hours service.
  hours: [
    { days: "Monday–Friday", open: "9:00 am", close: "3:00 pm", schema: "Mo-Fr 09:00-15:00" },
    { days: "Saturday–Sunday", open: null, close: null, schema: null },
  ],
  hoursShort: "Monday to Friday, 9 am to 3 pm",
  hoursConfirmed: true,
  emergencyService: false,
  // Source: intake.
  payment: ["Cash", "Check", "Venmo", "Cash App", "Zelle"],
  // Source: intake ("No prices, ask for a quote"; free estimates: yes).
  freeEstimates: true,
  // Source: intake ("1 year workmanship guarantee").
  workmanshipPromise: "Our workmanship is guaranteed for one year.",
  workmanshipPromiseConfirmed: true,
  // Source: intake ("Fully insured workman's comp and liabilities insurance"). No license details were given, so the site doesn't say "licensed".
  insurance: "Fully insured, with workers' compensation and liability insurance.",
  // Source: intake.
  textsOk: true,
  // Source: intake ("Who's your ideal customer?").
  customers: ["Homeowners", "Businesses"],
  ratings: {
    // Source: Google Maps limited view, Nov 2026. Review count was not visible without signing in.
    google: { value: 4.4, count: null as number | null, asOf: "November 2026", url: "https://share.google/e2nSzaMHCpdNbvRpU" },
    // Source: BBB.org. Rating only. The business is NOT BBB Accredited, so we never imply it.
    bbb: {
      grade: "A+",
      asOf: "November 2026",
      url: "https://www.bbb.org/us/mo/saint-louis/profile/plastering-contractors/clayton-plastering-tuckpointing-0734-310012946",
    },
    // Source: Facebook reviews tab: "Not yet rated (4 reviews)".
    facebook: {
      count: 4,
      asOf: "November 2026",
      url: "https://www.facebook.com/claytonplasteringandtuckpointing/reviews",
    },
  },
  links: {
    facebook: "https://www.facebook.com/claytonplasteringandtuckpointing",
    google: "https://share.google/e2nSzaMHCpdNbvRpU",
    // TODO(client): the intake lists Yelp reviews. Send the Yelp page link.
    yelp: null as string | null,
  },
} as const;

export const telHref = `tel:${business.phoneE164}`;
export const mailHref = `mailto:${business.email}`;

/** Cross-platform SMS link (iOS and Android both accept "?&body="). */
export function smsHref(body?: string) {
  return body ? `sms:${business.phoneE164}?&body=${encodeURIComponent(body)}` : `sms:${business.phoneE164}`;
}

export const TEXT_A_PHOTO = "Hi Clayton Plastering, I have a wall that needs a look. Photo attached.";

export const preview = {
  studio: "Elward Digital Co. LLC",
  year: 2026,
  disclaimer:
    "Concept preview by Elward Digital Co. LLC, made for review by Clayton Plastering & Tuckpointing. Not the official Clayton Plastering & Tuckpointing website. Photos and clips are Clayton Plastering & Tuckpointing's own, from their website, Facebook page and the photos the family sent in, and will be removed on request. Reviews are quoted exactly as posted on Facebook.",
};
