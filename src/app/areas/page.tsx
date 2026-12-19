import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingCta } from "@/components/ClosingCta";
import { CorniceRule } from "@/components/CorniceRule";
import { HeroCtas } from "@/components/HeroCtas";
import { ArrowIcon } from "@/components/Icons";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { areaHref, areas } from "@/data/areas";
import { business } from "@/data/business";

const title = "Areas We Serve Around St. Louis";
const description =
  "Plaster, tuckpointing, masonry and stucco in Clayton, Kirkwood, Webster Groves, University City, Ladue, Chesterfield, South City and more. Free estimates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/areas" },
  openGraph: { type: "website", siteName: business.name, url: "/areas", title, description, images: ["/og.jpg"] },
};

const groups = ["St. Louis County", "City of St. Louis", "Franklin County"] as const;

export default function AreasIndex() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="page-title" className="relative overflow-hidden">
          <CorniceRule run="load" />
          <div className="wrap pb-12 pt-4 sm:pt-8">
            <Breadcrumbs trail={[{ name: "Areas we serve", href: "/areas" }]} />
            <p className="kicker mt-4 text-sage-ink">Missouri only</p>
            <h1 id="page-title" className="mt-3 max-w-4xl text-[2.375rem] font-semibold leading-[1.05] xs:text-[2.875rem] sm:text-[3.5rem]">
              Where we <em className="font-medium text-green">work.</em>
            </h1>
            <p className="mt-5 max-w-2xl text-[1.0625rem] sm:text-[1.1875rem]">
              Plaster, tuckpointing, masonry, stucco and EIFS for homes and businesses in St.&nbsp;Louis and the surrounding area. Pick your town to see
              what the houses there tend to need. Not on the list? Text us a photo and your ZIP.
            </p>
            <HeroCtas textBody="Hi Clayton Plastering, I have a job I'd like an estimate on. My ZIP is _____. Photo attached." />
          </div>
        </section>

        {groups.map((g, gi) => {
          const list = areas.filter((a) => a.county === g);
          if (!list.length) return null;
          return (
            <section key={g} aria-labelledby={`g-${gi}`} className={`py-14 sm:py-20 ${gi % 2 === 0 ? "bg-lime-deep" : ""}`}>
              <div className="wrap">
                <h2 id={`g-${gi}`} className="text-3xl font-semibold sm:text-4xl">
                  {g}
                </h2>
                <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((a) => (
                    <li key={a.slug}>
                      <Link href={areaHref(a.slug)} className="group block h-full border-t border-rule pt-4">
                        <h3 className="flex items-center gap-2 text-2xl font-semibold underline decoration-rule underline-offset-[6px] group-hover:text-green group-hover:decoration-green">
                          {a.name}
                          <ArrowIcon />
                        </h3>
                        {a.zip && <p className="kicker mt-2 text-sage-ink">{a.zip}</p>}
                        <p className="mt-2 text-[1rem] text-ink">{a.homes}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
        <ClosingCta />
      </main>
      <SiteFooter />
      <MobileCallBar />
    </>
  );
}
