import Image from "next/image";

import type { GalleryItem, Photo } from "@/data/projects";

export type Pair = { pair: [Photo, Photo]; caption: string };

export const isPair = (i: GalleryItem): i is Pair => "pair" in i && Array.isArray(i.pair);

/** Count photos, with a pair counting as two. */
export const photoCount = (items: GalleryItem[]) => items.reduce((n, i) => n + (isPair(i) ? 2 : 1), 0);

export const itemKey = (i: GalleryItem) => (isPair(i) ? i.caption : i.source);

/** One plate-framed photo, or a before/after pair side by side with Before/During/After badges. */
export function GalleryFigure({
  item,
  sizes = "(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw",
  priority = false,
  cropOnPhones = false,
}: {
  item: GalleryItem;
  sizes?: string;
  priority?: boolean;
  /** Crop single photos to 4:3 below desktop width, so a tall photo doesn't push the page down. */
  cropOnPhones?: boolean;
}) {
  if (isPair(item)) {
    const wide = item.pair[0].src.width > item.pair[0].src.height * 1.1;
    return (
      <figure className="plate">
        <div className="grid grid-cols-2 gap-2">
          {item.pair.map((p, i) => (
            <div key={p.source} className="relative">
              <Image
                src={p.src}
                alt={p.alt}
                priority={priority}
                sizes={sizes.replace(/(\d+)vw/g, (_, n) => `${Math.round(Number(n) * 0.6)}vw`)}
                className={`${wide ? "aspect-[4/3]" : "aspect-[4/5]"} h-auto w-full object-cover`}
              />
              <span className={`kicker absolute left-2 top-2 px-2 py-1 text-[0.6875rem] ${i === 0 ? "bg-plaster text-ink" : "bg-green text-lime"}`}>
                {i === 0 ? (p.caption === "During" ? "During" : "Before") : "After"}
              </span>
            </div>
          ))}
        </div>
        <figcaption className="plate-caption">{item.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="plate">
      <Image
        src={item.src}
        alt={item.alt}
        priority={priority}
        sizes={sizes}
        className={`h-auto w-full ${cropOnPhones ? "aspect-[4/3] object-cover lg:aspect-auto" : ""}`}
      />
      {item.caption && <figcaption className="plate-caption text-[0.875rem]">{item.caption}</figcaption>}
    </figure>
  );
}

/** Masonry columns of plate-framed photos. */
export function PhotoColumns({ items, cols = 3 }: { items: GalleryItem[]; cols?: 2 | 3 }) {
  return (
    <ul
      className={`columns-1 gap-4 sm:columns-2 sm:gap-6 ${cols === 3 ? "lg:columns-3" : ""} [&>li]:mb-4 sm:[&>li]:mb-6`}
    >
      {items.map((item) => (
        <li key={itemKey(item)} className="break-inside-avoid">
          <GalleryFigure item={item} sizes={cols === 3 ? undefined : "(min-width: 640px) 46vw, 92vw"} />
        </li>
      ))}
    </ul>
  );
}
