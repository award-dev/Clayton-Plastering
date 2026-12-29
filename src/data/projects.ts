import type { StaticImageData } from "next/image";

import oldCrew from "@/assets/heritage/old-plastering-crew.jpg";
import corniceRestored from "@/assets/ballroom/cornice-restored-corner.jpg";
import corniceDamaged from "@/assets/ballroom/cornice-damaged-corner.jpg";
import castOrnament from "@/assets/ballroom/cast-ornament-on-bench.jpg";
import ornamentSet from "@/assets/ballroom/ornament-set-in-ceiling.jpg";
import plastererCeiling from "@/assets/ballroom/plasterer-at-ceiling.jpg";
import ballroomScaffold from "@/assets/ballroom/ballroom-on-scaffold.jpg";
import flashlight from "@/assets/raking/flashlight-on-wall.jpg";
import tapedOut from "@/assets/raking/panels-taped-out.jpg";
import scoredWall from "@/assets/raking/scored-wall-finished.jpg";
import fireplaceBefore from "@/assets/services/fireplace-wall-before.jpg";
import fireplaceAfter from "@/assets/services/fireplace-wall-after.jpg";
import gothicCeiling from "@/assets/services/gothic-rib-ceiling.jpg";
import spanishStucco from "@/assets/services/spanish-revival-stucco.jpg";
import tudorCrew from "@/assets/services/tudor-tuckpointing-crew.jpg";
import chimneyBefore from "@/assets/services/chimney-before.jpg";
import chimneyAfter from "@/assets/services/chimney-after.jpg";
import commercialBlock from "@/assets/services/commercial-stucco-block.jpg";
import stoneFoundation from "@/assets/services/stone-foundation-wall.jpg";
import spanishRear from "@/assets/work/spanish-revival-rear.jpg";
import tudorFront from "@/assets/work/tudor-brick-front.jpg";
import cinema from "@/assets/work/cinema-facade.jpg";
import churchAltar from "@/assets/work/church-altar-arch.jpg";
import outdoorKitchen from "@/assets/work/outdoor-kitchen-stucco.jpg";
import stuccoChimney from "@/assets/work/stucco-house-tall-chimney.jpg";
import turret from "@/assets/work/turret-stucco-scaffold.jpg";
import archedDoorway from "@/assets/work/arched-doorway-texture.jpg";
import brownCoat from "@/assets/work/commercial-brown-coat.jpg";
import modernTownhomes from "@/assets/work/modern-stucco-townhomes.jpg";

