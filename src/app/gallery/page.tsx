import type { Metadata } from "next";
import Link from "next/link";

import { ClosingCta } from "@/components/ClosingCta";
import { CorniceRule } from "@/components/CorniceRule";
import { GalleryFigure, isPair, itemKey } from "@/components/GalleryFigure";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { business } from "@/data/business";
import { gallery } from "@/data/projects";

export const metadata: Metadata = {
  title: "Photo Gallery: Plaster, Stucco & Brick",
  description:
    "Before, during and after photos of plaster repair, cornices, stucco, EIFS, tuckpointing and brickwork by Clayton Plastering & Tuckpointing in St. Louis.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const count = gallery.reduce((n, s) => n + s.items.reduce((m, i) => m + (isPair(i) ? 2 : 1), 0), 0);
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="gallery-title" className="relative overflow-hidden">
          <CorniceRule run="load" />
          <div className="wrap pb-10 pt-8 sm:pt-14">
            <p className="kicker text-sage-ink">The job book, opened up</p>
            <h1 id="gallery-title" className="mt-3 max-w-3xl text-[2.625rem] font-semibold xs:text-[3.25rem] sm:text-6xl">
              Our <em className="font-medium text-green">work.</em>
            </h1>
            <p className="mt-4 max-w-2xl text-[1.0625rem] sm:text-[1.1875rem]">
              {count} photos of real jobs around St. Louis: ceilings down to the lath, cornices cast and set back, stucco matched to hundred-year-old
              houses, and brick pointed up on chimneys and storefronts.
            </p>
            <nav aria-label="Gallery sections" className="mt-6">
              <ul className="flex flex-wrap gap-2">
                {gallery.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="btn btn-ghost min-h-11 text-[0.9375rem]">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {gallery.map((s, si) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={`py-14 sm:py-20 ${si % 2 === 0 ? "bg-lime-deep" : ""}`}>
            <div className="wrap">
              <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
                <h2 id={`${s.id}-title`} className="text-4xl font-semibold sm:text-5xl lg:col-span-6">
                  {s.title}
                </h2>
                <p className="max-w-md text-[1.0625rem] text-muted lg:col-span-6 lg:justify-self-end">{s.intro}</p>
              </div>
              <ul className="mt-10 columns-1 gap-4 sm:columns-2 sm:gap-6 lg:columns-3 [&>li]:mb-4 sm:[&>li]:mb-6">
                {s.items.map((item) => (
                  <li key={itemKey(item)} className="break-inside-avoid">
                    <GalleryFigure item={item} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section aria-label="More photos" className="py-12">
          <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 text-[1.0625rem]">
            <Link href="/contact" className="btn btn-primary">
              Get a free estimate
            </Link>
            <p>
              More photos and videos on{" "}
              <a href={business.links.facebook} target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center font-semibold">
                Facebook
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </div>
        </section>
        <ClosingCta />
      </main>
      <SiteFooter />
      <MobileCallBar />
    </>
  );
}
