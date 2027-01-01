import Link from "next/link";

import { business, smsHref, telHref, TEXT_A_PHOTO } from "@/data/business";

const steps = [
  {
    title: "Call, or text a photo",
    body: `${business.phone}. A photo of the damage tells us most of what we need before anyone drives over. Or use the quote form.`,
  },
  {
    title: "Free estimate",
    body: "We come look, tell you what it needs and what it costs. No obligation.",
  },
  {
    title: "Drop cloths, then plaster",
    body: "Every room we work in gets covered first. Cleanup is part of the job, not an extra.",
  },
  {
    title: "One-year guarantee",
    body: `${business.workmanshipPromise} ${business.insurance}`,
  },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="py-16 sm:py-24">
      <div className="wrap">
        <p className="kicker text-sage-ink">How to hire us</p>
        <h2 id="how-title" className="mt-3 text-4xl font-semibold sm:text-5xl lg:text-[3.25rem]">
          How a job <em className="font-medium text-green">goes.</em>
        </h2>

        <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col bg-lime p-6">
              <span className="plate-no text-4xl leading-none" aria-hidden="true">
                {i + 1}.
              </span>
              <h3 className="mt-4 text-2xl font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-ink">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-2xl font-semibold">Hours</h3>
            <dl className="mt-3 space-y-1">
              {business.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-rule pb-1">
                  <dt>{h.days}</dt>
                  <dd className="text-muted">{h.open ? `${h.open} – ${h.close}` : "Closed"}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.9375rem] text-muted">No emergency or after-hours calls. Texts and the quote form are fine any time.</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold">Where we work</h3>
            <p className="mt-3">St. Louis and the surrounding area, homes and businesses:</p>
            <ul className="mt-2 columns-2 gap-4 text-[0.9375rem]">
              {business.serviceTowns.map((t) => (
                <li key={t.name} className="break-inside-avoid">
                  <Link href={`/areas/${t.slug}`} className="inline-flex min-h-11 min-w-11 items-center underline decoration-rule underline-offset-4 hover:text-green hover:decoration-green">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.9375rem] text-muted">Missouri only. Not on the list? Text a photo and your ZIP.</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold">Paying</h3>
            <p className="mt-3">Cash, check, Venmo, Cash App, Zelle or a major credit card. No prices online: every estimate is free.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={telHref} className="btn btn-primary">
                Call {business.phone}
              </a>
              <a href={smsHref(TEXT_A_PHOTO)} className="btn btn-ghost">
                Text a photo
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Quote form
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
