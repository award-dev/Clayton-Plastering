import Image from "next/image";
import Link from "next/link";

import seal from "@/assets/brand/seal.png";
import { areaHref, areas } from "@/data/areas";
import { business, mailHref, preview, telHref } from "@/data/business";
import { serviceHref, servicePages } from "@/data/servicePages";

const pages = [
  ["/", "Home"],
  ["/services", "All services"],
  ["/areas", "All areas"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact & free estimate"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/accessibility", "Accessibility"],
] as const;

// 44px rows on touch screens, 36px from lg up where a mouse is the norm.
const linkRow = "inline-flex min-h-11 min-w-11 items-center text-lime underline-offset-4 hover:underline lg:min-h-9";

export function SiteFooter() {
  return (
    <footer className="bg-green-deep pb-28 pt-12 text-green-soft lg:pb-10">
      <div className="wrap grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-start gap-5">
            {/* The 01C seal: brick and plaster behind the left-handed plasterer. */}
            <Image src={seal} alt={`${business.name} seal`} sizes="96px" className="h-20 w-20 shrink-0 lg:h-24 lg:w-24" />
            <p className="text-[0.9375rem]">
              Plaster, tuckpointing, masonry, stucco and EIFS in St. Louis. Family owned and operated: {business.brandLine}.
            </p>
          </div>
          <ul className="mt-5 text-[0.9375rem]">
            <li>
              <a href={telHref} className={linkRow}>
                {business.phone} <span className="ml-1 text-green-soft">(call or text)</span>
              </a>
            </li>
            <li>
              <a href={mailHref} className={`${linkRow} break-words`}>
                <span>
                  {business.email.split("@")[0]}
                  <wbr />@{business.email.split("@")[1]}
                </span>
              </a>
            </li>
            <li className="mt-1">{business.hoursShort}</li>
            <li>Fully insured · Free estimates</li>
          </ul>
        </div>
        <nav aria-labelledby="footer-services" className="lg:col-span-3">
          <h2 id="footer-services" className="kicker text-amber">
            Services
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-[0.9375rem] leading-snug lg:grid-cols-1">
            {servicePages.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s.slug)} className={linkRow}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-areas" className="md:col-span-2 lg:col-span-5">
          <h2 id="footer-areas" className="kicker text-amber">
            Areas we serve
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-[0.9375rem] leading-snug sm:grid-cols-3 lg:grid-cols-2">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={areaHref(a.slug)} className={linkRow}>
                  {a.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap mt-10 border-t border-green pt-5">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 text-[0.875rem]">
            {pages.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={linkRow}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={business.links.facebook} target="_blank" rel="noopener" className={linkRow}>
                Facebook<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="mt-4 grid gap-2 text-[0.8125rem] leading-relaxed lg:grid-cols-12 lg:gap-10">
          <p className="lg:col-span-4">
            © {preview.year} {business.legalName}
          </p>
          <p className="lg:col-span-8">{preview.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
