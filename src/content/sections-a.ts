// Extra copy for the redesigned IconStrip, 2 a.m., Programs and Statement sections.
// The base copy stays in site.ts; this file holds only what the "Fog lifting" redesign adds or
// re-sets (e.g. ranges written without dashes, per the copy rules).

export const nightCopy = {
  // Same NFHS figure as site.ts, ranges written out (no en dashes in visible text).
  figureText: "of Indian men aged 15 to 49 are overweight or obese, up from 22.9% in the previous survey.",
  figureSource:
    "National Family Health Survey (NFHS-6), 2023-24, Ministry of Health and Family Welfare. Previous survey: NFHS-5, 2019-21.",
  // Small label above the search field: the scene is private.
  fieldNote: "Private window",
} as const;

export const programsCopy = {
  intro: "Both start the same way: one private, 30-minute conversation with a doctor.",
} as const;

export const statementCopy = {
  stepsLabel: "Three steps",
} as const;
