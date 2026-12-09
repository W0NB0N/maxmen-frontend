// Copy added in the "Fog lifting" pass for Connected care, Pocket, Experts, FAQ and the booking UI.
// The rendered phone never shows outcomes, health numbers or condition names.

export const pocketScreen = {
  arc: "your plan · this week",
  track: ["Started", "This week", "Ongoing"],
  line: "Your team adjusted dinner and sleep after your last check-in.",
  tiles: [
    { glyph: "moon", label: "Sleep", status: "Wind down" },
    { glyph: "leaf", label: "Food", status: "Updated" },
    { glyph: "chat", label: "Check-in", status: "Today" },
  ],
  cards: [
    { glyph: "moon", title: "Wind down an hour before bed", text: "Added by your therapist after Sunday's check-in.", tags: ["Sleep", "Stress"] },
    { glyph: "leaf", title: "Bigger meal at lunch", badge: "Updated", text: "Your nutritionist moved it for your late-meeting weeks." },
  ],
} as const;

export const bookingChoices = {
  "sexual-health": "doctor",
  "weight-loss": "leaf",
  unsure: "chat",
} as const;
