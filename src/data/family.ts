// The family story. Source: the client's intake form (Dec 2026), "How did the business start?" and
// "Tell us about the owner(s)". Names and years are exactly as the family gave them.

export type Milestone = { when: string; title: string; body: string; confirm?: string };

export const founder = 'Maurice J. "Moe" Dalton';

export const milestones: Milestone[] = [
  {
    when: "The start",
    title: "Moe Dalton",
    body: 'Maurice J. "Moe" Dalton worked for Adams & Williamson Tuckpointing & Plastering, then started Clayton. His children, Dennis, Maurice "Patrick", Brian and Tina, all worked in the business at one time or another.',
    // TODO(client): the intake gives 1970 as the start year, and also says "family owned and operated since 1960s".
    confirm: "the start year: the intake says 1970, and also \u201csince the 1960s\u201d",
  },
  {
    when: "1988",
    title: "Dennis takes the lead",
    body: "Moe passed away in 1988. His son Dennis Dalton took the lead and carried the business through the 1990s and 2000s.",
  },
  {
    when: "2004",
    title: "Clayton becomes an LLC",
    body: "The company was formed as Clayton Plastering & Tuckpointing, LLC.",
  },
  {
    when: "2012",
    title: "Jesse takes over",
    body: "Dennis worked alongside his son Adam and his nephew Jesse until he passed away in 2012. Jesse took the lead after his uncle's passing.",
  },
  {
    when: "2024",
    title: "Father and son",
    body: "Since 2024, Clayton has been run by Jesse Dalton Mohan and his son, Michael Maurice Mohan.",
  },
  {
    when: "2026",
    title: "Michael, full time",
    body: "Michael joined full time after graduating from high school in 2026.",
  },
];

/** Why customers pick Clayton, in the family's own words from the intake, lightly tidied. */
export const reasons = [
  { title: "Craftsmanship", body: "Quality work and the know-how that comes from doing one trade for six generations." },
  { title: "Relationships", body: "Long-standing customers, built up over decades in the neighborhoods we work in." },
  { title: "Old houses", body: "Historic preservation and work made to fit the house, not one-size-fits-all." },
  { title: "Family", body: "Family owned and operated. Not a franchise, not a big commercial outfit." },
];
