// How it works, as a lifeline: the real journey, one station at a time.
// Calm, private, specific. No condition names, no outcomes, no invented facts.
// Anything in [brackets] is a placeholder to confirm before launch.

export type SceneKind = "otp" | "intake" | "pay" | "time" | "whatsapp" | "doctor" | "plan" | "ongoing";

export type Station = {
  id: SceneKind;
  title: string;
  text: string;
  /** Short label for the progress indicator. */
  short: string;
};

export const lifeline = {
  title: { before: "From first click to", em: "feeling", after: "like yourself." },
  lead: "Five quiet steps, from a one-time code to a plan that moves with your week. Each one handled privately.",
  stations: [
    { id: "otp", short: "Start privately", title: "Start privately", text: "Your mobile number, a one-time code and a few private questions. Only what your doctor needs to know." },
    { id: "pay", short: "Book for ₹69", title: "Book for ₹69", text: "Talk now or pick a time that suits you. Nothing on your statement says what it's for." },
    { id: "doctor", short: "Your consultation", title: "30 minutes with a doctor", text: "A plain WhatsApp confirmation, then a registered doctor joins you. Video or audio, your choice." },
    { id: "plan", short: "Your plan", title: "Your plan", text: "Your doctor, therapist and nutritionist agree one plan, built around you." },
    { id: "ongoing", short: "Ongoing sessions", title: "Ongoing sessions", text: "Weekly check-ins, and a plan that adjusts as your week does." },
  ] as readonly Station[],
  scenes: {
    otp: { label: "Enter your code", chip: { title: "Verified", meta: "No password needed" } },
    intake: { label: "A few questions", chip: { title: "Private intake", meta: "Seen only by your care team" } },
    pay: { label: "Consultation · 30 min", price: "₹69", chip: { title: "Paid", meta: "Discreet on your statement" } },
    time: {
      photo: { src: "/photos/consult-home.jpg", w: 1024, h: 1536, pos: "50% 38%", alt: "A man on his sofa at home, smiling at his phone." },
      chip: { title: "Care session booked", meta: "Tue · 7:30 pm" },
      pills: ["Video", "Audio"],
    },
    whatsapp: { from: "maxmen", message: "Your maxmen consultation is confirmed for Tue, 7:30 pm.", time: "7:02 pm" },
    doctor: {
      photo: { src: "/photos/portrait-45.jpg", w: 1024, h: 1536, pos: "50% 28%", alt: "A man in a linen shirt listening calmly, warm light on his face." },
      chip: { title: "Call with Dr [Name]", meta: "Live · 12:04" },
    },
    plan: { chip: { title: "Your plan is ready", meta: "3 experts · 1 plan" }, pills: ["Doctor", "Therapist", "Nutritionist"] },
    ongoing: {
      photo: { src: "/photos/run-dawn.jpg", w: 1536, h: 1024, pos: "40% 50%", alt: "A man running along the sea front at sunrise." },
      chip: { title: "Weekly check-in", meta: "Plan updated today" },
    },
  },
  end: { title: "Your first step takes about two minutes.", text: "One unhurried, 30-minute conversation with a registered doctor." },
} as const;
