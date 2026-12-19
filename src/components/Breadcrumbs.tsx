import Link from "next/link";

import { absolute } from "@/data/site";

import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; href: string };

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. The last crumb is the current page. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-muted">
        <ol className="flex flex-wrap items-center gap-x-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-x-1">
                {last ? (
                  <span aria-current="page" className="py-2.5 text-ink">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="inline-flex min-h-11 items-center underline decoration-rule underline-offset-4 hover:text-green hover:decoration-green">
                      {c.name}
                    </Link>
                    <span aria-hidden="true" className="px-1 text-sage">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.href) })),
        }}
      />
    </>
  );
}
