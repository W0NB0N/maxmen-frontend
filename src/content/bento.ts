// Copy for the "Care that fits your life" bento (FitsLife). Card titles come from fitsLife in site.ts;
// everything here is supporting copy for the rendered objects. Neutral wording only: no condition
// names, no outcomes, nothing a lock screen or a shoulder-surfer could read into.

export const bento = {
  lead: "Calls, check-ins and deliveries that work around your week, all handled privately.",
  call: { note: "With a registered doctor", caller: "Your doctor", chip: "Private call" },
  box: { note: "No logo, no labels, nothing on the outside." },
  calendar: {
    // 1 January 2027 is a Friday, so the week of the 11th runs Monday 11 to Sunday 17.
    week: [
      { d: "M", n: 11 }, { d: "T", n: 12 }, { d: "W", n: 13 }, { d: "T", n: 14 },
      { d: "F", n: 15 }, { d: "S", n: 16 }, { d: "S", n: 17 },
    ],
    from: 4, // Friday
    to: 2, // Wednesday
    before: "Check-in on Friday",
    after: "Check-in moved to Wednesday",
  },
  notify: {
    title: "Notifications that stay quiet",
    note: "No condition is ever named on your lock screen.",
    older: { when: "2h ago", text: "Your consultation is confirmed for 7:30 pm." },
    newer: { when: "now", text: "You have a new message from your care team." },
  },
  chat: {
    note: "Doctor, therapist and nutritionist in one private thread.",
    team: "Care team",
    roles: "Doctor · Therapist · Nutritionist",
    reply: "Noted. Your check-in is now on Wednesday.",
  },
  mode: {
    title: "Video or audio, your choice",
    note: "Camera on or off. Pick what feels easier.",
    options: ["Video", "Audio"] as const,
  },
} as const;

/* The medication tile (homepage and program pages): tap the switch and the glass clears to
   unbranded medicine. Title: one *accent* word. */
export const medication = {
  title: "No mandatory medicines or *injections*.",
  off: "Your plan starts with food, movement and therapy. Medicine stays off unless you need it.",
  on: "Prescribed only when a doctor advises it, and only if you agree. You can switch it off again.",
  stateOff: "Medication: off by default",
  stateOn: "Medication: only if a doctor advises it",
  label: "Show the optional medication route",
};

/* The nutrition tile (program pages): a man photographs his thali; on hover the planned meal
   drops in as glass cards. Illustrative values, rounded; the nutritionist sets real portions. */
export const meal = {
  // Large on the left of the tile (desktop): what stays on the plate.
  stays: ["Rice", "Roti", "Chai"],
  staysWord: "stays.",
  items: [
    { name: "Dal, 1 katori", kcal: "150 kcal", tag: "9 g protein" },
    { name: "Soya, ½ cup", kcal: "120 kcal", tag: "13 g protein" },
    { name: "2 rotis", kcal: "210 kcal", tag: "6 g protein" },
    { name: "Salad", kcal: "25 kcal", tag: "Eat first" },
  ],
  caption: "Illustrative values. Your nutritionist sets your portions.",
};
