import Image from "next/image";

import { milestones, reasons } from "@/data/family";
import { intake, photos } from "@/data/projects";

import { Confirm } from "./Confirm";

const gens = ["I", "II", "III", "IV", "V", "VI"];

export function Heritage() {
  return (
    <section id="family" aria-labelledby="family-title" className="bg-sepia-wash py-16 sm:py-24">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:order-2">
          <p className="kicker text-sepia-ink">Six generations</p>
          <h2 id="family-title" className="mt-3 text-4xl font-semibold sm:text-5xl lg:text-[3.25rem]">
            The family <em className="font-medium text-sepia-ink">trade.</em>
          </h2>
          <div className="mt-5 space-y-4 text-[1.0625rem]">
            <p>
              Clayton Plastering &amp; Tuckpointing is family-owned and family-run. It started with Maurice J. &ldquo;Moe&rdquo; Dalton. His son
              Dennis carried it through the &rsquo;90s and 2000s, Dennis&rsquo;s nephew Jesse took the lead in 2012, and today Jesse runs it with
              his son, Michael.
            </p>
            <p>
              Hawk, trowel, lime and sand: the tools haven&rsquo;t changed much. Neither has the patience. Six generations of plasterers learned
              the same thing: do it the way the house was built, and the repair disappears.
            </p>
            <p className="text-muted">
              In the reviews, customers mention Jesse and Matt by name. That&rsquo;s how a family business gets talked about.
            </p>
          </div>

          {/* Generation rule, drawn as dentil blocks */}
          <div className="mt-8">
            <p className="sr-only">Generations one through six. The sixth generation, Michael, works in the business today with his father Jesse.</p>
            <ol className="grid grid-cols-6 items-end gap-1.5" aria-hidden="true">
              {gens.map((g, i) => (
                <li
                  key={g}
                  className={`flex flex-col items-center justify-end pb-2 font-display text-xl italic ${
                    i === 5 ? "bg-green text-lime" : "bg-plaster text-sepia-ink"
                  }`}
                  style={{ height: `${3 + i * 0.5}rem` }}
                >
                  {g}
                </li>
              ))}
            </ol>
            <div className="mt-2 flex justify-between text-[0.875rem] text-muted">
              <span>Generation I</span>
              <span className="font-semibold text-green">VI: Michael, on the scaffold now</span>
            </div>
          </div>
          <p className="mt-6">
            <Confirm>that Michael is the sixth generation, and the names of the plasterers before Moe</Confirm>
          </p>
        </div>

        <figure className="plate lg:order-1 lg:col-span-7" style={{ transform: "rotate(0.6deg)" }}>
          <Image src={photos.oldCrew.src} alt={photos.oldCrew.alt} sizes="(min-width: 1024px) 52vw, 92vw" className="h-auto w-full" />
          <figcaption className="plate-caption">
            <span className="plate-no mr-1">Plate IX.</span>
            An old plastering crew, white clothes and all. From the company&rsquo;s own photos.
          </figcaption>
        </figure>
      </div>

      {/* The family line, year by year */}
      <div className="wrap mt-16 sm:mt-20">
        <h3 className="text-3xl font-semibold sm:text-4xl">
          From Moe <em className="font-medium text-sepia-ink">to Michael.</em>
        </h3>
        <ol className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {milestones.map((m) => (
            <li key={m.title} className="flex flex-col bg-plaster p-6">
              <span className="plate-no text-3xl leading-none">{m.when}</span>
              <h4 className="mt-3 font-display text-2xl font-semibold leading-tight">{m.title}</h4>
              <p className="mt-2 text-ink">{m.body}</p>
              {m.confirm && (
                <p className="mt-4">
                  <Confirm>{m.confirm}</Confirm>
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Before Clayton, and why people still call */}
      <div className="wrap mt-16 grid items-start gap-10 sm:mt-20 lg:grid-cols-12">
        <figure className="plate lg:col-span-5" style={{ transform: "rotate(-0.8deg)" }}>
          <Image src={intake.adamsWilliamsonAd.src} alt={intake.adamsWilliamsonAd.alt} sizes="(min-width: 1024px) 36vw, 92vw" className="h-auto w-full" />
          <figcaption className="plate-caption">
            <span className="plate-no mr-1">Plate X.</span>
            Before Clayton: Moe worked for Adams &amp; Williamson Tuckpointing &amp; Plastering. This ad ran in the St. Louis Review on April 20,
            1973, with T. Dalton and M. Dalton at the bottom.
          </figcaption>
        </figure>
        <div className="lg:col-span-7 lg:pl-6">
          <h3 className="text-3xl font-semibold sm:text-4xl">
            Why people <em className="font-medium text-sepia-ink">keep calling.</em>
          </h3>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-t-2 border-sepia pt-3">
                <dt className="font-display text-xl font-semibold">{r.title}</dt>
                <dd className="mt-1 text-ink">{r.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6">
            <Confirm>who T. Dalton in the 1973 ad is, if you&rsquo;d like him named</Confirm>
          </p>
        </div>
      </div>
    </section>
  );
}