// Photos the family sent with their intake form, Dec 2026. Saved under src/assets/intake/{category}/.
import i_adamsWilliamsonAd from "@/assets/intake/heritage/adams-williamson-ad-1973.jpg";
import i_surroundBefore from "@/assets/intake/plaster/fireplace-surround-before.jpg";
import i_surroundAfter from "@/assets/intake/plaster/fireplace-surround-after.jpg";
import i_ceilingDown from "@/assets/intake/plaster/ceiling-down-to-lath.jpg";
import i_corniceDamagedCorner from "@/assets/intake/plaster/cornice-corner-damaged.jpg";
import i_corniceToRebuild from "@/assets/intake/plaster/cornice-and-wall-to-rebuild.jpg";
import i_openedToBrick from "@/assets/intake/plaster/plaster-opened-to-brick.jpg";
import i_lathExposed from "@/assets/intake/plaster/ceiling-lath-exposed.jpg";
import i_underWindow from "@/assets/intake/plaster/plaster-under-window.jpg";
import i_surroundFinished from "@/assets/intake/plaster/fireplace-surround-finished.jpg";
import i_troweledColumn from "@/assets/intake/plaster/troweled-fireplace-column.jpg";
import i_modernHouse from "@/assets/intake/stucco/modern-stucco-house.jpg";
import i_scoredWall from "@/assets/intake/stucco/scored-exterior-wall.jpg";
import i_newExterior from "@/assets/intake/stucco/new-exterior-mid-job.jpg";
import i_freshCoat from "@/assets/intake/stucco/fresh-coat-over-old.jpg";
import i_commercialLift from "@/assets/intake/stucco/commercial-facade-lift.jpg";
import i_spanishScaffold from "@/assets/intake/stucco/spanish-stucco-scaffold.jpg";
import i_spanishFinished from "@/assets/intake/stucco/spanish-stucco-finished.jpg";
import i_storefront from "@/assets/intake/stucco/storefront-facade.jpg";
import i_websterTurret from "@/assets/intake/stucco/webster-groves-stucco-turret.jpg";
import i_websterRear from "@/assets/intake/stucco/webster-groves-stucco-rear.jpg";
import i_laurelDuring from "@/assets/intake/stucco/laurel-arch-during.jpg";
import i_laurelFinished from "@/assets/intake/stucco/laurel-arch-finished.jpg";
import i_habitatBaseCoat from "@/assets/intake/stucco/habitat-base-coat.jpg";
import i_habitatFoam from "@/assets/intake/stucco/habitat-foam-board.jpg";
import i_oldTexture from "@/assets/intake/stucco/matching-old-texture.jpg";
import i_entryCanopy from "@/assets/intake/stucco/commercial-entry-canopy.jpg";
import i_eifsBlockWall from "@/assets/intake/stucco/eifs-over-block-wall.jpg";
import i_pointingPorch from "@/assets/intake/tuckpointing/pointing-brick-porch.jpg";
import i_pointingChimney from "@/assets/intake/tuckpointing/pointing-chimney-roof.jpg";
import i_chimneyFinished from "@/assets/intake/tuckpointing/chimney-finished.jpg";
import i_storefrontBrick from "@/assets/intake/masonry/storefront-brick-repair.jpg";
import i_windowOpening from "@/assets/intake/masonry/brick-window-opening.jpg";
import i_pavilionFireplace from "@/assets/intake/masonry/pavilion-stone-fireplace.jpg";
import i_stoneArch from "@/assets/intake/masonry/stone-arch-entry.jpg";
import i_pillarWall from "@/assets/intake/masonry/brick-pillar-and-wall.jpg";
import i_gatePillars from "@/assets/intake/masonry/brick-gate-pillars.jpg";
import i_fireplaceHood from "@/assets/intake/masonry/brick-fireplace-hood.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  caption?: string;
  /** Exact URL the asset came from. Every photo on this site is the client's own. */
  source: string;
  /** Pairs before/after shots of the same job. */
  pair?: string;
  /** Gallery section. */
  category?: Category;
  /** Year and month taken, from the photo's own data, when it had one. */
  date?: string;
};

export type Category = "plaster" | "stucco" | "masonry" | "heritage";

const FB = "https://www.facebook.com/photo.php?fbid=";
const FB_SET = "&set=pb.100063621159680.-2207520000&type=3";
const SITE = "https://irp.cdn-website.com/db73d7c9/dms3rep/multi/";
// File names exactly as uploaded on the intake form (19 Dec 2026). Street names in them never go in captions.
const INTAKE = "Client intake form, Dec 2026: ";

