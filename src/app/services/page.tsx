import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingCta } from "@/components/ClosingCta";
import { CorniceRule } from "@/components/CorniceRule";
import { isPair } from "@/components/GalleryFigure";
import { HeroCtas } from "@/components/HeroCtas";
import { ArrowIcon } from "@/components/Icons";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { areaHref, areas } from "@/data/areas";
import { business } from "@/data/business";
import { serviceHref, servicePages } from "@/data/servicePages";

const title = "Plaster, Masonry & Stucco Services";
const description =
  "Plaster repair, ornamental and historic plaster, tuckpointing, masonry, stucco, EIFS and waterproofing in St. Louis, from a sixth-generation family. Free estimates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { type: "website", siteName: business.name, url: "/services", title, description, images: ["/og.jpg"] },
};

export default function ServicesIndex() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="page-title" className="relative overflow-hidden">
          <CorniceRule run="load" />
          <div className="wrap pb-12 pt-4 sm:pt-8">
            <Breadcrumbs trail={[{ name: "Services", href: "/services" }]} />
            <p className="kicker mt-4 text-sage-ink">The pattern book</p>
            <h1 id="page-title" className="mt-3 max-w-4xl text-[2.375rem] font-semibold leading-[1.05] xs:text-[2.875rem] sm:text-[3.5rem]">
              Plaster, masonry and stucco <em className="font-medium text-green">services.</em>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.0625rem] sm:text-[1.1875rem]">
              Old plaster, new stucco, worn brick. Inside and out, for homes and businesses across St.&nbsp;Louis and the surrounding area, by a family
              that has been doing this for six generations.
            </p>
            <HeroCtas textBody="Hi Clayton Plastering, I have a job I'd like an estimate on. Photo attached." />
          </div>
        </section>

        <section aria-label="All services" className="bg-lime-deep py-14 sm:py-20">
          <ul className="wrap grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((s) => {
              const img = isPair(s.hero) ? s.hero.pair[1] : s.hero;
              return (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="group block">
                    <div className="plate">
                      <Image src={img.src} alt={img.alt} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="aspect-[4/3] h-auto w-full object-cover" />
                    </div>
                    <h2 className="mt-5 flex items-center gap-2 text-2xl font-semibold underline decoration-rule underline-offset-[6px] group-hover:text-green group-hover:decoration-green sm:text-[1.75rem]">
                      {s.name}
                      <ArrowIcon />
                    </h2>
                    <p className="mt-2 text-[1.0625rem] text-ink">{s.summary}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="areas-title" className="py-14 sm:py-20">
          <div className="wrap">
            <h2 id="areas-title" className="text-3xl font-semibold sm:text-4xl">
              Where we <em className="font-medium text-green">work.</em>
            </h2>
            <p className="mt-3 max-w-xl text-[1.0625rem] text-muted">{business.serviceArea}. Missouri only.</p>
            <ul className="mt-6 grid gap-x-6 xs:grid-cols-2 lg:grid-cols-4">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={areaHref(a.slug)} className="link inline-flex min-h-11 min-w-11 items-center text-[1.0625rem]">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <ClosingCta />
      </main>
      <SiteFooter />
      <MobileCallBar />
    </>
  );
}
