// /weight-loss. Copy from the weight-loss page build (new_frontend/fatloss-page) and its copy file
// (frontend-copy/maxmen-weight-loss-copy.md), set into the homepage's sections.
// Anything in [brackets] is a placeholder.
import { lifeline, type LifelineData } from "./lifeline";
import type { Insight } from "./insights";
import { nutritionPlate } from "./bento";

export const wlMeta = {
  title: "Weight loss for men in India, built around your day",
  description: "Private weight loss care for men in India. A ₹69, 30-minute call with a health consultant, then a doctor-reviewed plan built around Indian food and your hours.",
  shareTitle: "Private care for men · maxmen",
  shareDescription: "Private care for men in India. Start with one 30-minute call for ₹69.",
} as const;

export const wlHero = {
  title: { before: "It was never about", em: "willpower.", after: "" },
  brand: "Private, doctor-led care for men in India.",
  desktop: { src: "/photos/run-dawn.jpg", width: 1536, height: 1024, position: "60% 40%" },
  phone: { src: "/photos/run-dawn.jpg", width: 1536, height: 1024, position: "66% 50%" },
};

/* ---- Read your body, honestly: BMI on the Indian scale, and a safe-pace estimate ------------- */
export const bodyCheck = {
  title: { before: "Read your body,", em: "honestly." },
  intro: "Move the dials. You'll see your numbers on the Indian scale, not the global one. Nothing you enter leaves this screen.",
  // Cut-offs from the 2009 consensus statement for Asian Indians (JAPI).
  bands: [
    { from: 15, to: 18, label: "Under", tone: "#A8C4D6" },
    { from: 18, to: 23, label: "Healthy", tone: "#8EE6CF" },
    { from: 23, to: 25, label: "Overweight", tone: "#F2C9A0" },
    { from: 25, to: 35, label: "Obese", tone: "#EE9443" },
  ],
  status: ["Below the healthy range", "Healthy range", "Overweight range", "Obese range"],
  // The global (WHO) bands, for the comparison row.
  globalStatus: ["Underweight", "Healthy", "Overweight", "Obese"],
  indianShort: ["Under", "Healthy", "Overweight", "Obese"],
  pace: 0.5, // kg a week, the conservative end of the 0.5 to 1 kg guideline
  capShare: 0.1, // programmes like these average up to 10% of body weight
  sealText: "Safe pace · 0.5 kg a week · Doctor-reviewed",
  inRange: { title: "You're in the healthy range.", text: " Your plan can focus on strength and energy." },
  cta: { before: "Get in shape", em: "now." },
  footnote: "BMI on the Indian scale: healthy from 18 to 22.9, overweight from 23, obese from 25 (2009 consensus statement for Asian Indians, JAPI). BMI is a screening measure, not a diagnosis. The pace is an estimate from published research on lifestyle programmes, not a promise: guidelines advise 0.5 to 1 kg a week, and programmes like these average up to 10% of body weight in a year. Your doctor sets your real target. Not for people under 18 or who are pregnant.",
};

/* ---- It's not just you: three figures, each drawn -------------------------------------------- */
export const notJustYou: Insight = {
  title: { before: "It's not just", em: "you." },
  intro: "Weight is rising fast among Indian men, and for Indian bodies the risk starts earlier than most charts admit.",
  hint: "Scroll, or pick a figure",
  beats: [
    {
      name: "Rising fast",
      line: "Nearly three times the share of 2005-06.",
      value: "27.3", unit: "%",
      claim: "of Indian men aged 15 to 49 *are overweight or obese.*",
      visual: { kind: "grids", points: [{ label: "2005-06", value: 9.3 }, { label: "2019-21", value: 22.9 }, { label: "2023-24", value: 27.3 }] },
      source: "National Family Health Survey: NFHS-3, NFHS-5 and NFHS-6 (2023-24).",
    },
    {
      name: "Around the middle",
      line: "More people carry weight around the middle than BMI alone shows, so a normal BMI can still hide it.",
      value: "39.5", unit: "%",
      claim: "of adults *carry excess weight around the middle.*",
      visual: { kind: "rings", items: [{ label: "Obese by BMI", value: 28.6 }, { label: "Excess weight at the waist", value: 39.5 }] },
      source: "ICMR-INDIAB, The Lancet Diabetes & Endocrinology, 2023. Adults over 20.",
    },
    {
      name: "Blood sugar",
      line: "20.9% of men aged 15 and over. Extra weight is one of the biggest drivers.",
      value: "1 in 5", unit: "",
      claim: "men *have high blood sugar* or take medicine for it.",
      visual: { kind: "people", lit: 4, of: 20, spread: true },
      source: "NFHS-6, 2023-24.",
    },
  ],
  footnote: "The waist figure covers adults over 20; the other two are for men.",
};

/* ---- The food you love, planned better ------------------------------------------------------------ */
export const plate = {
  title: { before: "The food you love, planned", em: "better." },
  text: "You won't be told to give up rice, roti or chai. Your nutritionist rebalances the plate you already eat and fits it around the hours you actually work.",
  tags: ["More protein, same dal", "Smarter carbs", "Timed to your shifts"],
  points: [
    "Planned around home food your family eats too",
    "Meals timed to your meetings, shifts and commute",
    "More protein and smarter carbs, without a separate kitchen",
    "Adjusted at every check-in as your weeks change",
  ],
  image: { src: "/photos/meal-overhead.jpg", width: 1536, height: 1024, alt: "A home-cooked Indian meal of dal, paneer and salad on a stone counter." },
};