export const photos = {
  oldCrew: {
    src: oldCrew,
    alt: "Old sepia photograph of the family's plastering crew in white work clothes, one man holding a hawk overhead",
    caption: "Our family's plastering crew, white clothes and all.",
    source: `${SITE}Stucco_--_Exterior-Clayton_Plastering-Saint_Louis-025-2880w+%281%29.jpg`,
  },
  corniceRestored: {
    src: corniceRestored,
    alt: "Restored ceiling corner in the Park Royal ballroom: white plaster ornament over a sage-green dentil cornice",
    caption: "Park Royal ballroom, 2025. The finished corner.",
    source: `${FB}1152485270215501${FB_SET}`,
    pair: "ballroom",
  },
  corniceDamaged: {
    src: corniceDamaged,
    alt: "Damaged ballroom ceiling corner with the plaster ornament broken away down to bare patches",
    caption: "Where the ornament had let go.",
    source: `${FB}1152485210215507${FB_SET}`,
    pair: "ballroom",
  },
  castOrnament: {
    src: castOrnament,
    alt: "Freshly cast plaster ornament with scrolls and leaves lying on a workbench",
    caption: "A new piece, cast and drying.",
    source: `${FB}1152485413548820${FB_SET}`,
  },
  ornamentSet: {
    src: ornamentSet,
    alt: "Ornamental plaster crest with urn and scrollwork set into a white ceiling",
    caption: "Set in place and blended.",
    source: `${FB}1152485363548825${FB_SET}`,
  },
  plastererCeiling: {
    src: plastererCeiling,
    alt: "Plasterer on a ladder working ornament into a ballroom ceiling corner",
    caption: "Working the ornament into the corner.",
    source: `${FB}1152485546882140${FB_SET}`,
  },
  ballroomScaffold: {
    src: ballroomScaffold,
    alt: "Ballroom ceiling with ornate plaster cornice and wall panels, with scaffolding in the corner",
    source: `${FB}1152485316882163${FB_SET}`,
  },
  flashlight: {
    src: flashlight,
    alt: "Hand holding a flashlight flat against a painted wall; the low light shows the outline of an old arched plaster panel",
    caption: "Light held flat to the wall shows what paint hides.",
    source: `${FB}1073342144796481${FB_SET}`,
  },
  tapedOut: {
    src: tapedOut,
    alt: "Blue painter's tape outlining an arched panel and rectangles on a patched plaster wall",
    caption: "The old pattern, taped out.",
    source: `${FB}1073342301463132${FB_SET}`,
  },
  scoredWall: {
    src: scoredWall,
    alt: "Finished plaster hallway wall scored into blocks to look like cut stone, with an arched opening",
    caption: "Finished: plaster scored to look like cut stone.",
    source: `${FB}1073342208129808${FB_SET}`,
  },
  fireplaceBefore: {
    src: fireplaceBefore,
    alt: "Living room wall around a fireplace with plaster fallen away, showing brick underneath",
    caption: "Before",
    source: `${FB}4644526762287630${FB_SET}`,
    pair: "fireplace",
  },
  fireplaceAfter: {
    src: fireplaceAfter,
    alt: "Same living room after replastering: smooth walls around the fireplace and both windows",
    caption: "After",
    source: `${FB}4644527028954270${FB_SET}`,
    pair: "fireplace",
  },
  gothicCeiling: {
    src: gothicCeiling,
    alt: "Vaulted plaster ceiling with white ribs fanning out from small rosettes, a brass chandelier in the middle",
    caption: "Ribbed plaster ceiling.",
    source: `${FB}2871484292925228${FB_SET}`,
  },
  spanishStucco: {
    src: spanishStucco,
    alt: "Two-story white stucco house with a red clay tile porch roof and dark windows",
    caption: "Spanish-style stucco, finished.",
    source: `${SITE}Stucco_--_Exterior-Clayton_Plastering-Saint_Louis-058.jpg`,
  },
  tudorCrew: {
    src: tudorCrew,
    alt: "Two workers on tall extension ladders tuckpointing the brick face of a Tudor-style house",
    caption: "Tuckpointing a Tudor.",
    source: `${FB}2677933395613653${FB_SET}`,
  },
  chimneyBefore: {
    src: chimneyBefore,
    alt: "Worn red brick chimney on a shingled roof, with tarps laid around the base",
    caption: "Before",
    source: `${FB}3007088012698188${FB_SET}`,
    pair: "chimney",
  },
  chimneyAfter: {
    src: chimneyAfter,
    alt: "The same chimney after the work, with tight new mortar joints and a clean cap",
    caption: "After",
    source: `${FB}3007087846031538${FB_SET}`,
    pair: "chimney",
  },
  commercialBlock: {
    src: commercialBlock,
    alt: "Long single-story commercial building finished in smooth stucco scored into panels, with black storefront windows",
    caption: "Commercial stucco, scored to look like stone panels.",
    source: `${FB}7647800615293548${FB_SET}`,
  },
  stoneFoundation: {
    src: stoneFoundation,
    alt: "Basement stone foundation wall with fresh mortar between rough limestone blocks",
    caption: "Stone foundation, repointed.",
    source: `${FB}6932594413480842${FB_SET}`,
  },
  spanishRear: {
    src: spanishRear,
    alt: "Back of a white stucco house with a red tile roof over a covered patio",
    caption: "Stucco and arches, back of the house.",
    source: `${FB}2342919852448344${FB_SET}`,
  },
  tudorFront: {
    src: tudorFront,
    alt: "Brick Tudor house with half-timbered gable and a stone stair through a green front yard",
    caption: "Brick and half-timber Tudor.",
    source: `${FB}2677933875613605${FB_SET}`,
  },
  cinema: {
    src: cinema,
    alt: "Movie theater facade with large red CINEMA letters on a white stucco panel, a lift parked in front",
    caption: "Cinema facade.",
    source: `${SITE}Stucco_--_Exterior-Clayton_Plastering-Saint_Louis-062.jpg`,
  },
  churchAltar: {
    src: churchAltar,
    alt: "Pointed plaster arch framing a carved white stone altar in a church",
    caption: "Church arch.",
    source: `${FB}2871484499591874${FB_SET}`,
  },
  outdoorKitchen: {
    src: outdoorKitchen,
    alt: "Outdoor kitchen under a timber-framed roof with a new smooth stucco wall",
    caption: "Outdoor kitchen wall.",
    source: `${FB}3967769353296711${FB_SET}`,
  },
  stuccoChimney: {
    src: stuccoChimney,
    alt: "Corner of a two-story stucco house with dark casement windows and a tall stucco chimney",
    caption: "Stucco, top to chimney.",
    source: `${FB}7236160359790911${FB_SET}`,
  },
  turret: {
    src: turret,
    alt: "Stucco house with a round turret and bay windows, scaffolding set up along the side",
    caption: "Turret house, mid-job.",
    source: `${FB}5687378691335760${FB_SET}`,
  },
  archedDoorway: {
    src: archedDoorway,
    alt: "Arched interior doorway in heavy hand-troweled plaster texture",
    caption: "Hand-troweled arch.",
    source: `${FB}2342920062448323${FB_SET}`,
  },
  brownCoat: {
    src: brownCoat,
    alt: "Commercial building in gray base coat stucco, before the finish coat",
    caption: "Base coat on.",
    source: `${FB}7647801621960114${FB_SET}`,
    pair: "commercial",
  },
  modernTownhomes: {
    src: modernTownhomes,
    alt: "Modern townhomes with smooth white and red stucco panels against a blue sky",
    caption: "Modern stucco townhomes.",
    source: `${SITE}Stucco_--_Exterior-Clayton_Plastering-Saint_Louis-067-1920w.jpg`,
  },
} satisfies Record<string, Photo>;

