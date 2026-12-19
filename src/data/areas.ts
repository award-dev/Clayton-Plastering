import { business } from "./business";
import { intake, photos, type Photo } from "./projects";

// One page per town in the client's service area (intake, Dec 2026), at /areas/<slug>.
// The town list, ZIPs and order come from business.serviceTowns. Never add a town the client didn't list.
//
// "homes" and "needs" are general, public descriptions of each area's housing, written for the preview so each
// page is useful on its own. They are not claims about Clayton's past jobs. Only `localPhotos` were taken in that
// town (the town is in the client's own filename); `photos` are labelled as work from around St. Louis.

export type Area = {
  slug: string;
  name: string;
  /** Short form for links and breadcrumbs. */
  short: string;
  zip?: string;
  county: string;
  /** For schema: the places this page covers. */
  places: string[];
  metaTitle: string;
  metaDescription: string;
  h1: [string, string];
  intro: string;
  homes: string;
  needs: string;
  /** Service page slugs, most relevant first. */
  focus: string[];
  /** Photos taken in this town (the town is in the client's own filename). Shown first, labelled as local. */
  localPhotos?: Photo[];
  /** Photos from jobs around St. Louis that show the kind of work this area needs. Never labelled as local. */
  photos: Photo[];
  nearby: string[];
};

const town = (slug: string) => {
  const t = business.serviceTowns.find((x) => x.slug === slug);
  if (!t) throw new Error(`No service town with slug ${slug}`);
  return t;
};

