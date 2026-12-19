import Image from "next/image";

import { craft } from "@/data/craft";

import { Confirm } from "./Confirm";

export function Craft() {
  return (
    <section id="craft" aria-labelledby="craft-title" className="bg-lime-deep py-16 sm:py-24">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="kicker text-sage-ink">The craft</p>
            <h2 id="craft-title" className="mt-3 text-4xl font-semibold sm:text-5xl lg:text-[3.25rem]">
              How it&rsquo;s done <em className="font-medium text-green">right.</em>
            </h2>
          </div>
          <p className="max-w-md text-[1.0625rem] text-muted lg:col-span-5 lg:justify-self-end">
            Most good plaster and masonry work ends up hidden inside the wall. Here&rsquo;s what goes on before the part you see.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-16">
          {craft.map((c, i) => (
            <article key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className={i % 2 === 1 ? "md:mt-20" : ""}>
              <figure className="plate">
                <Image src={c.photo.src} alt={c.photo.alt} sizes="(min-width: 768px) 44vw, 92vw" className="aspect-[3/2] h-auto w-full object-cover" />
                {c.photo.caption && <figcaption className="plate-caption text-[0.875rem]">{c.photo.caption}</figcaption>}
              </figure>
              <p className="kicker mt-6 text-sage-ink">{c.trade}</p>
              <h3 id={`${c.id}-title`} className="mt-2 text-[1.75rem] font-semibold sm:text-3xl">
                {c.title}
              </h3>
              <ol className="mt-5 space-y-4">
                {c.steps.map((s, n) => (
                  <li key={s.name} className="grid grid-cols-[2.25rem_1fr] gap-x-2">
                    <span className="plate-no pt-0.5 text-2xl leading-none" aria-hidden="true">
                      {n + 1}.
                    </span>
                    <p>
                      <strong className="font-semibold">{s.name}.</strong> {s.body}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 border-l-4 border-sage pl-4 font-display text-lg italic leading-snug text-sage-ink">{c.why}</p>
            </article>
          ))}
        </div>

        <p className="mt-12">
          <Confirm>Jesse to read these craft notes and correct anything that isn&rsquo;t how Clayton does it</Confirm>
        </p>
      </div>
    </section>
  );
}