/** Photos from the family's intake form. */
export const intake = {
  adamsWilliamsonAd: {
    src: i_adamsWilliamsonAd,
    alt: "Newspaper clipping of a small ad: Adams & Williamson Tuckpointing Plastering, 6434 St. Louis Ave., 385-3653, T. Dalton, M. Dalton. A handwritten note below reads The St. Louis Review, Vol. 33, #16, April 20, 1973",
    caption: "An Adams & Williamson ad from the St. Louis Review, April 20, 1973, listing T. Dalton and M. Dalton. Sent in by the family.",
    source: `${INTAKE}20261218_192923.jpg`,
    category: "heritage",
  },
  surroundBefore: {
    src: i_surroundBefore,
    alt: "Fireplace surround in gray base coat between built-in bookshelves, with the floor and shelves covered and taped",
    caption: "Before",
    source: `${INTAKE}IMG_20260618_111357 (6).jpg`,
    category: "plaster",
    pair: "surround",
  },
  surroundAfter: {
    src: i_surroundAfter,
    alt: "The same fireplace with its surround finished in smooth, light plaster",
    caption: "After",
    source: `${INTAKE}IMG_20260618_111357 (5).jpg`,
    category: "plaster",
    pair: "surround",
  },
  ceilingDown: {
    src: i_ceilingDown,
    alt: "Living room where a large section of plaster ceiling has fallen, leaving wood lath exposed and plaster pieces across the floor",
    caption: "When old plaster lets go: a ceiling down to the lath.",
    source: `${INTAKE}IMG_8197.jpeg`,
    category: "plaster",
    date: "2025-08",
  },
  corniceDamagedCorner: {
    src: i_corniceDamagedCorner,
    alt: "Ceiling corner where the plaster cornice has cracked and broken away, with brown stains",
    caption: "A broken cornice corner, before repair.",
    source: `${INTAKE}IMG_2742.jpg`,
    category: "plaster",
  },
  corniceToRebuild: {
    src: i_corniceToRebuild,
    alt: "Blue-walled room with the ceiling cornice broken away in one corner and the wall plaster cracked below it",
    caption: "Cornice and wall plaster to rebuild.",
    source: `${INTAKE}IMG_2741.jpg`,
    category: "plaster",
  },
  openedToBrick: {
    src: i_openedToBrick,
    alt: "Wall with the plaster cut back in a ragged outline, showing brick, wood lath and a metal corner bead underneath",
    caption: "Opened up: brick and old wood lath behind the plaster.",
    source: `${INTAKE}IMG_6571.jpg`,
    category: "plaster",
    date: "2025-02",
  },
  lathExposed: {
    src: i_lathExposed,
    alt: "Ceiling with the plaster broken out, exposing rows of wood lath",
    caption: "Ceiling plaster broken out to the lath.",
    source: `${INTAKE}IMG_1024.jpg`,
    category: "plaster",
  },
  underWindow: {
    src: i_underWindow,
    alt: "Plaster below a window peeling and crumbling down to the base coat, above a wood floor",
    caption: "Plaster under a window, before repair.",
    source: `${INTAKE}Wall-under-window.jpg`,
    category: "plaster",
    date: "2024-07",
  },
  surroundFinished: {
    src: i_surroundFinished,
    alt: "Living room fireplace with a smooth light-gray surround and mantel, a painting hung above",
    caption: "Fireplace surround, finished.",
    source: `${INTAKE}79175480284__884084EA-AEA3-417B-9EDD-F6375F3CC618.heic`,
    category: "plaster",
    date: "2026-02",
  },
  troweledColumn: {
    src: i_troweledColumn,
    alt: "Tall fireplace column in a hand-troweled gray finish in a bright new room",
    caption: "Hand-troweled finish on a modern fireplace.",
    source: `${INTAKE}20200408_155301.jpg`,
    category: "plaster",
    date: "2020-04",
  },
  modernHouse: {
    src: i_modernHouse,
    alt: "Narrow three-story modern house finished in smooth white stucco, with a black metal porch roof",
    caption: "Modern stucco, finished.",
    source: `${INTAKE}IMG_20260618_111359 (4).jpg`,
    category: "stucco",
  },
  scoredWall: {
    src: i_scoredWall,
    alt: "Smooth cream exterior wall scored into large panels, with a black lantern and window",
    caption: "Smooth finish, scored into panels.",
    source: `${INTAKE}IMG_20260618_111359 (3).jpg`,
    category: "stucco",
  },
  newExterior: {
    src: i_newExterior,
    alt: "Two-story house with stone-clad columns and scaffolding along the walls, mid-job",
    caption: "New exterior, mid-job.",
    source: `${INTAKE}IMG_20260618_111359 (1).jpg`,
    category: "stucco",
  },
  freshCoat: {
    src: i_freshCoat,
    alt: "Long green exterior wall with a fresh, lighter coat of textured stucco covering its lower half",
    caption: "A fresh coat going on over the old wall.",
    source: `${INTAKE}IMG_20260618_111357.jpg`,
    category: "stucco",
  },
  commercialLift: {
    src: i_commercialLift,
    alt: "Two workers, one on a scissor lift, repairing the facade above the entrance of a brick commercial building",
    caption: "Commercial facade work, from the lift.",
    source: `${INTAKE}IMG_20260618_111436.jpg`,
    category: "stucco",
    date: "2025-08",
  },
  spanishScaffold: {
    src: i_spanishScaffold,
    alt: "White Spanish-style stucco house with arched porches and scaffolding up the chimney",
    caption: "During",
    source: `${INTAKE}43385984_1461058754039086_6025672059240054784_n.jpg`,
    category: "stucco",
    pair: "spanish",
  },
  spanishFinished: {
    src: i_spanishFinished,
    alt: "The same Spanish-style house finished in white stucco, with black arched windows and a red tile roof",
    caption: "After",
    source: `${INTAKE}43392880_1461058667372428_3958274583349428224_n.jpg`,
    category: "stucco",
    pair: "spanish",
  },
  storefront: {
    src: i_storefront,
    alt: "Row of storefronts with a smooth stucco facade, diamond insets and a cast cornice over a doorway",
    caption: "Storefront facade.",
    source: `${INTAKE}5162-68 Natural Bridge Rd. .jpg`,
    category: "stucco",
  },
  websterTurret: {
    src: i_websterTurret,
    alt: "White stucco house with a round turret, a tall chimney and an arched leaded window",
    caption: "Traditional stucco in Webster Groves.",
    source: `${INTAKE}After traditional stucco in Wester Groves.jpg`,
    category: "stucco",
  },
  websterRear: {
    src: i_websterRear,
    alt: "Back of a white stucco house with red tile roofs, scaffolding still up at one corner",
    caption: "Traditional stucco in Webster Groves.",
    source: `${INTAKE}After traditional stucco in Webster Groves.jpg`,
    category: "stucco",
  },
  laurelDuring: {
    src: i_laurelDuring,
    alt: "Arched entry portico between two garage wings, wrapped in scaffolding",
    caption: "During",
    source: `${INTAKE}Durinig Laurel wreath.jpg`,
    category: "stucco",
    pair: "laurel",
  },
  laurelFinished: {
    src: i_laurelFinished,
    alt: "The finished white portico arch with columns and a laurel wreath in the gable",
    caption: "After",
    source: `${INTAKE}IMG_20260618_111359 (2).jpg`,
    category: "stucco",
    pair: "laurel",
  },
  habitatBaseCoat: {
    src: i_habitatBaseCoat,
    alt: "Small building with scaffolding and a red-brown base coat around an arched window",
    caption: "Habitat for Humanity build, mid-job.",
    source: `${INTAKE}HabitiatForHumanity.jpg`,
    category: "stucco",
  },
  habitatFoam: {
    src: i_habitatFoam,
    alt: "Single-story building covered in white foam board, with scaffolding along the front",
    caption: "Foam board up for EIFS on a Habitat for Humanity build.",
    source: `${INTAKE}Foam is up ofr HabitiatForHumanity.jpg`,
    category: "stucco",
  },
  oldTexture: {
    src: i_oldTexture,
    alt: "Small addition finished in heavy hand-troweled stucco beside an older stucco house with a tile roof",
    caption: "Matching a 100-year-old texture.",
    source: `${INTAKE}Matching 100 + year old texture2.jpg`,
    category: "stucco",
  },
  entryCanopy: {
    src: i_entryCanopy,
    alt: "Commercial entry canopy with smooth white columns and fascia under a green roof edge",
    caption: "Commercial entry, repaired.",
    source: `${INTAKE}fixed entry 2.jpg`,
    category: "stucco",
  },
  eifsBlockWall: {
    src: i_eifsBlockWall,
    alt: "Garden wall finished in sand-textured EIFS over cinder block, beside a wood gate",
    caption: "Final coat of EIFS over a cinder block wall.",
    source: `${INTAKE}final coat efis over cinder block wall.jpg`,
    category: "stucco",
  },
  pointingPorch: {
    src: i_pointingPorch,
    alt: "Mason kneeling on a drop cloth, pointing the mortar joints of a brick porch wall",
    caption: "Pointing a brick porch wall.",
    source: `${INTAKE}IMG_20260618_111440.jpg`,
    category: "masonry",
  },
  pointingChimney: {
    src: i_pointingChimney,
    alt: "Mason on a roof working mortar into a brick chimney, with buckets and tools on a drop cloth",
    caption: "Tuckpointing a chimney.",
    source: `${INTAKE}Messenger_creation_B6CDB804-F3D4-4EBF-8F0C-A0557CC6EE5C.png`,
    category: "masonry",
  },
  chimneyFinished: {
    src: i_chimneyFinished,
    alt: "Red brick chimney with crisp mortar joints and black flashing on a shingled roof, autumn trees behind",
    caption: "Chimney, finished.",
    source: `${INTAKE}IMG_20251103_101701.jpg`,
    category: "masonry",
  },
  storefrontBrick: {
    src: i_storefrontBrick,
    alt: "Mason on a rolling scaffold repairing the brick above a storefront opening",
    caption: "Brick repair over a storefront.",
    source: `${INTAKE}IMG_20260618_111444.jpg`,
    category: "masonry",
  },
  windowOpening: {
    src: i_windowOpening,
    alt: "Brick wall with a window opening framed in new lumber and the brick cut back around it",
    caption: "Brickwork around a window opening, mid-job.",
    source: `${INTAKE}IMG_0211.jpg`,
    category: "masonry",
  },
  pavilionFireplace: {
    src: i_pavilionFireplace,
    alt: "Timber-framed outdoor pavilion with a gray stone fireplace and chimney, next to a pool",
    caption: "Stone fireplace in an outdoor pavilion.",
    source: `${INTAKE}20211023_123159.jpg`,
    category: "masonry",
    date: "2021-10",
  },
  stoneArch: {
    src: i_stoneArch,
    alt: "Brick cottage entry with a rough white stone arch around an arched wooden door",
    caption: "Stone arch entry, finished.",
    source: `${INTAKE}After stone work.jpg`,
    category: "masonry",
  },
  pillarWall: {
    src: i_pillarWall,
    alt: "Brick pillar topped with a lantern at the end of a curved brick wall",
    caption: "Brick pillar and wall in Chesterfield.",
    source: `${INTAKE}IMG_0393.1025 Polo Downs 63017jpg`,
    category: "masonry",
    date: "2020-10",
  },
  gatePillars: {
    src: i_gatePillars,
    alt: "Three brick pillars with lanterns framing a driveway gate",
    caption: "Brick gate pillars in Chesterfield.",
    source: `${INTAKE}IMG_0391.jpg 1025 Polo Downs 63017`,
    category: "masonry",
    date: "2020-10",
  },
  fireplaceHood: {
    src: i_fireplaceHood,
    alt: "Brick fireplace with a tall tapered brick hood and a dark wood mantel in a room under renovation",
    caption: "Brick fireplace and hood.",
    source: `${INTAKE}IMG_0597.heic`,
    category: "masonry",
    date: "2026-04",
  },
} satisfies Record<string, Photo>;

