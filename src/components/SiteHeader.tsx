import Image from "next/image";
import Link from "next/link";

import lockup from "@/assets/brand/lockup-header.png";
import { business, telHref } from "@/data/business";

import { PhoneIcon } from "./Icons";
import { MobileMenu } from "./MobileMenu";

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/#craft", label: "The craft" },
  { href: "/#family", label: "Our family" },
  { href: "/gallery", label: "Gallery" },
  { href: "/areas", label: "Areas" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="relative z-40 border-b border-rule bg-lime lg:sticky lg:top-0">
      <div className="wrap flex items-center justify-between gap-3 py-2.5 sm:gap-4">
        <Link href="/" className="-m-1 shrink-0 p-1">
          {/* The 06 lockup, with the left-handed plasterer. Alt text carries the name. */}
          <Image src={lockup} alt={`${business.name}, home`} priority sizes="220px" className="h-9 w-auto min-[22rem]:h-11 xs:h-12 lg:h-14" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium text-ink hover:text-green hover:underline hover:underline-offset-4">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={telHref} className="btn btn-primary min-h-11 px-3 text-[0.9375rem] sm:px-4">
            <PhoneIcon className="h-4 w-4" />
            <span className="sr-only min-[22rem]:not-sr-only sm:sr-only">Call</span>
            <span className="sr-only sm:not-sr-only">{business.phone}</span>
          </a>
          <MobileMenu items={nav} />
        </div>
      </div>
    </header>
  );
}
