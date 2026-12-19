import { intake, photos, type GalleryItem, type Photo } from "./projects";

// One page per service, at /services/<slug>. Services come from the client's intake (Dec 2026).
// Excluded by the client: drywall. It must not appear on any page, in alt text, schema or meta.
//
// Facts about the business come from the intake, the old website or the family's own photos.
// "Signs", "how it's done" and FAQ answers are plain explanations of standard trade practice written for the
// preview; none of it is a claim about prices, speed or products.
// TODO(client): Jesse to read every service page over and correct anything that isn't how Clayton does it.

export type ServicePage = {
  slug: string;
  /** Name used in links, cards and breadcrumbs. */
  name: string;
  /** Page part of the <title>; the layout adds " | Clayton Plastering". Keep it under ~38 characters. */
  metaTitle: string;
  /** 140–160 characters. */
  metaDescription: string;
  /** One sentence for cards on the services index and the town pages. */
  summary: string;
  kicker: string;
  /** H1, split so the second half can be set in italic. */
  h1: [string, string];
  intro: string;
  hero: Photo | { pair: [Photo, Photo]; caption: string };
  signs: string[];
  work: { name: string; body: string }[];
  process: { name: string; body: string }[];
  why: string;
  photos: GalleryItem[];
  /** Name of a review in reviews.ts, plus a pull-quote that must be an exact substring of its text. */
  review?: { name: string; pull: string };
  faqs: { q: string; a: string }[];
  related: string[];
  /** The home page plate (services.ts) that links here. A plate can link to more than one page. */
  plate?: string;
};

const cost = {
  q: "How much does it cost?",
  a: "Every job is different, so we don't post prices. Estimates are free: call, text us a photo, or send the quote form, and we'll come look.",
};