/** "From the job book" grid, in display order. */
export const jobBook: Photo[] = [
  intake.websterTurret,
  photos.churchAltar,
  intake.chimneyFinished,
  intake.laurelFinished,
  intake.ceilingDown,
  photos.cinema,
  intake.stoneArch,
  intake.oldTexture,
  intake.surroundFinished,
  intake.pointingChimney,
  photos.archedDoorway,
  photos.spanishRear,
];

export type Clip = {
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  /** Text summary, so the clip never has to be watched (or heard) to be understood. */
  summary: string;
  posted: string;
  source: string;
};

// Audio stripped from every clip. Originals had unknown audio, so the site plays them silent.
export const clips: Clip[] = [
  {
    src: "/video/water-damaged-wall-2018.mp4",
    poster: "/video/water-damaged-wall-2018-poster.jpg",
    width: 720,
    height: 540,
    title: "Water-damaged wall",
    summary: "A wall with paint and plaster peeling between two windows, then the same wall repaired and finished smooth.",
    posted: "Dec 2018",
    source: "https://www.facebook.com/claytonplasteringandtuckpointing/videos/590402824713390/",
  },
  {
    src: "/video/foundation-stucco-2018.mp4",
    poster: "/video/foundation-stucco-2018-poster.jpg",
    width: 540,
    height: 540,
    title: "Foundation, refinished in stucco",
    summary: "A bare block foundation under a brick house and garage, then the same foundation with a new stucco finish.",
    posted: "Oct 2018",
    source:
      "https://www.facebook.com/claytonplasteringandtuckpointing/videos/applying-a-new-stucco-finish-to-your-foundation-can-be-an-affordable-yet-drastic/690893824613810/",
  },
  {
    src: "/video/plaster-curves-2018.mp4",
    poster: "/video/plaster-curves-2018-poster.jpg",
    width: 540,
    height: 720,
    title: "Custom plaster curves",
    summary: "An arched door and round window opening, plastered and textured by hand around the curves.",
    posted: "Dec 2018",
    source: "https://www.facebook.com/claytonplasteringandtuckpointing/videos/custom-plaster-curves-and-texture/2139573203039562/",
  },
];

