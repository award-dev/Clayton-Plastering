import Image from "next/image";
import Link from "next/link";

import seal from "@/assets/brand/seal.png";
import { areaHref, areas } from "@/data/areas";
import { business, mailHref, preview, telHref } from "@/data/business";
import { serviceHref, servicePages } from "@/data/servicePages";

const pages = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/areas", "Areas we serve"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact & free estimate"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/accessibility", "Accessibility"],
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-green-deep pb-28 pt-14 text-green-soft lg:pb-14">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          {/* The 01C seal: brick and plaster behind the left-handed plasterer. */}
          <Image src={seal} alt={`${business.name} seal`} sizes="144px" className="h-36 w-36" />
          <p className="mt-5 max-w-xs text-[0.9375rem]">
            Plaster, tuckpointing, masonry, stucco and EIFS in St. Louis and the surrounding area. Family owned and operated: {business.brandLine}.
          </p>
        </div>
        <div className="md:col-span-3">
          <h2 className="kicker text-amber">Contact</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={telHref} className="inline-flex min-h-11 items-center text-lime underline-offset-4 hover:underline">
                {business.phone} <span className="ml-1 text-green-soft">(call or text)</span>
              </a>
            </li>
            <li>
              <a href={mailHref} className="inline-flex min-h-11 items-center break-words text-lime underline-offset-4 hover:underline">
                <span>
                  {business.email.split("@")[0]}
                  <wbr />@{business.email.split("@")[1]}
                </span>
              </a>
            </li>
            <li>{business.hoursShort}</li>
            <li>Fully insured · Free estimates</li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="kicker text-amber">Pages</h2>
          <ul className="mt-3 space-y-1">
            {pages.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center text-lime underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={business.links.facebook} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-lime underline-offset-4 hover:underline">
                Facebook<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="kicker text-amber">About this page</h2>
          <p className="mt-3 text-[0.875rem] leading-relaxed">{preview.disclaimer}</p>
        </div>
      </div>
      <div className="wrap mt-10 grid gap-10 border-t border-green pt-8 md:grid-cols-12">
        <nav aria-labelledby="footer-services" className="md:col-span-4">
          <h2 id="footer-services" className="kicker text-amber">
            Services
          </h2>
          <ul className="mt-3 grid gap-x-6 xs:grid-cols-2 md:grid-cols-1">
            {servicePages.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s.slug)} className="inline-flex min-h-11 min-w-11 items-center text-lime underline-offset-4 hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-areas" className="md:col-span-8">
          <h2 id="footer-areas" className="kicker text-amber">
            Areas we serve
          </h2>
          <ul className="mt-3 grid gap-x-6 xs:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={areaHref(a.slug)} className="inline-flex min-h-11 min-w-11 items-center text-lime underline-offset-4 hover:underline">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap mt-10 border-t border-green pt-6 text-[0.875rem]">
        <p>
          © {preview.year} {business.legalName}
        </p>
      </div>
    </footer>
  );
}
