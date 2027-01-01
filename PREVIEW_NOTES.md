# Clayton Plastering & Tuckpointing: preview notes

Gathered 9 Nov 2026. Direction A ("The Pattern Book") built the same day.

**Preview handling:** the owner said yes. Sandra Mohan sent the completed website intake on **19 Dec 2026**, so the 30-day deletion rule no longer applies. The site launched on 23 Dec 2026 (see below).

## Launch, 23 Dec 2026 (supersedes the preview notes below)

The site is live at https://www.claytonplasteringandtuckpointing.com (the apex domain redirects to www; the old `clayton-plastering-preview.vercel.app` address 308-redirects there too).

- **Indexing:** production deploys on Vercel are indexed by default (`VERCEL_ENV=production`): meta robots `index, follow`, no `X-Robots-Tag`, robots.txt allows `/` and lists the sitemap. Branch previews and local builds stay noindex. `SITE_INDEXABLE=false` in Vercel turns indexing off again; `NEXT_PUBLIC_SITE_URL` overrides the canonical domain.
- **Removed:** every "Owner to confirm" note (and the component), the preview disclaimer in the footer, "draft" labels on Privacy/Terms/Accessibility (effective 23 Dec 2026), and the line "In the reviews, customers mention Jesse and Matt by name. That's how a family business gets talked about." The old crew photo is captioned as the family's own crew.
- **Still open, now off the site:** the open items listed under the intake below (start year, generations, T. Dalton, old crew photo, Park Royal, raking-light story, Google reviews, Yelp/Instagram links, Jesse's read of the craft and service copy) are no longer shown anywhere. The site names no start year.
- **Quote form (connected 24 Dec 2026):** the domain is verified in Resend (DKIM, SPF TXT/MX and return-path CNAME added in Vercel DNS). A send-only Resend key limited to this domain is in Vercel as `RESEND_API_KEY` (sensitive, production); `QUOTE_TO` = plasteringandtuckpointing@gmail.com; `QUOTE_FROM` = `Clayton Plastering Website <estimates@claytonplasteringandtuckpointing.com>`. Replies go to the customer's email. Without those variables the contact page falls back to text and email buttons. `PORTAL_LEADS_URL` (production) also files each request, without photos, in the client portal's Messages inbox (Website tools key for this site); the portal skips its own email alert when the site's email went out.
- **Still to do after launch:** Google Search Console + sitemap submission, the Google Business Profile website link, 301s from any old-site URLs that had traffic, and matching name/phone/website on Yelp, BBB, Angi, Nextdoor, Thumbtack and Facebook.

## Client intake, 19 Dec 2026 (supersedes the older facts below)

Source: the intake form in the command center, signed off by Sandra. Where it disagrees with the website, Facebook or BBB facts further down, the intake wins.

**What changed on the site**

- Name and line: Clayton Plastering & Tuckpointing, LLC; "6th generation plasterers serving St. Louis".
- Hours: Monday to Friday, 9 am to 3 pm. Closed weekends. No emergency or after-hours calls (was Mon–Sat 8–5).
- Payment: cash, check, Venmo, Cash App, Zelle, plus Visa, Mastercard, American Express and Discover (added 1 Jan 2027 at the owner's request; icons in the footer and on the contact page). PayPal is not listed.
- Insurance: fully insured, with workers' compensation and liability. Guarantee: one year on workmanship. Free estimates, no prices online.
- Texts OK at (314) 726-6359. Email plasteringandtuckpointing@gmail.com.
- Service area, Missouri only: Clayton (63105), Richmond Heights, Kirkwood, Webster Groves and Rock Hill, University City (63130), Lindell and the Forest Park area (63112), Ladue (63124), Chesterfield (63005), Sappington (63126), Affton (63123), South City and Tower Grove (63139), Eureka, Washington, Union. The street address is **not** shown, as the client asked.
- Services: plaster repair and restoration, water-damaged plaster, texture matching, cornices and medallions, architectural detail, historic plaster, tuckpointing, masonry and brickwork, brick laying, hearth repair, stucco, EIFS, waterproofing, caulking, glass block. **Drywall is excluded** (the client asked us not to advertise it). It appears nowhere: copy, alt text, schema or meta. Cement board, stone veneer and the property-manager pitch from the old site were dropped because the intake doesn't list them.
- Competitors named in the intake are never mentioned.
- History: Maurice J. "Moe" Dalton worked for Adams & Williamson Tuckpointing & Plastering, then started Clayton. His children Dennis, Maurice "Patrick", Brian and Tina worked in it. Moe died in 1988 and Dennis led through the '90s and 2000s, working with his son Adam and nephew Jesse. LLC formed 2004. Dennis died in 2012 and Jesse took the lead. Since 2024 it has been run by Jesse Dalton Mohan and his son Michael Maurice Mohan, who joined full time after high school in 2026. All of this is in "The family trade" section, with a milestone grid.
- Craftsmanship: new "How it's done right" section explaining plaster coats, tuckpointing, masonry and stucco/EIFS layers. It's written as standard trade practice, marked for Jesse to check.
- Logos: 01C seal in the footer, contact page and favicon; 06 lockup (rebuilt with the left-handed guy, compact 06c version) in the header.
- New pages: `/gallery` (61 photos in three sections, before/after pairs side by side) and `/contact` (quote form with photo upload). The header has a mobile menu.

**Intake photos** (57 links, all downloaded; 38 used, in `src/assets/intake/`)

- Kept: 1 heritage (the 1973 Adams & Williamson newspaper ad, cropped to the ad), 10 plaster, 17 stucco/EIFS, 3 tuckpointing, 7 masonry. Max 1600px, JPEG q80. HEIC files converted with pillow-heif.
- Edited: #04 house number blurred; #36 address plaque blurred; #53 cropped to remove a street sign and a passer-by; #01 cropped to the ad.
- Dropped, with reason: #51 skim-coat collage (drywall, excluded); #20 collage showing house numbers and a plate; #57 house number; #48 truck lettering says "5th Generation" (conflicts with 6th); #15, #16, #26 a person is the main subject or the job is unclear; #24, #29 people/shop interior; #28 logo only; #17 a bank's branding is the subject; #46, #47 only 320px; #08, #13, #25, #31, #42, #45, #54 duplicates or weaker versions of kept shots.
- Captions use no street names from filenames. Each photo's original filename is logged as `source` in `src/data/projects.ts`.

**Still open (shown on the page as "Owner to confirm")**

1. Start year: the intake says 1970, and also "family owned and operated since 1960s". The 1973 ad shows Moe still at Adams & Williamson that year, which also sits oddly with a 1970 start. The site names no start year until this is settled.
2. Generations: the site counts Michael as the sixth generation (the old site said "5th generation" before he joined). The family needs to confirm, and name the plasterers before Moe if they want them listed.
3. Who "T. Dalton" in the 1973 ad is, if they'd like him named.
4. Yelp page link (the intake says they have Yelp reviews).
5. Google reviews: review count, plus 2–3 reviews to feature (needs a signed-in Google view, or the family can send them).
6. Jesse to read the craft notes, the 8 service pages and the 14 town pages, and correct anything that isn't how Clayton does it.
7. Older items still open: who's in the old crew photo; the Park Royal ballroom details and OK to name the building; the raking-light hallway story; Privacy/Terms/Accessibility drafts for owner review.

**Quote form: needed before launch**

The form at `/contact` posts to `/api/quote`, which emails the request and photos through Resend. Until these environment variables are set in Vercel, it returns "not connected" and the page shows call/text/email buttons instead:

- `RESEND_API_KEY`: a Resend API key
- `QUOTE_TO`: where requests go (plasteringandtuckpointing@gmail.com)
- `QUOTE_FROM`: a sender on a domain verified in Resend (e.g. `estimates@<their domain>`). Needs the launch domain's DNS.

Photos are shrunk in the browser to 1600px JPEGs: 5 at most, 4 MB total. The form has a hidden honeypot field for spam.

## Service and town pages, 19 Dec 2026

22 new pages, built so each one can rank for its own search ("tuckpointing St. Louis", "plaster repair Kirkwood") without reading as a thin copy of the others.

- **8 service pages** at `/services/<slug>`: plaster-repair, ornamental-plaster, historic-plaster-restoration, tuckpointing, masonry-repair, stucco, eifs, waterproofing-caulking. Each has: when to call, what we do, how it's done right (3 steps), real job photos for that service, FAQs, links to all 14 towns and to related services. Plaster repair, historic plaster and stucco also quote a real review, word for word. Copy is in `src/data/servicePages.ts`. **Jesse should read all of it** (TODO(client) at the top of the file).
- **14 town pages** at `/areas/<slug>`, one for every town on the intake. Each covers the housing stock there, what those houses usually need, the 4 services that fit, a facts box (ZIP, county, hours, estimates, insurance, guarantee), photos, and nearby towns. Copy is in `src/data/areas.ts`. The notes about each town (Kirkwood's 1890s station, University City's Delmar Loop, Washington's German settlers and so on) are general public facts, not claims about Clayton's jobs. Webster Groves and Chesterfield show photos from jobs in those towns (the source filenames say so). Every other town page shows work from around St. Louis and says so under the photo.
- **Index pages** `/services` and `/areas` (towns grouped by St. Louis County, City of St. Louis and Franklin County).
- **Links in:** the header now has Services and Areas, the footer lists all 8 services and all 14 towns, the homepage service plates link to their pages, and the homepage town list links to each town page.

**SEO setup**

- Every page has its own title (template `%s | Clayton Plastering`), meta description (all under 165 characters, no duplicates), canonical URL, Open Graph image (the page's hero photo) and one h1.
- Schema (JSON-LD): one `HomeAndConstructionBusiness` for the whole site (phone, email, hours, payment, 14 towns as `areaServed`, offer catalog of the 8 services, Facebook and BBB in `sameAs`; no street address, no price range, no rating). Each service and town page adds a `Service` that points to that business, plus a `BreadcrumbList`.
- `sitemap.xml` lists all 30 pages. `robots.txt` blocks everything while the preview is up.
- Research: Google results for these searches in St. Louis are mostly directories (Angi, HomeAdvisor, BBB, Thumbtack), so a real local business page with its own photos has a fair chance. No keyword tool (Ahrefs, Semrush) was connected, so there are no search volumes yet.

**Launch switch.** Two Vercel environment variables turn indexing on. Nothing else changes in the code:

- `NEXT_PUBLIC_SITE_URL` = the real domain, e.g. `https://www.claytonplasteringandtuckpointing.com` (canonicals, sitemap and schema use it)
- `SITE_INDEXABLE` = `true` (removes the noindex meta tag and the `X-Robots-Tag` header, and robots.txt then allows crawling and lists the sitemap)

Tested locally with both set: robots.txt allows `/` and blocks `/api/`, the meta tag reads `index, follow`, canonicals use the real domain, and Lighthouse SEO scores 100.

**Launch checklist**

1. Confirm the family owns the domain (it's registered at Thryv; Sandra wasn't sure). Point it at Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` and `SITE_INDEXABLE=true` in Vercel, then redeploy.
3. Done 24 Dec 2026: the old site's addresses (/services, /commercial-services, /contact-us, plus common ones like /about-us and /testimonials) redirect permanently to the matching new pages (next.config.ts).
4. Add the site to Google Search Console and submit `/sitemap.xml`.
5. Set the Google Business Profile website link to the new site, and check its categories and service area match the 14 towns.
6. Make the name, phone and website match exactly on Yelp, BBB, Angi, Nextdoor, Thumbtack and Facebook.
7. Send the Yelp and Instagram links so they can go in the schema `sameAs` (TODO(client) in `src/app/layout.tsx`).
8. Ask happy customers for Google reviews, and send 2–3 to feature on the site.
9. Set the Resend variables for the quote form (above).

## Sources checked

| Source | Result | What we took |
|---|---|---|
| claytonplasteringandtuckpointing.com (7 pages) | Loaded | Facts, 56 photos, 5 testimonials (undated, no source) |
| facebook.com/claytonplasteringandtuckpointing | Photos, reels, videos, reviews and contact tabs load without login. The main feed and single photo pages need a login. | 161 photos (square crops, 720–1536px), 9 videos, 3 dated recommendations, contact info, Feb 2025 ballroom post |
| BBB.org profile | Loaded | Legal name, A+ rating, incorporation date, 1-year workmanship policy |
| GuildQuality | Loaded, no review data shown | Old address only |
| Google Business Profile (share.google link from Aaron) | Limited view only. Reviews and count need a sign-in. | 4.4 stars, "Plasterer", Monday hours 8 AM–4 PM. **Still need:** review count and 2–3 reviews (name + date). |
| Instagram | None found | n/a |

## Facts (source, Nov 2026; see the intake above for current facts)

- Legal name: Clayton Plastering & Tuckpointing, LLC (BBB). Incorporated 3/5/2004 (BBB).
- Phone (314) 726-6359 (site, BBB, FB lists it as "Mobile"). Email plasteringandtuckpointing@gmail.com (site, FB).
- Hours: Mon–Sat 8:00–5:00, Sun closed (site).
- Payment: cash, check, Visa, Mastercard, Discover, Amex, PayPal (site icons). BBB says checks.
- BBB rating A+, **not** BBB Accredited, 0 complaints in 3 years (BBB, as of Nov 2026).
- Policy: "We will return and fix our workmanship mistakes for one year." (BBB)
- Family: **6th generation** (from Aaron, Nov 2026; site still says "5th generation"). Family-owned and operated (site).
- People: Jesse Mohan (FB posts; named in reviews), Tina Mohan (FB replies to reviews; a BBB search snippet lists her as President), Matt and Pat (named in reviews), Trevor Quinlisk (FB video caption).
- Notable job: "Park Royal ballroom plaster repair." Posted by Jesse Mohan on 19 Feb 2025, with photos of ornate cornice casting and repair.
- Services (site + BBB): plaster repair and renovation, texture matching, water damage repair, cornice work, medallions, crown and window moldings, niches, stucco, EIFS/Dryvit, tuckpointing, masonry (chimneys, patios, walkways, porches, brick mailboxes), stone veneer, foundation stucco and parging, waterproofing and caulking, drywall, cement board. Residential and commercial (storefronts, offices, churches, municipal buildings). Also works with property managers and condo associations.
- Exclusions: none given.

## Conflicts the owner must settle

- **Address:** BBB has 13032 Lakeridge Dr, St. Louis 63138. Facebook and GuildQuality have 6614 Clayton Rd, St. Louis 63117. Plan: show service area only, no street address.
- **Start year:** BBB says business started 1/1/1970 ("56 years"). The About page says "late 1980's". The home page says "Since 2004". Plan: lead with "6th generation" and leave the year out.
- **Experience:** the site says "80 years of combined experience". This is old copy and the owner needs to confirm it.

## Claims from the current site we will NOT repeat without proof

"St. Louis' Choice", "100% satisfaction guarantee", "renovated thousands of business exteriors", "featured in St. Louis Magazine's top ten homes", "served Habitat for Humanity", "finest materials", "second to none".

Update, 19 Dec 2026: two intake photos the family sent are named for a Habitat for Humanity build ("HabitiatForHumanity.jpg", "Foam is up ofr HabitiatForHumanity.jpg"), so those two captions name it. The rest of this list still stays off the site.

## Reviews (word for word)

Facebook recommendations (FB shows "Not yet rated (4 reviews)"; 3 are readable logged out):
- Leslie E. Weinberg, Oct 28, 2016. Exterior stucco blend.
- Shelley Welsch, Jul 29, 2019. Plastering a 91-year-old home. FB truncates the text; the full text matches the website.
- Thomas Gilliland, Jan 18, 2020. "They do amazing work. Highly recommend"

Website testimonials (no date or source): Leslie W., Shelley W., Dustin M., David D., C.J. J. The site shows two different texts under "David D."; owner to confirm.

## Step 0: reference sites

What makes them good:
1. Each design starts from the owner's real world (classic cars, a butcher case) and uses the client's own video and photos as proof.
2. Every claim is concrete: real prices, real process, real reviews with names. Gaps say "Owner to confirm" instead of being faked.
3. One interaction mirrors how the business actually sells (load picker = pricing by truck size).

What Clayton must not look like:
1. All four references are **warm cream + near-black + red accent** with condensed or grotesque sans display type (Barlow, Bricolage, Big Shoulders). Clayton gets no cream, no black hero and no red accent.
2. Closest reference is Max's (heritage + tradition). Avoid paper texture, a framed dark hero and condensed signage type.
3. Martens is the other risk (contractor + before/after). Avoid the dark video hero, red CTAs and the "Watch the work" reel rhythm.

## Step 1: the business's world

- **The world:** lime plaster and horsehair over wood lath; hawk and trowel; run moulds pulled along wet plaster to make cornices; casts of ornaments; a flashlight held flat to the wall to check a finish (they do this in their own photos); blue painter's tape; scaffolding on Tudor, Spanish-revival and brick St. Louis homes; churches and ballrooms. Their logo green is the trowel man's shirt.
- **How they sell:** the buyer's fear is "will the patch show?" and "will they wreck my house?" Reviews praise blending old stucco with new and spotless cleanup. Quotes start with a call or a photo, then a free estimate.
- **True and special:** six generations of one family in the same trade. Ornamental work almost nobody else in town does (Park Royal ballroom). Texture matching. A 1-year workmanship promise (BBB).

## Compliance flags

- Videos: 5 of 9 have audio tracks (content unknown). Plan: strip audio on all; play muted with no sound option. Then no captions are needed. Add a text summary next to each.
- People: crew faces in some work shots (team, OK with owner sign-off). The sepia crew photo is historical; owner to confirm who's in it.
- House numbers or plates: mailbox shows a "6", and the Kehrs Mill Rd truck photo may show a plate. Skip both. Street names in source filenames don't go in captions.
- Stock: the current site has a GettyImages file. Dropped.
- Logo: 220px raster, too small. Propose a text wordmark in their green.

## Built: what's real vs placeholder (Nov 2026 list; the current list is under "Still open" above)

Every `TODO(client)` in `src/data/` shows on the page as an "Owner to confirm" pencil note:

- Google review count, and 2–3 Google reviews to feature (`reviews.ts`, `business.ts`)
- Owner first name / who prospects ask for (`business.ts`)
- Service area towns (`business.ts`)
- Hours: the site says Mon–Sat 8–5; Google says Monday 8–4 (`business.ts`)
- Street address: BBB and Facebook disagree; not shown (`business.ts`)
- Founding year: 1970 vs late 1980s vs 2004; not shown, "Est. six generations ago" instead (`business.ts`)
- License and insurance details (`business.ts`, `faq.ts`)
- One-year workmanship promise wording, taken from BBB (`business.ts`)
- That (314) 726-6359 accepts texts and photos ("Match my wall", call bar)
- Who's in the old crew photo, and the year (hero, heritage)
- Names and years for generations I–V (heritage)
- Park Royal ballroom job details, and OK to name the building
- Story of the raking-light / scored-stone hallway job
- Privacy, Terms and Accessibility pages: drafts for owner review

## QA (19 Dec 2026, local production build, after the service and town pages)

- axe-core (WCAG 2.2 AA + best practice), all 30 pages in the sitemap × 375px and 1280px: **0 violations**.
- SEO crawl of all 30 pages: every internal link returns 200; one h1 per page; titles 62 characters or fewer; no duplicate titles or descriptions; canonicals correct; JSON-LD parses; no images without alt; no sideways scroll at 320px.
- Keyboard (homepage): 100 tab stops at 1280px and 96 at 375px. All have a visible focus outline and none are hidden. Targets are 44px or more on phones and tablets; from 1024px up the footer link rows are 36px (above the 24px WCAG 2.2 minimum). Short town names like "Ladue" were widened to 44px. Reflow OK at 320px and 640px.
- Footer rebuilt to be compact: brand, contact, services and towns in one row on desktop, two columns on phones. Height went from 1,115px to 574px at 1280 and from 2,623px to 1,434px at 375.
- Lighthouse mobile, preview mode: Performance 94 (/), 96 (/services/tuckpointing), 95 (/areas/kirkwood-mo); Accessibility 100 and Best Practices 100 on all three; CLS 0. SEO 69 only because of the intended noindex. With the launch switch on, SEO is 100.
- Word counts: service pages 517–809, town pages 426–517.

## QA (19 Dec 2026, local production build, after the intake update)

- axe-core (WCAG 2.2 AA + best practice), 6 pages (/, /gallery, /contact, /privacy, /terms, /accessibility) × 375px and 1280px: **0 violations**. One "needs review" on /contact is the form's status-message region, which is empty until the form is sent.
- Keyboard: 52 tab stops at 1280px and 49 at 375px. Every stop has a visible focus outline, none are hidden behind the sticky header or call bar, and all targets are 44px or more.
- Reflow: no sideways scroll at 320px or at 200% zoom (640px). Below 352px the header lockup shrinks and the call button goes icon-only (labelled "Call" for screen readers).
- Header checked at 320, 375, 1024 and 1280px. The mobile menu opens and closes by tap, Escape and outside tap.
- Greps: no drywall, stock-photo hosts, competitor names, street address or "5th generation" anywhere in `src/`.
- `/api/quote` with no keys set returns 503 `not-connected`, as intended.
- One heading outline: one h1 per page, h2 per section, h3/h4 inside.

## QA (9 Nov 2026, local production build)

- axe-core (WCAG 2.2 AA + best practice), 4 pages × 375px and 1280px: 0 violations, 0 needs review
- Lighthouse mobile (3 runs): Performance 90–95, Accessibility 100, Best Practices 100, SEO 66 (only `is-crawlable` fails: that's the noindex, expected)
- Keyboard: 42 tab stops at 1280px and 38 at 375px. All have a visible focus outline, none are hidden behind the sticky header or call bar, and all targets are 44px or more. "Match my wall" works fully by keyboard (arrow keys inside each group).
- Reflow: no sideways scroll at 320px or at 200% zoom (640px)
- Reduced motion: 0 running animations, videos stay paused
- Not run: a VoiceOver pass (no macOS/iOS in this environment). A headings/landmarks outline was checked instead; do a 5-minute VoiceOver check on a phone before sending.
