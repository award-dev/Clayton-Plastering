import { stackPairs } from "@/data/projects";

import { PhotoStack } from "./PhotoStack";

// Only what the page shows goes to the browser, not each photo's source notes.
const jobs = stackPairs.map(({ pair, caption }) => ({ caption, photos: pair.map(({ src, alt }) => ({ src, alt })) }));

/** Before/after photos of the same job, in a stack to tap through. */
export function BeforeAfter() {
  return (
    <section id="before-after" aria-labelledby="before-after-title" className="pb-16 sm:pb-24">
      <div className="wrap">
        <PhotoStack jobs={jobs}>
          <p className="kicker text-sage-ink">From the job book</p>
          <h2 id="before-after-title" className="mt-3 text-4xl font-semibold sm:text-5xl lg:text-[3.25rem]">
            Before <em className="font-medium text-green">and after.</em>
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] text-muted">Tap the photo to see the finished job.</p>
        </PhotoStack>
      </div>
    </section>
  );
}
