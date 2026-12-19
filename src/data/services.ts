import { intake, photos, type Photo } from "./projects";

// Services come from the client's intake form (Dec 2026), ordered by the work they want most:
// plastering, tuckpointing, masonry, then EIFS and stucco.
// Excluded by the client: drywall. It must not appear anywhere on the site (copy, alt text, schema, meta).
// Each one is a "plate" in the pattern book. Plate numbers are Roman, like an old trade catalog.

export type Service = {
  plate: string;
  id: string;
  name: string;
  line: string;
  body: string;
  includes: string[];
  photo: Photo;
  /** Optional before/after pair shown instead of the single photo. */
  pair?: [Photo, Photo];
};

export const services: Service[] = [
  {
    plate: "I",
    id: "plaster-repair",
    name: "Plaster repair & restoration",
    line: "The ceiling the tub leaked through. The hole the plumber left.",
    body: "We repair old plaster so the patch doesn't announce itself, matching whatever texture the house already has: smooth, sand, swirl or heavy knife. One crack or whole rooms.",
    includes: ["Water-damaged plaster", "Cracks, holes and sagging ceilings", "Texture matching", "Historic plaster restoration and preservation"],
    photo: photos.fireplaceAfter,
    pair: [photos.fireplaceBefore, photos.fireplaceAfter],
  },
  {
    plate: "II",
    id: "ornamental",
    name: "Cornices, medallions & architectural detail",
    line: "Cast, run and set by hand.",
    body: "When a piece of a ceiling's decoration is missing, we make another that looks like it was always there. We can also add new detail to a plain room.",
    includes: ["Cornice repair and new runs", "Ceiling medallions", "Crown and window moldings", "Niches, arches and ribbed ceilings", "Architectural enhancements"],
    photo: photos.gothicCeiling,
  },
  {
    plate: "III",
    id: "tuckpointing",
    name: "Tuckpointing",
    line: "St. Louis is a brick town. Brick needs mortar.",
    body: "Worn mortar joints ground out and repointed on brick homes, chimneys and commercial buildings, before water gets in behind the brick.",
    includes: ["Brick homes and buildings", "Chimneys", "Stone foundations", "Porches and garden walls"],
    photo: photos.chimneyAfter,
    pair: [photos.chimneyBefore, photos.chimneyAfter],
  },
  {
    plate: "IV",
    id: "masonry",
    name: "Masonry repair & brickwork",
    line: "Brick laid, rebuilt and restored.",
    body: "From rebuilding a crumbling corner to laying new brick, plus the stone, hearths and glass block around the house.",
    includes: ["Brick laying", "Masonry repair and restoration", "Hearth repair", "Stone work", "Glass block installation"],
    photo: intake.pavilionFireplace,
  },
  {
    plate: "V",
    id: "stucco-eifs",
    name: "Stucco & EIFS",
    line: "Old stucco blended with new. New stucco from scratch.",
    body: "Traditional stucco and EIFS (exterior insulation and finish systems) for homes, additions, foundations and storefronts, matched to what's already there.",
    includes: ["Stucco repair and matching", "Traditional stucco", "EIFS", "Foundation stucco", "Commercial facades"],
    photo: photos.spanishStucco,
  },
  {
    plate: "VI",
    id: "waterproofing",
    name: "Waterproofing & caulking",
    line: "The unglamorous part that keeps the rest standing.",
    body: "Sealing masonry, joints and openings so the water stays outside where it belongs, on homes and businesses.",
    includes: ["Masonry waterproofing", "Caulking joints and openings"],
    photo: photos.stoneFoundation,
  },
];
