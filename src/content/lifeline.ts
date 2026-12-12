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

type Chip = { title: string; meta: string };
type Line = { before: string; em: string; after: string };
/** The shape every page's "How it works" fills in (the homepage, /sexual-health, /weight-loss). */
export type LifelineData = {
  title: Line;
  lead: string;
  stations: readonly Station[];
  scenes: {
    otp: { label: string; chip: Chip };
    intake: { label: string; chip: Chip };
    pay: { label: string; price: string; chip: Chip };
    time: { photo: { src: string; w: number; h: number; pos: string; alt: string }; chip: Chip; pills: readonly string[] };
    whatsapp: { from: string; message: string; time: string };
    doctor: { chip: Chip };
    /** trio: the three glyphs that feed the plan (default doctor · chat · leaf). */
    plan: { chip: Chip; pills: readonly string[]; trio?: readonly [string, string, string] };
    /** steps: labels under the session points; icon: the corner glyph; chipIcon: the chip's icon. */
    ongoing: { label: string; tag: string; chip: Chip; icon?: string; chipIcon?: string };
  };
  end: { title: string; text: string };
};

export const lifeline: LifelineData = {
  title: { before: "From first click to", em: "feeling", after: "like yourself." },
  lead: "Four steps, from booking to a plan that grows with you. Each one handled privately.",
  stations: [
    { id: "pay", short: "Book for ₹69", title: "Book for ₹69", text: "A few private questions, then talk now or pick a time. Nothing on your statement says what it's for." },
    { id: "doctor", short: "Consultation call", title: "Consultation call", text: "A plain WhatsApp confirmation, then 30 minutes with a registered doctor. Video or audio, your choice." },
    { id: "plan", short: "Your plan", title: "A personalised, doctor-recommended plan", text: "Your doctor, therapist and nutritionist agree one plan, built around your life." },
    { id: "ongoing", short: "Sessions and growth", title: "Sessions and growth", text: "Regular sessions and check-ins, and a plan that adjusts as you progress." },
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
    doctor: { chip: { title: "Call with Dr [Name]", meta: "Live · 12:04" } },
    plan: { chip: { title: "Your plan is ready", meta: "3 experts · 1 plan" }, pills: ["Doctor", "Therapist", "Nutritionist"] },
    ongoing: { label: "Your sessions", tag: "Plan adjusted", chip: { title: "Next session", meta: "Thu · 7:30 pm" } },
  },
  end: { title: "Your first step takes about two minutes.", text: "One unhurried, 30-minute conversation with a registered doctor." },
};
