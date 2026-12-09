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