/** Before and after photos of the same job, with one caption. */
export type PhotoPair = { pair: [Photo, Photo]; caption: string };
/** A single photo, or a before/after pair. */
export type GalleryItem = Photo | PhotoPair;

const ballroomPair: PhotoPair = { pair: [photos.corniceDamaged, photos.corniceRestored], caption: "Park Royal ballroom, 2025: a broken cornice corner, cast and set back in place." };
const fireplacePair: PhotoPair = { pair: [photos.fireplaceBefore, photos.fireplaceAfter], caption: "A living room wall around the fireplace, replastered." };
const chimneyPair: PhotoPair = { pair: [photos.chimneyBefore, photos.chimneyAfter], caption: "A chimney, before and after tuckpointing." };

/** The homepage stack: jobs where both photos are square, so neither is cropped. */
export const stackPairs: PhotoPair[] = [fireplacePair, chimneyPair, ballroomPair];

export type GallerySection = { id: Exclude<Category, "heritage">; title: string; intro: string; items: GalleryItem[] };

/** The Gallery page, by trade. Every photo is the client's own (website, Facebook or intake form). */
export const gallery: GallerySection[] = [
  {
    id: "plaster",
    title: "Plaster",
    intro: "Water damage, fallen ceilings, broken cornices and the ornament that goes back up. Before, during and after.",
    items: [
      ballroomPair,
      { pair: [intake.surroundBefore, intake.surroundAfter], caption: "A fireplace surround, base coat to finish." },
      fireplacePair,
      intake.ceilingDown,
      photos.castOrnament,
      photos.ornamentSet,
      intake.corniceToRebuild,
      photos.gothicCeiling,
      intake.openedToBrick,
      photos.scoredWall,
      intake.surroundFinished,
      photos.churchAltar,
      intake.corniceDamagedCorner,
      photos.archedDoorway,
      intake.underWindow,
      intake.troweledColumn,
      intake.lathExposed,
      photos.plastererCeiling,
    ],
  },
  {
    id: "stucco",
    title: "Stucco & EIFS",
    intro: "Traditional stucco matched to the old, and EIFS on new walls, homes and storefronts.",
    items: [
      { pair: [intake.spanishScaffold, intake.spanishFinished], caption: "A Spanish-style house, during and after." },
      { pair: [intake.laurelDuring, intake.laurelFinished], caption: "An entry arch with a laurel wreath in the gable." },
      intake.websterTurret,
      photos.spanishStucco,
      intake.oldTexture,
      intake.websterRear,
      intake.modernHouse,
      intake.freshCoat,
      photos.turret,
      intake.scoredWall,
      intake.storefront,
      photos.cinema,
      intake.habitatFoam,
      intake.habitatBaseCoat,
      intake.eifsBlockWall,
      photos.commercialBlock,
      intake.commercialLift,
      intake.entryCanopy,
      intake.newExterior,
      photos.spanishRear,
      photos.stuccoChimney,
      photos.outdoorKitchen,
      photos.modernTownhomes,
    ],
  },
  {
    id: "masonry",
    title: "Tuckpointing & masonry",
    intro: "Chimneys, brick homes, storefronts, stone and the fireplaces inside.",
    items: [
      chimneyPair,
      intake.chimneyFinished,
      intake.pointingChimney,
      photos.tudorCrew,
      intake.stoneArch,
      intake.pointingPorch,
      intake.storefrontBrick,
      intake.pavilionFireplace,
      intake.fireplaceHood,
      intake.windowOpening,
      photos.stoneFoundation,
      intake.gatePillars,
      intake.pillarWall,
      photos.tudorFront,
    ],
  },
];