const content: Omit<Area, "name" | "zip">[] = [
  {
    slug: "clayton-mo",
    short: "Clayton",
    county: "St. Louis County",
    places: ["Clayton"],
    metaTitle: "Plaster & Tuckpointing in Clayton, MO",
    metaDescription:
      "Plaster repair, tuckpointing, masonry and stucco in Clayton, MO (63105). Family plasterers for six generations. Fully insured, free estimates: (314) 726-6359.",
    h1: ["Plaster and tuckpointing in", "Clayton."],
    intro: "Plaster repair, tuckpointing, masonry and stucco for homes and businesses in Clayton, ZIP 63105.",
    homes:
      "Behind the office towers downtown, Clayton is mostly older brick, stone and stucco: houses and apartment buildings from the 1920s and '30s around DeMun and off Wydown, many still with their original plaster inside.",
    needs:
      "Houses that age tend to call for plaster crack and ceiling repair, ornamental work on cornices and medallions, and tuckpointing on brick walls and chimneys. Downtown, it's stucco and masonry repair on commercial buildings.",
    focus: ["plaster-repair", "ornamental-plaster", "tuckpointing", "stucco"],
    photos: [photos.gothicCeiling, intake.ceilingDown, intake.chimneyFinished, intake.storefront],
    nearby: ["richmond-heights-mo", "university-city-mo", "ladue-mo", "forest-park-lindell"],
  },
  {
    slug: "richmond-heights-mo",
    short: "Richmond Heights",
    county: "St. Louis County",
    places: ["Richmond Heights"],
    metaTitle: "Plaster & Tuckpointing, Richmond Heights",
    metaDescription:
      "Plaster repair, tuckpointing, masonry and stucco in Richmond Heights, MO. Old plaster matched by hand, brick repointed. Fully insured, free estimates.",
    h1: ["Plaster and tuckpointing in", "Richmond Heights."],
    intro: "Plaster repair, tuckpointing, masonry and stucco for homes and businesses in Richmond Heights.",
    homes:
      "Richmond Heights is full of brick and stone houses from the 1920s to the 1940s, in neighborhoods like Hampton Park and Lake Forest, with plaster walls, arched doorways and brick chimneys now coming up on a hundred years old.",
    needs:
      "That age of house usually needs plaster cracks and ceilings looked after, original plaster kept rather than torn out, and mortar joints repointed on chimneys and walls before water gets in.",
    focus: ["plaster-repair", "historic-plaster-restoration", "tuckpointing", "masonry-repair"],
    photos: [photos.archedDoorway, intake.lathExposed, intake.pointingChimney, photos.tudorFront],
    nearby: ["clayton-mo", "ladue-mo", "webster-groves-rock-hill-mo", "forest-park-lindell"],
  },
  {
    slug: "kirkwood-mo",
    short: "Kirkwood",
    county: "St. Louis County",
    places: ["Kirkwood"],
    metaTitle: "Plaster & Tuckpointing in Kirkwood, MO",
    metaDescription:
      "Tuckpointing, plaster repair, historic plaster restoration and stucco in Kirkwood, MO. Six generations of St. Louis plasterers. Free estimates, fully insured.",
    h1: ["Plaster and tuckpointing in", "Kirkwood."],
    intro: "Tuckpointing, plaster repair, historic plaster restoration and stucco for homes and businesses in Kirkwood.",
    homes:
      "One of the oldest suburbs west of St. Louis, Kirkwood grew up around the railroad, and its 1890s train station is still in use. The streets near downtown have Victorian and early-1900s houses with plaster inside and brick chimneys, and the newer streets have brick and stucco from every decade since.",
    needs:
      "Older Kirkwood houses tend to need tuckpointing on brick and chimneys and careful repair of original plaster. The newer homes bring stucco repair and matching.",
    focus: ["tuckpointing", "historic-plaster-restoration", "plaster-repair", "stucco"],
    photos: [intake.pointingPorch, intake.openedToBrick, intake.chimneyFinished, intake.oldTexture],
    nearby: ["webster-groves-rock-hill-mo", "sappington-mo", "ladue-mo", "affton-mo"],
  },
  {
    slug: "webster-groves-rock-hill-mo",
    short: "Webster Groves & Rock Hill",
    county: "St. Louis County",
    places: ["Webster Groves", "Rock Hill"],
    metaTitle: "Plaster & Tuckpointing, Webster Groves",
    metaDescription:
      "Stucco, plaster repair, historic plaster restoration and tuckpointing in Webster Groves and Rock Hill, MO. See our Webster Groves stucco work. Free estimates.",
    h1: ["Stucco, plaster and tuckpointing in", "Webster Groves and Rock Hill."],
    intro: "Stucco, plaster repair, historic plaster restoration and tuckpointing for homes and businesses in Webster Groves and Rock Hill.",
    homes:
      "Webster Groves has some of the best-kept old houses in St. Louis County: Victorian and Craftsman homes on big, tree-shaded lots, many with original plaster, deep porches and stucco. Next door along Manchester Road, Rock Hill is mostly brick houses from the early and middle 1900s.",
    needs:
      "Houses like these call for traditional stucco matched to the old, original plaster restored rather than replaced, and tuckpointing on brick homes and chimneys.",
    focus: ["stucco", "historic-plaster-restoration", "plaster-repair", "tuckpointing"],
    localPhotos: [intake.websterTurret, intake.websterRear],
    photos: [intake.oldTexture, { ...intake.laurelFinished, caption: "An entry arch with a laurel wreath in the gable." }, intake.openedToBrick, intake.pointingPorch],
    nearby: ["kirkwood-mo", "richmond-heights-mo", "affton-mo", "south-city-tower-grove"],
  },
  {
    slug: "university-city-mo",
    short: "University City",
    county: "St. Louis County",
    places: ["University City"],
    metaTitle: "Plaster & Tuckpointing, University City",
    metaDescription:
      "Plaster repair, ornamental plaster, tuckpointing and stucco in University City, MO (63130). Old plaster and brick done right. Fully insured, free estimates.",
    h1: ["Plaster and tuckpointing in", "University City."],
    intro: "Plaster repair, ornamental plaster, tuckpointing and stucco for homes and businesses in University City, ZIP 63130.",
    homes:
      "University City was laid out in the early 1900s, and a lot of it still looks the part: brick and stucco houses from the 1910s to the '30s, solid old apartment buildings, and the storefronts of the Delmar Loop.",
    needs:
      "That means old plaster walls and ceilings, cornices and medallions worth saving, hundred-year-old brick that needs repointing, and stucco and brick storefronts.",
    focus: ["plaster-repair", "ornamental-plaster", "tuckpointing", "stucco"],
    photos: [photos.castOrnament, intake.underWindow, photos.tudorCrew, intake.storefront],
    nearby: ["clayton-mo", "forest-park-lindell", "richmond-heights-mo", "ladue-mo"],
  },
  {
    slug: "forest-park-lindell",
    short: "Forest Park & Lindell",
    county: "City of St. Louis",
    places: ["Forest Park", "Lindell Boulevard"],
    metaTitle: "Plaster & Tuckpointing near Forest Park",
    metaDescription:
      "Ornamental and historic plaster restoration, plaster repair and tuckpointing along Lindell and the Forest Park area, St. Louis 63112. Free estimates.",
    h1: ["Plaster and tuckpointing near", "Forest Park."],
    intro: "Ornamental plaster, historic plaster restoration, plaster repair and tuckpointing along Lindell and the Forest Park area, ZIP 63112.",
    homes:
      "The big houses and apartment buildings north of Forest Park, along and off Lindell, went up in the years around the 1904 World's Fair. They were built with plaster ceilings, cornices and medallions inside, and brick and stone outside that's now well over a century old.",
    needs:
      "Houses like these are where ornamental and historic plaster work matters most: cornices re-run, medallions recast, original walls saved. Outside, it's tuckpointing on old brick and stone.",
    focus: ["ornamental-plaster", "historic-plaster-restoration", "plaster-repair", "tuckpointing"],
    photos: [photos.ornamentSet, photos.plastererCeiling, intake.corniceToRebuild, photos.stoneFoundation],
    nearby: ["university-city-mo", "clayton-mo", "south-city-tower-grove", "richmond-heights-mo"],
  },
  {
    slug: "ladue-mo",
    short: "Ladue",
    county: "St. Louis County",
    places: ["Ladue"],
    metaTitle: "Plaster & Tuckpointing in Ladue, MO",
    metaDescription:
      "Plaster repair, ornamental plaster, stucco and masonry in Ladue, MO (63124). High-end work by a sixth-generation family business. Free estimates.",
    h1: ["Plaster, stucco and masonry in", "Ladue."],
    intro: "Plaster repair, ornamental plaster, stucco and masonry for homes in Ladue, ZIP 63124.",
    homes:
      "Ladue is large houses on large lots, many built between the 1920s and the 1960s in brick, stone and stucco, with plaster inside.",
    needs:
      "Houses like these deserve repairs that can't be seen: plaster matched by hand, cornices and detail copied from the original, stucco blended old to new, and brick and stone work that looks like it was always there.",
    focus: ["plaster-repair", "ornamental-plaster", "stucco", "masonry-repair"],
    photos: [photos.gothicCeiling, intake.surroundFinished, photos.spanishStucco, intake.stoneArch],
    nearby: ["clayton-mo", "richmond-heights-mo", "kirkwood-mo", "university-city-mo"],
  },
  {
    slug: "chesterfield-mo",
    short: "Chesterfield",
    county: "St. Louis County",
    places: ["Chesterfield"],
    metaTitle: "EIFS & Stucco in Chesterfield, MO",
    metaDescription:
      "EIFS, stucco, masonry and waterproofing in Chesterfield, MO. See our brick pillar and wall work in Chesterfield. Fully insured, free estimates: (314) 726-6359.",
    h1: ["EIFS, stucco and masonry in", "Chesterfield."],
    intro: "EIFS, stucco, masonry and waterproofing for homes and businesses in Chesterfield, including ZIP 63005.",
    homes:
      "Most of Chesterfield is newer than the inner suburbs, with homes and commercial buildings from the 1970s on. That means a lot of EIFS and stucco, brick fronts, and brick pillars, walls and outdoor features.",
    needs:
      "Newer construction like this tends to need EIFS and stucco repaired and matched, brickwork built or rebuilt, and the joints around windows and doors sealed.",
    focus: ["eifs", "stucco", "masonry-repair", "waterproofing-caulking"],
    localPhotos: [intake.pillarWall, intake.gatePillars],
    photos: [intake.eifsBlockWall, intake.modernHouse, intake.habitatFoam, intake.entryCanopy],
    nearby: ["eureka-mo", "ladue-mo", "kirkwood-mo"],
  },
  {
    slug: "sappington-mo",
    short: "Sappington",
    county: "St. Louis County",
    places: ["Sappington"],
    metaTitle: "Tuckpointing & Masonry in Sappington, MO",
    metaDescription:
      "Tuckpointing, masonry repair, plaster repair and waterproofing in Sappington, MO (63126). Family plasterers for six generations. Free estimates.",
    h1: ["Tuckpointing and masonry in", "Sappington."],
    intro: "Tuckpointing, masonry repair, plaster repair and waterproofing for homes and businesses in Sappington, ZIP 63126.",
    homes:
      "Sappington takes its name from one of the county's earliest families, whose 1808 brick house still stands in nearby Crestwood. Today it's mostly brick ranches and bungalows from the middle of the last century, with brick chimneys and porches, and plaster inside the older ones.",
    needs:
      "Brick of that age needs its mortar joints repointed, chimneys and porch walls repaired, and water kept out. The older houses bring plaster repair.",
    focus: ["tuckpointing", "masonry-repair", "plaster-repair", "waterproofing-caulking"],
    photos: [intake.pointingChimney, intake.pointingPorch, intake.fireplaceHood, intake.underWindow],
    nearby: ["affton-mo", "kirkwood-mo", "webster-groves-rock-hill-mo", "south-city-tower-grove"],
  },
  {
    slug: "affton-mo",
    short: "Affton",
    county: "St. Louis County",
    places: ["Affton"],
    metaTitle: "Tuckpointing & Plaster in Affton, MO",
    metaDescription:
      "Tuckpointing, plaster repair, masonry and waterproofing in Affton, MO (63123). Brick repointed and old plaster repaired. Fully insured, free estimates.",
    h1: ["Tuckpointing and plaster in", "Affton."],
    intro: "Tuckpointing, plaster repair, masonry and waterproofing for homes and businesses in Affton, ZIP 63123.",
    homes:
      "Affton is solid south county brick: bungalows and ranches from the 1920s through the '50s, plus the shops and buildings along Gravois.",
    needs:
      "Brick of that age needs its joints looked after, chimneys and steps repaired, and older plaster ceilings and walls start to show their years.",
    focus: ["tuckpointing", "plaster-repair", "masonry-repair", "waterproofing-caulking"],
    photos: [intake.chimneyFinished, intake.ceilingDown, intake.storefrontBrick, photos.stoneFoundation],
    nearby: ["sappington-mo", "south-city-tower-grove", "webster-groves-rock-hill-mo", "kirkwood-mo"],
  },
  {
    slug: "south-city-tower-grove",
    short: "South City & Tower Grove",
    county: "City of St. Louis",
    places: ["South St. Louis", "Tower Grove"],
    metaTitle: "Plaster & Tuckpointing, South St. Louis",
    metaDescription:
      "Tuckpointing, plaster repair, masonry and historic plaster restoration in South City and the Tower Grove area, St. Louis 63139. Free estimates.",
    h1: ["Tuckpointing and plaster in", "South City and Tower Grove."],
    intro: "Tuckpointing, plaster repair, masonry and historic plaster restoration in South City and the Tower Grove area, including ZIP 63139.",
    homes:
      "South St. Louis is brick, block after block: bungalows, two-family flats and four-families, many of them more than a hundred years old, from the streets around Tower Grove Park out to 63139.",
    needs:
      "Old city brick, chimneys and parapets need regular tuckpointing, and inside, original plaster walls and ceilings need repairing the right way.",
    focus: ["tuckpointing", "plaster-repair", "masonry-repair", "historic-plaster-restoration"],
    photos: [photos.tudorCrew, intake.pointingChimney, intake.lathExposed, intake.windowOpening],
    nearby: ["affton-mo", "forest-park-lindell", "webster-groves-rock-hill-mo", "sappington-mo"],
  },
  {
    slug: "eureka-mo",
    short: "Eureka",
    county: "St. Louis County",
    places: ["Eureka"],
    metaTitle: "Stucco, EIFS & Masonry in Eureka, MO",
    metaDescription:
      "Stucco, EIFS, masonry and tuckpointing in Eureka, MO. Repairs matched to the house, by a sixth-generation family business. Fully insured, free estimates.",
    h1: ["Stucco, EIFS and masonry in", "Eureka."],
    intro: "Stucco, EIFS, masonry and tuckpointing for homes and businesses in Eureka.",
    homes:
      "Out along I-44 and the Meramec River, Eureka has an older downtown and plenty of newer subdivisions and commercial buildings.",
    needs:
      "Newer construction brings stucco, EIFS and brick-front work; the older homes and buildings bring tuckpointing and masonry repair.",
    focus: ["stucco", "eifs", "masonry-repair", "tuckpointing"],
    photos: [intake.modernHouse, intake.eifsBlockWall, intake.pavilionFireplace, intake.pointingPorch],
    nearby: ["chesterfield-mo", "union-mo", "washington-mo", "kirkwood-mo"],
  },
  {
    slug: "washington-mo",
    short: "Washington",
    county: "Franklin County",
    places: ["Washington"],
    metaTitle: "Tuckpointing & Masonry in Washington, MO",
    metaDescription:
      "Tuckpointing, masonry repair and historic plaster restoration in Washington, MO, for old brick homes and buildings. Fully insured, free estimates.",
    h1: ["Tuckpointing and masonry in", "Washington, Missouri."],
    intro: "Tuckpointing, masonry repair, historic plaster restoration and plaster repair in Washington, Missouri.",
    homes:
      "Washington sits on the Missouri River in Franklin County, with a historic downtown of 1800s brick buildings put up by German settlers, and older brick homes on the streets around it.",
    needs:
      "Old brick like that needs careful tuckpointing with the right mortar, and old buildings bring old plaster worth restoring.",
    focus: ["tuckpointing", "masonry-repair", "historic-plaster-restoration", "plaster-repair"],
    photos: [intake.storefrontBrick, photos.tudorCrew, intake.openedToBrick, intake.windowOpening],
    nearby: ["union-mo", "eureka-mo", "chesterfield-mo"],
  },
  {
    slug: "union-mo",
    short: "Union",
    county: "Franklin County",
    places: ["Union"],
    metaTitle: "Masonry & Tuckpointing in Union, MO",
    metaDescription:
      "Masonry repair, tuckpointing, stucco and plaster repair in Union, MO, for homes and businesses. Family owned for six generations. Free estimates.",
    h1: ["Masonry and tuckpointing in", "Union, Missouri."],
    intro: "Masonry repair, tuckpointing, stucco and plaster repair for homes and businesses in Union, Missouri.",
    homes:
      "Union is the Franklin County seat, with an older brick downtown around the county courthouse and newer homes and businesses spreading out from it.",
    needs:
      "The older brick needs repointing and masonry repair; newer buildings bring stucco work, and older homes bring plaster repair.",
    focus: ["masonry-repair", "tuckpointing", "stucco", "plaster-repair"],
    photos: [intake.stoneArch, intake.chimneyFinished, intake.freshCoat, intake.surroundFinished],
    nearby: ["washington-mo", "eureka-mo", "chesterfield-mo"],
  },
];

export const areas: Area[] = business.serviceTowns.map((t) => {
  const c = content.find((x) => x.slug === t.slug);
  if (!c) throw new Error(`No area page content for ${t.slug}`);
  return { ...c, name: t.name, zip: "zip" in t ? t.zip : undefined };
});

// Every nearby link must point at a real page.
for (const a of areas) for (const n of a.nearby) town(n);

/** schema.org places for an area. Neighborhoods in the City of St. Louis are named with the city. */
export const areaPlaces = (a: Area) =>
  a.places.map((p) => ({ "@type": "Place", name: a.county === "City of St. Louis" ? `${p}, St. Louis, MO` : `${p}, MO` }));

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);

export const areaHref = (slug: string) => `/areas/${slug}`;
