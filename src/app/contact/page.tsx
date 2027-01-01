import type { Metadata } from "next";
import Image from "next/image";

import seal from "@/assets/brand/seal.png";
import { CorniceRule } from "@/components/CorniceRule";
import { MobileCallBar } from "@/components/MobileCallBar";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PhoneIcon, TextIcon } from "@/components/Icons";
import { business, mailHref, smsHref, telHref, TEXT_A_PHOTO } from "@/data/business";
import { FORM_CONNECTED } from "@/data/site";
import { PaymentIcons } from "@/components/PaymentIcons";

export const metadata: Metadata = {
  title: "Free Estimate & Contact",
  description: `Ask for a free estimate on plaster, tuckpointing, masonry, stucco or EIFS work in St. Louis. Call or text ${business.phone}, or send photos with the form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="contact-title" className="relative overflow-hidden">
          <CorniceRule run="load" />
          <div className="wrap grid gap-12 pb-16 pt-8 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24">
            <div className="lg:col-span-7">
              <p className="kicker text-sage-ink">Free estimates</p>
              <h1 id="contact-title" className="mt-3 text-[2.625rem] font-semibold xs:text-[3.25rem] sm:text-6xl">
                Show us <em className="font-medium text-green">the wall.</em>
              </h1>
              <p className="mt-4 max-w-xl text-[1.0625rem] sm:text-[1.1875rem]">
                Tell us where the job is and send a few photos. We&rsquo;ll look them over and set up a free estimate. No prices online, no obligation.
              </p>
              <div className="plate mt-8 p-5 sm:p-7">
                {FORM_CONNECTED ? (
                  <QuoteForm />
                ) : (
                  <div>
                    <h2 className="text-2xl font-semibold">Text or email us your photos.</h2>
                    <p className="mt-2">
                      Send a few photos of the wall, chimney or stucco, the town or ZIP, and a line about what&rsquo;s wrong. We&rsquo;ll get back to you to set
                      up a free estimate.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <a href={smsHref(TEXT_A_PHOTO)} className="btn btn-primary">
                        <TextIcon />
                        Text a photo
                      </a>
                      <a href={mailHref} className="btn btn-ghost">
                        Email {business.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <section aria-labelledby="reach-title" className="lg:col-span-5">
              <div className="bg-green p-6 text-lime on-green sm:p-8 lg:sticky lg:top-28">
                <div className="flex items-center gap-5">
                  <Image src={seal} alt={`${business.name} seal`} sizes="96px" className="h-24 w-24 shrink-0" />
                  <h2 id="reach-title" className="text-3xl font-semibold text-lime">
                    Rather talk?
                  </h2>
                </div>
                <div className="mt-6 grid gap-2">
                  <a href={telHref} className="btn btn-light text-[1.0625rem]">
                    <PhoneIcon />
                    Call {business.phone}
                  </a>
                  <a href={smsHref(TEXT_A_PHOTO)} className="btn btn-outline-light text-[1.0625rem]">
                    <TextIcon />
                    Text a photo
                  </a>
                </div>
                <dl className="mt-7 space-y-4 text-green-soft">
                  <div>
                    <dt className="kicker text-amber">Email</dt>
                    <dd className="mt-1">
                      <a href={mailHref} className="inline-flex min-h-11 items-center break-words text-lime underline underline-offset-4">
                        <span>
                          {business.email.split("@")[0]}
                          <wbr />@{business.email.split("@")[1]}
                        </span>
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="kicker text-amber">Hours</dt>
                    <dd className="mt-1">{business.hoursShort}. No emergency or after-hours calls.</dd>
                  </div>
                  <div>
                    <dt className="kicker text-amber">Where we work</dt>
                    <dd className="mt-1">
                      {business.serviceTowns.map((t) => t.name).join(", ")}, and around St. Louis. Missouri only.
                    </dd>
                  </div>
                  <div>
                    <dt className="kicker text-amber">Good to know</dt>
                    <dd className="mt-1">
                      Free estimates. {business.insurance} {business.workmanshipPromise} We take cash, check, Venmo, Cash App, Zelle and major credit cards.
                      <PaymentIcons className="mt-3" />
                    </dd>
                  </div>
                </dl>
              </div>
            </section>
          </div>
        </section>
      </main>
      <SiteFooter />
      <MobileCallBar />
    </>
  );
}
