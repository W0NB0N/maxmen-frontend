// Extra copy for the redesigned IconStrip, 2 a.m., Programs and Statement sections.
// The base copy stays in site.ts; this file holds only what the "Fog lifting" redesign adds or
// re-sets (e.g. ranges written without dashes, per the copy rules).

export const nightCopy = {
  // Same NFHS figure as site.ts, ranges written out (no en dashes in visible text).
  figureText: "of Indian men aged 15 to 49 are overweight or obese, up from 22.9% in the previous survey.",
  // The stat graphic: 100 dots, one per 100 men. Rounded shares, shown with their survey years.
  statLead: "of Indian men aged 15 to 49 are overweight or obese.",
  statBefore: { share: 23, label: "22.9% in 2019-21" },
  statNow: { share: 27, label: "27.3% in 2023-24" },
  statCaption: "Each dot is 1 in 100 men.",
  // Second figure: sexual wellness. One community study (742 men, rural Karnataka), not a national
  // figure, so the lead says so. Only the two age groups the paper states in its text are shown.
  sexual: {
    value: 15.8,
    lead: "of men in a South Indian community study had erectile dysfunction: about 1 in 6, and more with age.",
    ages: [
      { label: "Age 26 to 30", value: 8.6 },
      { label: "Age 51 to 60", value: 27.6 },
    ],
    caption: "Share of men with erectile dysfunction, by age.",
    source: "Rao TS, Darshan MS, Tandon A. An epidemiological study of sexual disorders in south Indian rural population. Indian J Psychiatry 2015;57(2):150-7.",
  },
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