export const servicePages: ServicePage[] = [
  {
    slug: "plaster-repair",
    name: "Plaster repair",
    metaTitle: "Plaster Repair in St. Louis, MO",
    metaDescription:
      "Plaster wall and ceiling repair in St. Louis: water damage, cracks, holes and sagging ceilings, with the texture matched so the patch disappears. Free estimates.",
    summary: "Cracks, holes, water damage and sagging ceilings, repaired in plaster and matched to the wall around them.",
    kicker: "Plaster repair · St. Louis",
    h1: ["Plaster repair in", "St. Louis."],
    intro:
      "The ceiling the tub leaked through. The crack that comes back every time you paint. The hole the plumber left. We repair plaster with plaster, in coats, and match the texture so the patch disappears.",
    hero: { pair: [intake.surroundBefore, intake.surroundAfter], caption: "A fireplace surround, before and after." },
    signs: [
      "Cracks that keep coming back after you paint over them",
      "A ceiling that sags, bulges or sounds hollow when you press it. Keep people out from under it and call",
      "Stains, bubbling or soft spots after a leak",
      "Holes left by plumbing, electrical or heating work",
      "Plaster that has come loose from the lath behind it",
    ],
    work: [
      { name: "Water-damaged plaster", body: "Once the leak is fixed and the wall has dried, the damaged plaster comes out back to sound material and is rebuilt in coats." },
      { name: "Cracks and loose plaster", body: "Cracks are opened up and filled properly, and loose plaster is secured or replaced, so the crack doesn't come back through the paint." },
      { name: "Holes and openings", body: "Openings left by other trades are filled in plaster and finished flush with the wall." },
      { name: "Ceilings", body: "Sagging and fallen plaster ceilings repaired, from one patch to a whole room." },
      { name: "Texture matching", body: "Smooth, sand, swirl, heavy knife or hand-troweled: the finish coat is matched to the walls around it." },
    ],
    process: [
      { name: "Open up", body: "Damaged and loose plaster comes out back to sound plaster, lath or masonry. Sound plaster stays." },
      { name: "Build back", body: "New plaster goes on in coats, a base that grips and builds the wall out true, then a finish." },
      { name: "Match", body: "The finish coat is worked to the texture of the wall around it, so the repair doesn't show." },
    ],
    why: "A repair that lasts rebuilds the layers instead of hiding the damage under a skim of patch. Matching the texture is what makes it disappear.",
    photos: [
      { pair: [photos.fireplaceBefore, photos.fireplaceAfter], caption: "A living room wall around the fireplace, replastered." },
      intake.ceilingDown,
      intake.lathExposed,
      intake.underWindow,
      intake.surroundFinished,
      intake.troweledColumn,
    ],
    review: { name: "Shelley Welsch", pull: "major plastering throughout our 91-year-old home" },
    faqs: [
      {
        q: "Can old plaster be repaired, or does it have to come out?",
        a: "Most old plaster can be repaired in place. Loose areas are secured or replaced, and damaged areas are rebuilt in coats. If a section is past saving, we'll tell you at the estimate.",
      },
      {
        q: "Will the patch match the rest of the wall?",
        a: "That's the point of doing it in plaster. The finish coat is matched to the texture around it, from smooth to heavy knife, so once it's painted the patch disappears.",
      },
      {
        q: "What should I do about a water-damaged ceiling?",
        a: "Get the leak fixed first and let things dry out. If the ceiling is sagging or bulging, keep people and pets out from under it. Then send us a photo.",
      },
      cost,
    ],
    related: ["historic-plaster-restoration", "ornamental-plaster", "waterproofing-caulking"],
    plate: "plaster-repair",
  },
  {
    slug: "ornamental-plaster",
    name: "Ornamental plaster",
    metaTitle: "Ornamental Plaster Repair, St. Louis",
    metaDescription:
      "Cornice repair, ceiling medallions, moldings, niches and arches in St. Louis. Ornamental plaster run and cast by hand to match the original. Free estimates.",
    summary: "Cornices, medallions, moldings, niches and arches, run and cast by hand to match what's there.",
    kicker: "Cornices · medallions · moldings",
    h1: ["Ornamental plaster,", "cast and run by hand."],
    intro:
      "When a section of cornice breaks off or a ceiling medallion cracks, we make a new piece that matches and set it so you can't find the seam. We also run new cornices and add detail to plain rooms, for homes, churches and businesses around St. Louis.",
    hero: { pair: [photos.corniceDamaged, photos.corniceRestored], caption: "Park Royal ballroom, 2025: a broken cornice corner, cast and set back." },
    signs: [
      "A cornice with a missing, cracked or broken section",
      "A ceiling medallion that's cracked, crumbling or coming loose",
      "Ornament damaged by a leak or by work in the room above",
      "A room that lost its original detail, and you want it back",
      "A plain room that needs a cornice, niche or arch",
    ],
    work: [
      { name: "Cornice repair", body: "Missing sections are run in place with a template cut to the cornice's exact profile, then blended into the old work." },
      { name: "New cornices", body: "Plain or decorated cornices run in plaster, for a room that never had one or lost it." },
      { name: "Ceiling medallions", body: "Damaged medallions repaired, or a new one cast to match and set." },
      { name: "Moldings, niches, arches and ribbed ceilings", body: "Crown and window moldings, curved and detailed work for walls and ceilings." },
      { name: "Architectural enhancements", body: "Adding detail to a room: a cornice, a niche, an arch or a medallion that looks like it was always there." },
    ],
    process: [
      { name: "Take the profile", body: "A template is cut to match the existing cornice, or a mold is taken from a sound piece of the ornament." },
      { name: "Run or cast", body: "Cornices are run in wet plaster with the template. Ornaments are cast in the mold and left to set." },
      { name: "Set and blend", body: "The new work is set in place, and the joints are filled and tooled until old and new read as one." },
    ],
    why: "Ornamental plaster is a big part of what gives an old St. Louis room its character, and it's the first thing a cheap repair loses. Copying the original by hand is how you make it match.",
    photos: [photos.castOrnament, photos.ornamentSet, photos.plastererCeiling, photos.gothicCeiling, intake.corniceDamagedCorner, photos.archedDoorway, photos.churchAltar, intake.corniceToRebuild],
    faqs: [
      {
        q: "Can you match a cornice that's 100 years old?",
        a: "That's most of what this work is. The profile is copied from the cornice that's already there, so the new section matches the old one.",
      },
      {
        q: "Can a ceiling medallion be repaired, or does it need replacing?",
        a: "Many can be repaired. If one is too far gone, a new one can be cast to match. We'll look at it at the free estimate.",
      },
      {
        q: "Do you do ornamental work for churches and businesses?",
        a: "Yes. Along with homes, we've done plaster work in churches, a ballroom and commercial buildings around St. Louis.",
      },
      cost,
    ],
    related: ["historic-plaster-restoration", "plaster-repair"],
    plate: "ornamental",
  },
  {
    slug: "historic-plaster-restoration",
    name: "Historic plaster restoration",
    metaTitle: "Historic Plaster Restoration, St. Louis",
    metaDescription:
      "Historic plaster restoration for older St. Louis homes and buildings: original plaster saved, repaired over lath and matched by hand. Free estimates.",
    summary: "Original plaster in older homes and buildings, saved where it's sound and rebuilt the traditional way where it isn't.",
    kicker: "Historic plaster restoration · St. Louis",
    h1: ["Historic plaster,", "restored, not replaced."],
    intro:
      "St. Louis is full of houses with their original plaster on wood lath. We repair it the way it was built, coat by coat, so an old house keeps what makes it old. Six generations of the same family have been doing this work here.",
    hero: intake.openedToBrick,
    signs: [
      "You own an older home and want to keep the original plaster",
      "Plaster damaged during a renovation, rewiring or plumbing job",
      "Cracks, bulges or loose plaster in an old house",
      "Cornices, medallions or other detail that need saving",
      "An old building where the repair has to match the original",
    ],
    work: [
      { name: "Saving original plaster", body: "Sound plaster stays. Loose areas are secured, and only what has failed comes out." },
      { name: "Rebuilding over lath", body: "Where plaster has to be replaced, it goes back on in coats over the lath or masonry, the way the wall was first built." },
      { name: "Matching old finishes", body: "Old walls have their own texture. The finish coat is matched by hand." },
      { name: "Detail and ornament", body: "Cornices, medallions and moldings repaired or recast to match the original." },
    ],
    process: [
      { name: "Look first", body: "We work out what's sound and what has failed before anything comes off the wall." },
      { name: "Keep what's sound", body: "Original plaster that's still good stays where it is, and loose plaster is secured." },
      { name: "Rebuild and match", body: "Failed areas are rebuilt in coats and finished to match the old work around them." },
    ],
    why: "Original plaster is solid, quiet and part of the house's history. Restoring it means repairing only what has failed, so the rest of the house stays as it was built.",
    photos: [intake.lathExposed, intake.ceilingDown, photos.flashlight, photos.tapedOut, photos.scoredWall, intake.corniceToRebuild],
    review: { name: "Shelley Welsch", pull: "did additional needed work that their experienced eyes could see" },
    faqs: [
      {
        q: "Should I keep my original plaster?",
        a: "If it can be saved, it's usually worth saving: it's solid, it's quiet and it belongs to the house. We'll tell you what can be kept at the free estimate.",
      },
      {
        q: "Can you repair just part of a wall?",
        a: "Yes. Repairing only what has failed is the point of restoration. The new plaster is matched so you can't see where it starts.",
      },
      cost,
    ],
    related: ["ornamental-plaster", "plaster-repair", "tuckpointing"],
    plate: "plaster-repair",
  },
  {
    slug: "tuckpointing",
    name: "Tuckpointing",
    metaTitle: "Tuckpointing in St. Louis, MO",
    metaDescription:
      "Tuckpointing in St. Louis for brick homes, chimneys, porches, stone foundations and commercial buildings, with mortar matched to the old. Free estimates.",
    summary: "Worn mortar ground out and repointed on brick homes, chimneys, porches, foundations and storefronts.",
    kicker: "Tuckpointing · St. Louis",
    h1: ["Tuckpointing in", "St. Louis."],
    intro:
      "St. Louis is a brick town, and brick needs mortar. We grind out worn joints and repoint them on homes, chimneys, porches, stone foundations and commercial buildings, with new mortar matched to the old.",
    hero: { pair: [photos.chimneyBefore, photos.chimneyAfter], caption: "A chimney, before and after tuckpointing." },
    signs: [
      "Mortar that's crumbling, sandy or sitting back from the face of the brick",
      "Cracks running through the mortar joints",
      "Gaps you can push a key into",
      "Damp spots, peeling paint or flaking plaster inside along a brick wall",
      "A chimney with loose or missing mortar near the top",
    ],
    work: [
      { name: "Brick homes and buildings", body: "Whole walls or just the worst areas, on houses, flats and commercial buildings." },
      { name: "Chimneys", body: "Chimneys take the worst of the weather. We repoint them and rebuild loose brick where needed." },
      { name: "Stone foundations", body: "Old stone foundations repointed so they keep doing their job." },
      { name: "Porches, steps and garden walls", body: "The brick around the house that people lean on, sit on and walk past every day." },
      { name: "Storefronts", body: "Brick facades and storefronts for businesses." },
    ],
    process: [
      { name: "Grind out", body: "Worn, cracked mortar comes out of the joints to a sound depth, without chipping the brick." },
      { name: "Pack", body: "New mortar, matched to the old in color, is packed in firmly, deep joints in more than one pass." },
      { name: "Tool", body: "Each joint is struck to the same profile as the rest of the wall, so the repair reads as one wall." },
    ],
    why: "Mortar is meant to be the part that wears out. On older, softer brick the new mortar has to be softer than the brick, so the joints take the weather and the brick doesn't.",
    photos: [intake.pointingChimney, intake.chimneyFinished, intake.pointingPorch, photos.tudorCrew, photos.stoneFoundation, photos.tudorFront],
    faqs: [
      {
        q: "Is tuckpointing the same as repointing?",
        a: "In St. Louis people use the words for the same job: grinding out worn mortar and packing in new. Strictly, tuckpointing also adds a fine line of contrasting mortar to sharpen the joints, but most people say tuckpointing either way.",
      },
      {
        q: "How do I know if my brick needs tuckpointing?",
        a: "Look for mortar that's crumbling, cracked or set back from the brick, and for damp or flaking plaster on the inside of brick walls. Send us a photo and we'll tell you what we see.",
      },
      {
        q: "Will the new mortar match?",
        a: "New mortar is matched to the old in color, and the joints are tooled to the same profile as the rest of the wall.",
      },
      cost,
    ],
    related: ["masonry-repair", "waterproofing-caulking", "historic-plaster-restoration"],
    plate: "tuckpointing",
  },
  {
    slug: "masonry-repair",
    name: "Masonry & brick repair",
    metaTitle: "Masonry & Brick Repair in St. Louis, MO",
    metaDescription:
      "Masonry repair and restoration in St. Louis: brick repair and brick laying, hearth repair, stone work and glass block installation. Fully insured. Free estimates.",
    summary: "Brick repair and brick laying, hearths, stone work and glass block, done to look like part of the original build.",
    kicker: "Masonry repair & brickwork · St. Louis",
    h1: ["Masonry and brick repair,", "brick by brick."],
    intro:
      "From cutting out a few damaged bricks to laying new brick, plus the hearths, stone and glass block around the house. Masonry repair and restoration for homes and businesses around St. Louis.",
    hero: intake.storefrontBrick,
    signs: [
      "Cracked, crumbling or loose brick",
      "Brick faces that are flaking or breaking off",
      "A cracked or loose hearth or fireplace surround",
      "Steps, porch walls or pillars coming apart",
      "Old basement or bathroom windows you'd like replaced with glass block",
    ],
    work: [
      { name: "Brick repair and replacement", body: "Damaged brick cut out and replaced with the closest match we can find in size, color and texture." },
      { name: "Brick laying", body: "New brick walls, pillars, steps and features, laid to suit the house." },
      { name: "Hearth repair", body: "Cracked or loose hearths and brick fireplace surrounds rebuilt." },
      { name: "Stone work", body: "Stone arches, walls and outdoor fireplaces." },
      { name: "Glass block installation", body: "Glass block windows laid in mortar, often in place of old basement windows. They let the light in and keep the opening solid." },
    ],
    process: [
      { name: "Cut out", body: "Cracked, crumbling or loose brick and stone come out carefully, and the sound work around them is left alone." },
      { name: "Match", body: "Replacement brick is matched as closely as possible in size, color and texture." },
      { name: "Lay", body: "Each unit is set in a full bed of mortar, level and plumb with the wall around it." },
    ],
    why: "The same care goes into a chimney, a hearth, a garden wall or a glass block window: a repair should look like it was part of the original build.",
    photos: [intake.windowOpening, intake.pavilionFireplace, intake.stoneArch, intake.pillarWall, intake.gatePillars, intake.fireplaceHood],
    faqs: [
      {
        q: "Can you match my existing brick?",
        a: "Replacement brick is matched as closely as possible in size, color and texture. Some old brick isn't made any more, so we'll talk through the best match at the estimate.",
      },
      {
        q: "Do you install glass block windows?",
        a: "Yes. Glass block is laid in mortar like brick, so it's masonry work. Send us the window sizes or a photo for an estimate.",
      },
      {
        q: "Do you repair fireplaces and hearths?",
        a: "Yes, the brick and stone: hearths, fireplace surrounds and outdoor fireplaces.",
      },
      cost,
    ],
    related: ["tuckpointing", "waterproofing-caulking", "stucco"],
    plate: "masonry",
  },
  {
    slug: "stucco",
    name: "Stucco repair",
    metaTitle: "Stucco Repair in St. Louis, MO",
    metaDescription:
      "Stucco repair and new stucco in St. Louis: cracks and damage repaired, old textures matched, foundations and storefronts finished. Free estimates, fully insured.",
    summary: "Traditional stucco repaired and matched to the old, or new stucco from scratch, on homes, foundations and storefronts.",
    kicker: "Stucco · St. Louis",
    h1: ["Stucco repair in", "St. Louis."],
    intro:
      "Traditional stucco on homes, additions, foundations and storefronts. We repair cracked and damaged stucco and match it to what's there, down to hundred-year-old textures, or put new stucco on from scratch.",
    hero: { pair: [intake.laurelDuring, intake.laurelFinished], caption: "An entry arch with a laurel wreath in the gable, during and after." },
    signs: [
      "Cracks in the stucco, especially around windows and doors",
      "Pieces missing, or stucco that sounds hollow when you tap it",
      "Stains or soft spots that could mean water behind the wall",
      "An addition or repair that has to match an old stucco house",
      "A bare block or concrete foundation you'd like finished",
    ],
    work: [
      { name: "Stucco repair and matching", body: "Damaged areas cut back to sound stucco and rebuilt, with the texture matched by hand." },
      { name: "Traditional three-coat stucco", body: "Scratch, brown and finish coats over lath or masonry, for new walls and additions." },
      { name: "A fresh coat over old stucco", body: "Tired walls brought back with a new coat over the old." },
      { name: "Foundation stucco", body: "Bare block or concrete foundations finished in stucco." },
      { name: "Commercial facades", body: "Storefronts and commercial buildings, including stucco scored to look like stone." },
    ],
    process: [
      { name: "Cut back", body: "Loose and damaged stucco comes out back to sound material, and the edges are prepared so the new work bonds." },
      { name: "Coat", body: "Scratch, brown and finish coats, each left to cure before the next." },
      { name: "Match", body: "The finish is matched to the house, from smooth to heavy hand-troweled." },
    ],
    why: "What's under the finish is what keeps water out and keeps the wall from cracking. Matching new stucco to old is where experience shows.",
    photos: [intake.websterTurret, intake.oldTexture, { pair: [intake.spanishScaffold, intake.spanishFinished], caption: "A Spanish-style house, during and after." }, intake.freshCoat, intake.storefront, photos.commercialBlock, photos.spanishRear, photos.stuccoChimney],
    review: { name: "Leslie E. Weinberg", pull: "They did a superior job on blending the old stucco with the new." },
    faqs: [
      {
        q: "Can you match old stucco?",
        a: "Yes. Matching new stucco to old is a big part of what we do, and the texture is matched by hand. We'll talk about color at the estimate.",
      },
      {
        q: "What's the difference between stucco and EIFS?",
        a: "Traditional stucco is a cement-based plaster put on in coats over lath or masonry. EIFS is a layered system: insulation board, a mesh-reinforced base coat and a finish coat. They can look alike from the street, but they're built and repaired differently. We do both.",
      },
      {
        q: "Why is my stucco cracking?",
        a: "Fine cracks come with age and movement. Bigger cracks, or cracks with staining around them, can mean water is getting in. Send us a photo and we'll tell you what we see.",
      },
      cost,
    ],
    related: ["eifs", "masonry-repair", "waterproofing-caulking"],
    plate: "stucco-eifs",
  },
  {
    slug: "eifs",
    name: "EIFS",
    metaTitle: "EIFS Repair & Installation, St. Louis",
    metaDescription:
      "EIFS (exterior insulation and finish system) repair and installation in St. Louis for homes and businesses: holes, cracks and damage fixed. Free estimates.",
    summary: "Exterior insulation and finish systems repaired and installed on homes and commercial buildings.",
    kicker: "EIFS · synthetic stucco · St. Louis",
    h1: ["EIFS repair and", "installation."],
    intro:
      "EIFS, short for exterior insulation and finish system and sometimes called synthetic stucco, is the insulated stucco-look finish on many newer homes and commercial buildings. We repair damaged EIFS and install new systems around St. Louis.",
    hero: intake.eifsBlockWall,
    signs: [
      "Holes or dents. EIFS is softer than traditional stucco and can be punctured",
      "Cracks, especially at windows, doors and corners",
      "Sections that are bulging or pulling away from the wall",
      "Stains or soft spots that could mean water behind the finish",
      "Damage from ladders, mowers or landscaping",
    ],
    work: [
      { name: "EIFS repair", body: "Damaged sections cut out and rebuilt in layers, board, base coat with mesh and finish, then blended into the wall around them." },
      { name: "New EIFS", body: "Full systems for homes and commercial buildings, including over block walls." },
      { name: "Finish matching", body: "Repairs finished to match the texture of the existing wall." },
      { name: "Sealing at openings", body: "Joints around windows, doors and other openings caulked and sealed." },
    ],
    process: [
      { name: "Board", body: "Insulation board is fastened to the wall." },
      { name: "Base coat and mesh", body: "A base coat goes on with reinforcing mesh pressed into it, which gives the system its strength." },
      { name: "Finish", body: "The finish coat goes on last, textured to match." },
    ],
    why: "EIFS works when every layer and every joint is right. The edges, around windows, doors and anything that passes through the wall, are where repairs need the most care.",
    photos: [intake.habitatFoam, intake.habitatBaseCoat, intake.commercialLift, intake.entryCanopy, intake.modernHouse, intake.scoredWall, photos.modernTownhomes],
    faqs: [
      {
        q: "Is EIFS the same as stucco?",
        a: "No. They can look alike, but EIFS is a layered system with insulation board behind a mesh-reinforced base coat and a finish coat, while traditional stucco is cement-based plaster put on in coats. We work on both.",
      },
      {
        q: "Can damaged EIFS be repaired, or does the whole wall need redoing?",
        a: "Damaged areas can usually be cut out and repaired without redoing the whole wall. We'll tell you what we find at the estimate.",
      },
      {
        q: "Why does EIFS get holes in it?",
        a: "The insulation board behind the finish is softer than masonry, so a hard knock can dent or puncture it. Small holes are worth fixing quickly so water can't get in behind.",
      },
      cost,
    ],
    related: ["stucco", "waterproofing-caulking"],
    plate: "stucco-eifs",
  },
  {
    slug: "waterproofing-caulking",
    name: "Waterproofing & caulking",
    metaTitle: "Masonry Waterproofing, St. Louis",
    metaDescription:
      "Masonry waterproofing and caulking in St. Louis: brick, stone and stucco sealed, and the joints around windows, doors and openings caulked. Free estimates.",
    summary: "Brick, stone and stucco sealed, and the joints and openings where water gets in caulked.",
    kicker: "Waterproofing & caulking · St. Louis",
    h1: ["Masonry waterproofing", "and caulking."],
    intro:
      "The unglamorous work that keeps the rest standing: sealing brick, stone and stucco walls, and caulking the joints and openings where water gets in, on homes and businesses around St. Louis.",
    hero: photos.stoneFoundation,
    signs: [
      "Damp patches on inside walls after rain",
      "Peeling paint or flaking plaster on the inside of an outside wall",
      "Old caulk that's cracked, shrunken or missing around windows and doors",
      "White, powdery deposits on brick",
      "Gaps where brick, stucco and trim meet",
    ],
    work: [
      { name: "Masonry waterproofing", body: "Brick, stone and stucco walls treated to shed water once the joints and cracks are sound." },
      { name: "Caulking joints and openings", body: "Old caulk cut out and new sealant run around windows, doors and the joints between brick, stucco and trim." },
      { name: "Repairs first", body: "Open mortar joints and cracked stucco are repaired before anything is sealed. We do that work too." },
    ],
    process: [
      { name: "Find it", body: "We look for where the water is getting in: joints, cracks, gaps or openings." },
      { name: "Fix it", body: "Mortar joints, cracks and damaged areas are repaired." },
      { name: "Seal it", body: "Joints and openings are caulked, and the wall is treated where it needs it." },
    ],
    why: "A sealer can't fix a wall with open joints and cracks. The lasting fix is to repair the masonry first and then seal it, which is why tuckpointing, stucco and caulking belong together.",
    photos: [intake.pointingPorch, intake.chimneyFinished, intake.entryCanopy, photos.tudorFront],
    faqs: [
      {
        q: "Will a sealer stop water coming through my brick?",
        a: "Not on its own if the water is getting in through cracks or open mortar joints. Those need repairing first. Send us photos of the wall, inside and out, and we'll tell you what we see.",
      },
      {
        q: "When should caulk be replaced?",
        a: "When it's cracked, shrunken, hard or pulling away from either side of the joint. Caulk is cheap; the water damage it prevents isn't.",
      },
      cost,
    ],
    related: ["tuckpointing", "stucco", "masonry-repair"],
    plate: "waterproofing",
  },
];

export const servicePageBySlug = (slug: string) => servicePages.find((s) => s.slug === slug);

export const serviceHref = (slug: string) => `/services/${slug}`;
