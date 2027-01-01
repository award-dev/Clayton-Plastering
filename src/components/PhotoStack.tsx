"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { Photo } from "@/data/projects";

type Shot = Pick<Photo, "src" | "alt">;
/** photos: before, then after. */
export type StackJob = { caption: string; photos: Shot[] };

const SIZES = "(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 92vw";

/** Before/after photos in a stack: tap to see the finished job, then move on to the next one. Styles in globals.css. */
export function PhotoStack({ jobs, children }: { jobs: StackJob[]; children: React.ReactNode }) {
  const [top, setTop] = useState(0);
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [said, setSaid] = useState("");
  const [seen, setSeen] = useState(false); // the stack has scrolled into view, so fetch the finished photo too
  const busy = useRef(false);

  const say = (i: number, after: boolean) => setSaid(`${jobs[i].caption} ${after ? "After" : "Before"} photo.`);

  function flip() {
    if (busy.current) return;
    setDone(!done);
    say(top, !done);
  }

  async function next() {
    if (busy.current) return;
    busy.current = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLeaving(true);
      await new Promise((r) => setTimeout(r, 280));
    }
    const i = (top + 1) % jobs.length;
    setLeaving(false);
    setDone(false);
    setTop(i);
    say(i, false);
    busy.current = false;
  }

  const photo = (p: Shot, hidden: boolean, className: string, eager = false) => (
    <Image
      src={p.src}
      alt={p.alt}
      aria-hidden={hidden || undefined}
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      onLoad={() => setSeen(true)}
      sizes={SIZES}
      className={`aspect-square h-auto w-full select-none object-cover ${className}`}
    />
  );

  return (
    <div className="grid gap-x-10 gap-y-8 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-y-6">
      <div className="lg:row-start-2">{children}</div>

      {/* The photo is a shortcut for the button below, which keyboards and screen readers use */}
      <div className="stack lg:col-start-2 lg:row-span-4 lg:row-start-1" onClick={flip}>
        {jobs.map((job, i) => {
          const place = (i - top + jobs.length) % jobs.length;
          const front = place === 0;
          const shown = front && done;
          return (
            <div
              key={job.caption}
              className={`stack-card plate ${front && leaving ? "away" : ""}`}
              style={{ "--p": place } as React.CSSProperties}
              data-done={shown || undefined}
              aria-hidden={!front || undefined}
            >
              <div className="relative">
                {photo(job.photos[0], shown, "")}
                {front && photo(job.photos[1], !shown, "stack-after absolute inset-0", seen)}
                <span aria-hidden="true" className={`kicker absolute left-2 top-2 px-2 py-1 text-[0.6875rem] ${shown ? "bg-green text-lime" : "bg-plaster text-ink"}`}>
                  {shown ? "After" : "Before"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="lg:row-start-3">
        <p className="min-h-[2lh] max-w-md font-display text-xl font-semibold leading-snug">{jobs[top].caption}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 xs:flex">
          <button type="button" className="btn btn-primary px-3 xs:min-w-36" onClick={flip}>
            {done ? "Show before" : "Show after"}
          </button>
          <button type="button" className="btn btn-ghost px-3 xs:min-w-36" onClick={next}>
            Next job
          </button>
        </div>
        <p role="status" className="sr-only">
          {said}
        </p>
      </div>
    </div>
  );
}
