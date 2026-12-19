import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingCta } from "@/components/ClosingCta";
import { Confirm } from "@/components/Confirm";
import { CorniceRule } from "@/components/CorniceRule";
import { GalleryFigure, isPair, PhotoColumns } from "@/components/GalleryFigure";
import { HeroCtas } from "@/components/HeroCtas";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { areaHref, areaPlaces, areas } from "@/data/areas";
import { business } from "@/data/business";
import { reviews } from "@/data/reviews";
import { serviceHref, servicePageBySlug, servicePages, type ServicePage } from "@/data/servicePages";
import { absolute, BUSINESS_ID } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

const heroPhoto = (s: ServicePage) => (isPair(s.hero) ? s.hero.pair[1] : s.hero);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = servicePageBySlug((await params).slug);
  if (!s) return {};
  const img = heroPhoto(s);
  const images = [{ url: img.src.src, width: img.src.width, height: img.src.height, alt: img.alt }];
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: serviceHref(s.slug) },
    openGraph: { type: "website", siteName: business.name, url: serviceHref(s.slug), title: s.metaTitle, description: s.metaDescription, images },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription, images: [img.src.src] },
  };
}

export default async function ServicePageView({ params }: { params: Promise<{ slug: string }> }) {
  const s = servicePageBySlug((await params).slug);
  if (!s) notFound();

  const href = serviceHref(s.slug);
  const review = s.review ? reviews.find((r) => r.name === s.review!.name) : undefined;
  if (review && s.review && !review.text.includes(s.review.pull)) throw new Error(`Pull quote for ${s.slug} is not in the review text`);
  const related = s.related.map((r) => servicePageBySlug(r)!).filter(Boolean);
  const img = heroPhoto(s);

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="page-title" className="relative overflow-hidden">
          <CorniceRule run="load" />
          <div className="wrap grid gap-10 pb-14 pt-4 sm:pt-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-20">
            <div className="lg:col-span-6">
              <Breadcrumbs trail={[{ name: "Services", href: "/services" }, { name: s.name, href }]} />
              <p className="kicker mt-4 text-sage-ink">{s.kicker}</p>
              <h1 id="page-title" className="mt-3 text-[2.375rem] font-semibold leading-[1.05] xs:text-[2.875rem] sm:text-[3.5rem]">
                {s.h1[0]} <em className="font-medium text-green">{s.h1[1]}</em>
              </h1>
              <p className="mt-5 max-w-xl text-[1.0625rem] sm:text-[1.1875rem]">{s.intro}</p>
              <HeroCtas textBody={`Hi Clayton Plastering, I'd like an estimate for ${s.name.toLowerCase()}. Photo attached.`} />
            </div>
            <div className="lg:col-span-6">
              <GalleryFigure item={s.hero} priority cropOnPhones sizes="(min-width: 1024px) 46vw, 92vw" />
            </div>
          </div>
        </section>

        <div className="bg-lime-deep py-14 sm:py-20">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
            <section aria-labelledby="signs-title" className="lg:col-span-5">
              <p className="kicker text-sage-ink">Signs to look for</p>
              <h2 id="signs-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                When to <em className="font-medium text-green">call.</em>
              </h2>
              <ul className="mt-6 space-y-3 text-[1.0625rem]">
                {s.signs.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-sage-ink" />
                    {x}
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="work-title" className="lg:col-span-7">
              <p className="kicker text-sage-ink">What&rsquo;s included</p>
              <h2 id="work-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                What we <em className="font-medium text-green">do.</em>
              </h2>
              <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {s.work.map((w) => (
                  <div key={w.name} className="border-t border-rule pt-3">
                    <dt className="font-display text-xl font-semibold">{w.name}</dt>
                    <dd className="mt-1 text-[1rem] text-ink">{w.body}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <section aria-labelledby="how-title" className="py-14 sm:py-20">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="kicker text-sage-ink">The craft</p>
              <h2 id="how-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                How it&rsquo;s <em className="font-medium text-green">done right.</em>
              </h2>
              <blockquote className="mt-6 border-l-2 border-sage pl-5 font-display text-xl italic leading-snug text-sage-ink">{s.why}</blockquote>
            </div>
            <div className="lg:col-span-7">
              <ol className="space-y-5">
                {s.process.map((p, i) => (
                  <li key={p.name} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-rule pt-4">
                    <span className="plate-no text-3xl leading-none" aria-hidden="true">
                      {i + 1}.
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold sm:text-2xl">
                        <span className="sr-only">Step {i + 1}: </span>
                        {p.name}
                      </h3>
                      <p className="mt-1 text-[1.0625rem]">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Confirm className="mt-6">Jesse to read this page over and correct anything that isn&rsquo;t how Clayton does it</Confirm>
            </div>
          </div>
        </section>

        <section aria-labelledby="photos-title" className="bg-lime-deep py-14 sm:py-20">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="kicker text-sage-ink">From the job book</p>
                <h2 id="photos-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                  {s.name} <em className="font-medium text-green">jobs.</em>
                </h2>
              </div>
              <Link href="/gallery" className="btn btn-ghost min-h-11 text-[0.9375rem]">
                See the whole gallery
                <ArrowIcon />
              </Link>
            </div>
            <div className="mt-10">
              <PhotoColumns items={s.photos.filter((p) => isPair(p) || p.source !== img.source)} />
            </div>
          </div>
        </section>

        {review && s.review && (
          <section aria-labelledby="review-title" className="py-14 sm:py-20">
            <div className="wrap max-w-4xl">
              <h2 id="review-title" className="kicker text-sage-ink">
                What a customer wrote
              </h2>
              <figure className="mt-5">
                <blockquote>
                  <p className="font-display text-3xl italic leading-tight text-green sm:text-4xl">&ldquo;{s.review.pull}&rdquo;</p>
                  <p className="mt-6 text-[1.0625rem] text-ink">{review.text}</p>
                </blockquote>
                <figcaption className="mt-4 text-[0.9375rem] text-muted">
                  {review.name}, {review.dateLabel}, on{" "}
                  <a href={review.url} target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center">
                    {review.source}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </figcaption>
              </figure>
            </div>
          </section>
        )}

        <section aria-labelledby="faq-title" className={`py-14 sm:py-20 ${review ? "bg-lime-deep" : ""}`}>
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker text-sage-ink">Straight answers</p>
              <h2 id="faq-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                Questions about <em className="font-medium text-green">{s.name.toLowerCase().startsWith("eifs") ? "EIFS" : s.name.toLowerCase()}.</em>
              </h2>
            </div>
            <div className="lg:col-span-8">
              {s.faqs.map((f) => (
                <details key={f.q} className="group border-b border-rule first:border-t">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-xl font-semibold sm:text-2xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center border border-sage-ink text-sage-ink transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-10 text-[1.0625rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="where-title" className={`py-14 sm:py-20 ${review ? "" : "bg-lime-deep"}`}>
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="kicker text-sage-ink">Service area</p>
              <h2 id="where-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                Where we <em className="font-medium text-green">work.</em>
              </h2>
              <p className="mt-4 max-w-xl text-[1.0625rem]">
                {business.serviceArea}, for homes and businesses. Missouri only. Pick your town to see what we do there.
              </p>
              <ul className="mt-6 grid gap-x-6 xs:grid-cols-2">
                {areas.map((a) => (
                  <li key={a.slug}>
                    <Link href={areaHref(a.slug)} className="link inline-flex min-h-11 min-w-11 items-center text-[1.0625rem]">
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <h2 className="kicker text-sage-ink">Related services</h2>
              <ul className="mt-4 space-y-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={serviceHref(r.slug)} className="group block border-t border-rule pt-3 hover:text-green">
                      <span className="flex items-center gap-2 font-display text-xl font-semibold underline decoration-rule underline-offset-4 group-hover:decoration-green">
                        {r.name}
                        <ArrowIcon />
                      </span>
                      <span className="mt-1 block text-[1rem] text-muted">{r.summary}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services" className="link inline-flex min-h-11 items-center font-semibold">
                    All services
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <ClosingCta />
      </main>
      <SiteFooter />
      <MobileCallBar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${absolute(href)}#service`,
          name: `${s.name} in St. Louis, MO`,
          serviceType: s.name,
          description: s.metaDescription,
          url: absolute(href),
          image: absolute(img.src.src),
          provider: { "@id": BUSINESS_ID },
          areaServed: areas.flatMap(areaPlaces),
        }}
      />
    </>
  );
}
