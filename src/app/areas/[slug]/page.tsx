import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingCta } from "@/components/ClosingCta";
import { CorniceRule } from "@/components/CorniceRule";
import { GalleryFigure, PhotoColumns } from "@/components/GalleryFigure";
import { HeroCtas } from "@/components/HeroCtas";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { areaBySlug, areaHref, areaPlaces, areas, type Area } from "@/data/areas";
import { business } from "@/data/business";
import { serviceHref, servicePageBySlug, servicePages } from "@/data/servicePages";
import { absolute, BUSINESS_ID } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

const heroPhoto = (a: Area) => a.localPhotos?.[0] ?? a.photos[0];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = areaBySlug((await params).slug);
  if (!a) return {};
  const img = heroPhoto(a);
  const images = [{ url: img.src.src, width: img.src.width, height: img.src.height, alt: img.alt }];
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: areaHref(a.slug) },
    openGraph: { type: "website", siteName: business.name, url: areaHref(a.slug), title: a.metaTitle, description: a.metaDescription, images },
    twitter: { card: "summary_large_image", title: a.metaTitle, description: a.metaDescription, images: [img.src.src] },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = areaBySlug((await params).slug);
  if (!a) notFound();

  const href = areaHref(a.slug);
  const hero = heroPhoto(a);
  const focus = a.focus.map((f) => servicePageBySlug(f)!).filter(Boolean);
  const others = servicePages.filter((s) => !a.focus.includes(s.slug));
  const local = (a.localPhotos ?? []).filter((p) => p.source !== hero.source);
  const general = a.photos.filter((p) => p.source !== hero.source);
  const nearby = a.nearby.map((n) => areaBySlug(n)!).filter(Boolean);

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="page-title" className="relative overflow-hidden">
          <CorniceRule run="load" />
          <div className="wrap grid gap-10 pb-14 pt-4 sm:pt-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-20">
            <div className="lg:col-span-7">
              <Breadcrumbs trail={[{ name: "Areas we serve", href: "/areas" }, { name: a.short, href }]} />
              <p className="kicker mt-4 text-sage-ink">
                {a.county}
                {a.zip ? ` · ${a.zip}` : ""}
              </p>
              <h1 id="page-title" className="mt-3 text-[2.375rem] font-semibold leading-[1.05] xs:text-[2.875rem] sm:text-[3.5rem]">
                {a.h1[0]} <em className="font-medium text-green">{a.h1[1]}</em>
              </h1>
              <p className="mt-5 max-w-xl text-[1.0625rem] sm:text-[1.1875rem]">
                {a.intro} Six generations of the same family, fully insured, with free estimates.
              </p>
              <HeroCtas textBody={`Hi Clayton Plastering, I'm in ${a.short} and have a job I'd like an estimate on. Photo attached.`} />
            </div>
            <div className="lg:col-span-5">
              <GalleryFigure item={hero} priority cropOnPhones sizes="(min-width: 1024px) 38vw, 92vw" />
              {!a.localPhotos && <p className="mt-2 text-[0.875rem] text-muted">Work from a job around St. Louis.</p>}
            </div>
          </div>
        </section>

        <section aria-labelledby="homes-title" className="bg-lime-deep py-14 sm:py-20">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="kicker text-sage-ink">Know the house</p>
              <h2 id="homes-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                The houses in <em className="font-medium text-green">{a.short}.</em>
              </h2>
              <p className="mt-5 text-[1.125rem]">{a.homes}</p>
              <p className="mt-4 text-[1.125rem]">{a.needs}</p>
            </div>
            <dl className="self-start border-t-2 border-green lg:col-span-5">
              {[
                ["Service area", `Yes, ${a.name} is on our list`],
                ...(a.zip ? [["ZIP", a.zip]] : []),
                ["County", a.county],
                ["Hours", `${business.hoursShort}. No emergency or after-hours calls`],
                ["Estimates", "Free, no obligation"],
                ["Insurance", "Workers' compensation and liability"],
                ["Guarantee", "One year on workmanship"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-rule py-3">
                  <dt className="kicker pt-1 text-sage-ink">{k}</dt>
                  <dd className="text-[1rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="do-title" className="py-14 sm:py-20">
          <div className="wrap">
            <p className="kicker text-sage-ink">Services</p>
            <h2 id="do-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
              What we do in <em className="font-medium text-green">{a.short}.</em>
            </h2>
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {focus.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="group block h-full border-t border-rule pt-4">
                    <h3 className="flex items-center gap-2 text-2xl font-semibold underline decoration-rule underline-offset-[6px] group-hover:text-green group-hover:decoration-green">
                      {s.name}
                      <ArrowIcon />
                    </h3>
                    <p className="mt-2 text-[1.0625rem] text-ink">{s.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[1.0625rem] text-muted">
              Also in {a.short}:{" "}
              {others.map((s, i) => (
                <span key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="link inline-flex min-h-11 min-w-11 items-center">
                    {s.name.toLowerCase().startsWith("eifs") ? "EIFS" : s.name.toLowerCase()}
                  </Link>
                  {i < others.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>
        </section>

        {local.length > 0 && (
          <section aria-labelledby="local-title" className="bg-lime-deep py-14 sm:py-20">
            <div className="wrap">
              <h2 id="local-title" className="text-3xl font-semibold sm:text-4xl">
                More from <em className="font-medium text-green">{a.short}.</em>
              </h2>
              <div className="mt-8 max-w-3xl">
                <PhotoColumns items={local} cols={2} />
              </div>
            </div>
          </section>
        )}

        {general.length > 0 && (
          <section aria-labelledby="like-title" className={`py-14 sm:py-20 ${local.length > 0 ? "" : "bg-lime-deep"}`}>
            <div className="wrap">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 id="like-title" className="text-3xl font-semibold sm:text-4xl">
                    Work <em className="font-medium text-green">like this.</em>
                  </h2>
                  <p className="mt-3 max-w-xl text-[1.0625rem] text-muted">From jobs around St. Louis. Every photo on this site is our own work.</p>
                </div>
                <Link href="/gallery" className="btn btn-ghost min-h-11 text-[0.9375rem]">
                  See the whole gallery
                  <ArrowIcon />
                </Link>
              </div>
              <div className="mt-10">
                <PhotoColumns items={general} cols={general.length > 2 ? 3 : 2} />
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="estimate-title" className={`py-14 sm:py-20 ${local.length > 0 ? "bg-lime-deep" : ""}`}>
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="estimate-title" className="text-3xl font-semibold sm:text-4xl">
                A free estimate in <em className="font-medium text-green">{a.short}.</em>
              </h2>
              <ol className="mt-6 space-y-4 text-[1.0625rem]">
                <li className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="plate-no text-2xl leading-none" aria-hidden="true">1.</span>
                  <span>
                    <strong>Call or text a photo</strong> to {business.phone}, or send the{" "}
                    <Link href="/contact" className="link">
                      quote form
                    </Link>
                    . A photo of the damage tells us most of what we need.
                  </span>
                </li>
                <li className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="plate-no text-2xl leading-none" aria-hidden="true">2.</span>
                  <span>
                    <strong>We come look</strong> and tell you what it needs and what it costs. No obligation.
                  </span>
                </li>
                <li className="grid grid-cols-[2rem_1fr] gap-2">
                  <span className="plate-no text-2xl leading-none" aria-hidden="true">3.</span>
                  <span>
                    <strong>Drop cloths, then the work.</strong> Cleanup is part of the job, and the workmanship is guaranteed for one year.
                  </span>
                </li>
              </ol>
              <p className="mt-6 text-[1rem] text-muted">We take cash, check, Venmo, Cash App, Zelle and major credit cards.</p>
            </div>
            <nav aria-labelledby="nearby-title" className="lg:col-span-5">
              <h2 id="nearby-title" className="kicker text-sage-ink">
                Nearby, we also work in
              </h2>
              <ul className="mt-3">
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link href={areaHref(n.slug)} className="link inline-flex min-h-11 min-w-11 items-center text-[1.125rem]">
                      {n.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/areas" className="inline-flex min-h-11 items-center gap-2 font-semibold text-green underline underline-offset-4">
                    All areas we serve
                    <ArrowIcon />
                  </Link>
                </li>
              </ul>
            </nav>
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
          name: `Plastering, tuckpointing, masonry and stucco in ${a.name}`,
          serviceType: focus.map((s) => s.name),
          description: a.metaDescription,
          url: absolute(href),
          image: absolute(hero.src.src),
          provider: { "@id": BUSINESS_ID },
          areaServed: areaPlaces(a),
        }}
      />
    </>
  );
}
