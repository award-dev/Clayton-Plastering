import { intake, type Photo } from "./projects";

// "The craft": plain explanations of how each trade is done properly, written for this preview from standard
// trade practice. Nothing here is a claim about prices, products or speed.
// TODO(client): Jesse to read these over and correct anything that isn't how Clayton does it.

export type Craft = { id: string; trade: string; title: string; steps: { name: string; body: string }[]; why: string; photo: Photo };

export const craft: Craft[] = [
  {
    id: "craft-plaster",
    trade: "Plaster",
    title: "Built up in coats, by hand.",
    steps: [
      { name: "Scratch coat", body: "Pressed into the lath or masonry so it grips, then scored to give the next coat a hold." },
      { name: "Brown coat", body: "Builds the wall out straight and true. This is where the hand and the eye matter most." },
      { name: "Finish coat", body: "A thin last coat, troweled smooth or textured to match the walls around it." },
    ],
    why: "Old St. Louis walls were plastered over wood lath in layers like these. A repair that lasts rebuilds the layers instead of hiding the damage under a skim of patch, then matches the texture so the repair disappears.",
    photo: intake.openedToBrick,
  },
  {
    id: "craft-tuckpointing",
    trade: "Tuckpointing",
    title: "Out with the tired mortar.",
    steps: [
      { name: "Grind out", body: "Worn, cracked mortar comes out of the joints to a sound depth, without chipping the brick." },
      { name: "Pack", body: "New mortar, matched to the old in color, is packed in firmly, deep joints in more than one pass." },
      { name: "Tool", body: "Each joint is struck to the same profile as the rest of the wall, so the repair reads as one wall." },
    ],
    why: "Mortar is meant to be the part that wears out. On older, softer brick the new mortar has to be softer than the brick, so the joints take the weather and the brick doesn't.",
    photo: intake.pointingChimney,
  },
  {
    id: "craft-masonry",
    trade: "Masonry",
    title: "Brick by brick.",
    steps: [
      { name: "Cut out", body: "Cracked, crumbling or loose brick and stone come out carefully, with the sound work around them left alone." },
      { name: "Match", body: "Replacement brick is matched as closely as possible in size, color and texture." },
      { name: "Lay", body: "Each unit is set in a full bed of mortar, level and plumb with the wall around it." },
    ],
    why: "The same care goes into a chimney, a hearth, a garden wall or a glass block window: a repair should look like it was part of the original build.",
    photo: intake.storefrontBrick,
  },
  {
    id: "craft-stucco",
    trade: "Stucco & EIFS",
    title: "The layers you never see.",
    steps: [
      { name: "Traditional stucco", body: "Three coats over lath or masonry: scratch, brown and finish, each left to cure before the next." },
      { name: "EIFS", body: "Insulation board on the wall, a base coat with reinforcing mesh pressed in, then the finish coat." },
      { name: "Finish", body: "Either way, the texture you see last is matched to the house, from smooth to heavy hand-troweled." },
    ],
    why: "What's under the finish is what keeps water out and keeps the wall from cracking. Matching new stucco to old is where experience shows.",
    photo: intake.habitatFoam,
  },
];
