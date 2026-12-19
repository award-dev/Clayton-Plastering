// Answers stick to what the business has said: the intake form (Dec 2026) first, then the website, BBB and Facebook.
// Anything not confirmed is flagged with `confirm`.

import { business } from "./business";

export type Faq = { q: string; a: string; confirm?: string };

const towns = business.serviceTowns.map((t) => t.name);

export const faqs: Faq[] = [
  {
    q: "The plumber left a hole in my ceiling. Is that too small a job?",
    a: "No. Walls and ceilings opened up by plumbers, electricians and leaks are regular work for us. Send a photo and we'll tell you what it needs.",
  },
  {
    q: "Will the patch match the rest of the wall?",
    a: "That's the whole job. We match the texture that's already there, inside or out. Leslie Weinberg's review says we \"did a superior job on blending the old stucco with the new.\" We'll take that.",
  },
  {
    q: "What does it cost?",
    a: "It depends on the wall, the damage and the finish, so we don't post prices. The estimate is free, and you get a price before we start.",
  },
  {
    q: "How soon can you get to me?",
    a: `Call or text a photo and we'll tell you honestly where the schedule stands. We work ${business.hoursShort}, and we don't do emergency or after-hours calls.`,
  },
  {
    q: "Can I text you photos?",
    a: `Yes. Text them to ${business.phone}. A few photos of the damage, and the wall around it, tell us most of what we need.`,
  },
  {
    q: "Are you going to wreck my house?",
    a: "Drop cloths go down in every room we work in, and cleanup is part of the job. One customer still found a few crumbs of plaster on the floor afterward. We read our reviews too.",
  },
  {
    q: "Are you insured?",
    a: `Yes. ${business.insurance.replace("Fully insured, with", "We're fully insured, with")}`,
  },
  {
    q: "Is the work guaranteed?",
    a: `Yes. ${business.workmanshipPromise}`,
  },
  {
    q: "Where do you work?",
    a: `St. Louis and the surrounding area, in Missouri: ${towns.slice(0, -1).join(", ")} and ${towns[towns.length - 1]}. Not sure if you're close enough? Ask.`,
  },
  {
    q: "Do you work for businesses?",
    a: "Yes. Storefronts, offices and churches: facades, EIFS, stucco, tuckpointing and interior plaster.",
  },
  {
    q: "How can I pay?",
    a: "Cash, check, Venmo, Cash App or Zelle.",
  },
];