/* ---- Bento: one team, one plan (as on the weight-loss build) --------------------------------- */
export const wlBento = {
  title: { before: "One team. One plan. Built around your", em: "day." },
  lead: "A doctor, a nutritionist and a therapist work from the same notes, so food, sleep and stress get fixed together.",
  call: { title: "Your doctor oversees your plan.", note: "A registered doctor reviews it, and you meet them on a call.", caller: "Your doctor" },
  box: { title: "Plain box, quiet notifications.", note: "Nothing on the outside to say what it is. [Kit contents to be confirmed]" },
  cal: { title: "Moves with your week.", note: "A home training kit, and check-ins that shift when work does.", after: "Check-in moved to Thursday", to: 3 },
  life: {
    title: "Lifestyle first.",
    note: "Medicine only if your doctor advises it, and the choice is yours.",
    // Landscape photo in a narrow tile: anchored on his face so the head is never cut.
    photo: { src: "/photos/programs/man-joy.webp", width: 1536, height: 1024, position: "50% 8%" },
    chips: [{ icon: "check", text: "Food · Sleep · Movement · Stress" }] as const,
  },
  nutri: {
    title: "Your nutritionist plans around the food at home.",
    note: "Rice, roti and chai stay.",
    plate: nutritionPlate,
  },
  chat: {
    title: "Your therapist works on stress and sleep.",
    note: "Late-night eating starts long before the kitchen.",
    messages: [
      { from: "team", text: "Late meeting Wednesday?" },
      { from: "you", text: "Yes, till 9." },
    ],
    reply: "Check-in moved to Thursday, and a 15-minute walk after lunch instead.",
  },
};

export const wlStatementSteps = ["Sleep that restores you", "Food you already love", "Movement that fits your day"];

/* ---- How it works -------------------------------------------------------------------------- */
export const wlLifeline: LifelineData = {
  ...lifeline,
  title: { before: "From one call to a plan that", em: "fits.", after: "" },
  end: { title: "Your first step takes about two minutes.", text: "One unhurried, 30-minute conversation with a health consultant." },

  lead: "Four steps, all private. The first one is ₹69 and takes 30 minutes.",
  stations: [
    { id: "pay", short: "Book your call", title: "Book your call", text: "A few quick details, then talk now or pick a time that suits you. Nothing on your statement says what it's for." },
    { id: "doctor", short: "Talk it through", title: "Talk it through", text: "A private, 30-minute discovery call with a health consultant, by video or audio. Camera on or off." },
    { id: "plan", short: "Get your plan", title: "Get your plan", text: "One plan from your care team, built around your food and your hours, and reviewed by a doctor." },
    { id: "ongoing", short: "Keep going", title: "Start, and keep going", text: "Sessions with your nutritionist and therapist, a home kit, and check-ins that move with your week." },
  ],
  scenes: {
    ...lifeline.scenes,
    doctor: { chip: { title: "Call with your consultant", meta: "Live · 12:04" } },
    plan: { chip: { title: "Your plan is ready", meta: "Reviewed by a doctor" }, pills: ["Food", "Movement", "Sleep"], trio: ["doctor", "leaf", "moon"] },
    ongoing: { label: "Your weeks", tag: "Dinner moved earlier", chip: { title: "Check-in moved", meta: "Thursday · kit delivered" }, icon: "growth" },
  },
};

/* ---- FAQ ----------------------------------------------------------------------------------- */
export const wlFaq = {
  title: { before: "Questions men actually", em: "ask." },
  items: [
    { q: "Will anyone find out?", a: "No. Your notes are seen only by your care team, the kit comes in a plain box, and messages and bank statements never name what it's for." },
    { q: "Is the ₹69 call with a doctor?", a: "No. It's a private, 30-minute discovery call with a health consultant, by video or audio. They listen, help you see what's behind the weight, and explain the plan that fits. A doctor reviews your plan once you start." },
    { q: "Do you prescribe weight-loss injections or pills?", a: "Not by default. Your plan is built on food, movement, sleep and stress, with a doctor overseeing it. If your doctor thinks medication would help, they'll explain why, and the choice is yours." },
    { q: "Will I have to give up the food I like?", a: "No. Your nutritionist plans around what you already eat at home, rice, roti and chai included, so the plan fits your family's kitchen." },
    { q: "What happens after the call?", a: "You get a clear recommendation for a plan, and you decide. There's no obligation to start, and you pay nothing more unless you choose a plan." },
    { q: "What's in the home training kit?", a: "[Kit contents to be confirmed.] It arrives in a plain box, with nothing on the outside to say what it's for." },
    { q: "I've tried everything. Why would this be different?", a: "Most attempts work on one thing at a time. Here a doctor, a therapist and a nutritionist work on sleep, stress, food and movement together, and adjust the plan as your weeks change." },
  ],
  card: {
    kicker: "Still have questions?",
    title: "Ask them on the call. That's what it's for.",
    detail: "30-minute discovery call",
    points: ["Video or audio, your choice", "No obligation after the call", "Nothing charged without your yes"],
  },
};

export const wlClosing = {
  title: { before: "Stop trying harder. Start with a", em: "plan." },
  sub: "30 private minutes with a health consultant. Video or audio, your choice.",
  cut: 3,
};
