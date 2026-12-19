import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ClosingCta } from "@/components/ClosingCta";
import { CorniceRule } from "@/components/CorniceRule";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { business } from "@/data/business";
import { gallery, type GalleryItem, type Photo } from "@/data/projects";

export const metadata: Metadata = {
  title: `Gallery: plaster, stucco, tuckpointing and masonry work | ${business.name}`,
  description:
    "Before, during and after photos of plaster repair, cornices, stucco, EIFS, tuckpointing and brickwork by Clayton Plastering & Tuckpointing in St. Louis.",
  alternates: { canonical: "/gallery" },
};

const isPair = (i: GalleryItem): i is { pair: [Photo, Photo]; caption: string } => "pair" in i && Array.isArray(i.pair);

function Item({ item }: { item: GalleryItem }) {
  if (isPair(item)) {
    const wide = item.pair[0].src.width > item.pair[0].src.height * 1.1;
    return (
      <figure className="plate">
        <div className="grid grid-cols-2 gap-2">
          {item.pair.map((p, i) => (
            <div key={p.source} className="relative">
              <Image src={p.src} alt={p.alt} sizes="(min-width: 1024px) 24vw, 46vw" className={`${wide ? "aspect-[4/3]" : "aspect-[4/5]"} h-auto w-full object-cover`} />
              <span className={`kicker absolute left-2 top-2 px-2 py-1 text-[0.6875rem] ${i === 0 ? "bg-plaster text-ink" : "bg-green text-lime"}`}>
                {i === 0 ? (p.caption === "During" ? "During" : "Before") : "After"}
              </span>
            </div>
          ))}
        </div>
        <figcaption className="plate-caption">{item.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="plate">
      <Image src={item.src} alt={item.alt} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw" className="h-auto w-full" />
      {item.caption && <figcaption className="plate-caption text-[0.875rem]">{item.caption}</figcaption>}
    </figure>
  );
}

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
                  <li key={isPair(item) ? item.caption : item.source} className="break-inside-avoid">
                    <Item item={item} />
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
