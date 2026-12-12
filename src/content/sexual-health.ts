// /sexual-health. Copy from the sexual-health page build (new_frontend/sexual-page) and its copy
// file (frontend-copy/maxmen-sexual-health-page-copy.md), set into the homepage's sections.
// Public marketing page: the program name may appear in the URL and title; specific conditions stay
// in on-page headings, body and FAQ only. Anything in [brackets] is a placeholder.
import { lifeline } from "./lifeline";
import type { LifelineData } from "./lifeline";
import type { Beat } from "./insights";

export const shMeta = {
  title: "Sexual health care for men",
  description: "Private sexual health care for men in India. A ₹69, 30-minute call with a health consultant, then a plan reviewed by a doctor.",
  // Share previews stay neutral.
  shareTitle: "Private care for men · maxmen",
  shareDescription: "Private care for men in India. Start with one 30-minute call for ₹69.",
} as const;

export const shHero = {
  title: { before: "Time to have the sex", em: "you want.", after: "" },
  brand: "Private, doctor-led sexual health care, from home.",
  desktop: { src: "/photos/hero/sh-couple.webp", width: 1672, height: 941, position: "50% 40%" },
  phone: { src: "/photos/hero/sh-couple.webp", width: 1672, height: 941, position: "46% 50%" },
};

/* ---- Put it in your own words: a private, visual check-in. Nothing is saved or sent. ---------- */
export type ConcernKey = "erections" | "timing" | "desire" | "nerves";
export const sayIt = {
  title: { before: "Say it in your own", em: "words." },
  intro: "No medical terms needed. Tap what sounds like you, and see what it's called, what usually sits behind it and how common it is.",
  privacy: "Stays on this screen. Nothing you tap is saved or sent.",
  steps: ["What's been happening?", "For how long?", "How much is it on your mind?"],
  phrases: [
    { k: "erections", text: "It doesn't stay hard" },
    { k: "timing", text: "It's over too quickly" },
    { k: "desire", text: "Just not in the mood" },
    { k: "nerves", text: "Overthinking the whole time" },
    { k: "erections", text: "Losing it halfway through" },
    { k: "timing", text: "I can't hold on" },
    { k: "nerves", text: "Worried about letting her down" },
    { k: "desire", text: "Too tired for it" },
    { k: "erections", text: "Fine some days, not others" },
    { k: "nerves", text: "Freezing up in the moment" },
    { k: "desire", text: "Avoiding getting close" },
    { k: "timing", text: "No control over when" },
    { k: "erections", text: "Morning erections have stopped" },
    { k: "desire", text: "It feels like a chore" },
    { k: "nerves", text: "Fine alone, not with someone" },
    { k: "timing", text: "Dreading it'll happen again" },
  ] as { k: ConcernKey; text: string }[],
  duration: ["Less than a month", "A few months", "Over a year"],
  weight: ["Not much", "Quite a bit", "A lot"],
  concerns: {
    erections: {
      name: "Erectile dysfunction",
      line: "Trouble getting or keeping an erection.",
      checks: ["Stress", "Sleep", "Weight", "Blood flow", "Blood sugar"],
      stat: { low: 20, high: 64, text: "of Indian men studied reported erection problems.", ref: 1 },
    },
    timing: {
      name: "Early ejaculation",
      line: "Finishing sooner than you'd like, most of the time.",
      checks: ["Anxiety", "Stress", "Habits"],
      stat: { low: 18, high: 55, text: "of Indian men studied reported finishing too soon.", ref: 1 },
    },
    desire: {
      name: "Low desire",
      line: "Less interest in sex than you used to have.",
      checks: ["Sleep", "Stress", "Mood", "Hormones"],
      stat: null,
    },
    nerves: {
      name: "Performance anxiety",
      line: "Worry about sex that gets in the way of it.",
      checks: ["Stress", "Confidence", "Past experiences"],
      stat: { low: 9, high: 25, text: "of men live with performance anxiety.", ref: 2 },
    },
  } as Record<ConcernKey, { name: string; line: string; checks: string[]; stat: { low: number; high: number; text: string; ref: number } | null }>,
  desireNote: "One of the most common things men raise on the call, and often tied to sleep, stress and mood.",
  resultTitle: { before: "You've done the hardest part:", em: "saying it." },
  resultText: "Whatever you picked, the next step is the same: one private call. Your consultant will ask about exactly this.",
  resultLabel: { called: "What it's usually called", behind: "What your care team looks at", common: "How common it is" },
  sources: [
    "Review of Indian studies, Journal of Psychosexual Health, 2025.",
    "Pyke RE. Sexual performance anxiety. Sexual Medicine Reviews, 2020.",
  ],
};

/* ---- It's rarely just in your head: six areas, each with one figure from published research ---- */
export const rootCauses = {
  title: { before: "It's rarely just in your", em: "head." },
  intro: "Your care team looks at the whole picture, not just the symptom. These are the six areas they'll ask you about.",
  hint: "Scroll, or pick an area",
  beats: [
    {
      name: "Blood flow",
      line: "Erections depend on healthy circulation, so heart health matters too.",
      value: "2", unit: "years",
      claim: "In men with heart disease, erection problems usually showed up about two years before any heart symptoms.",
      visual: { kind: "timeline", from: "Erection problems", to: "Heart symptoms", gap: "about 2 years" },
      source: "Montorsi P et al. European Urology, 2003.",
    },
    {
      name: "Stress and anxiety",
      line: "A busy mind keeps the body on alert, which works against arousal.",
      value: "9 to 25", unit: "%",
      claim: "of men live with performance anxiety at some point.",
      visual: { kind: "dots", solid: 9, soft: 25 },
      source: "Pyke RE. Sexual Medicine Reviews, 2020.",
    },
    {
      name: "Sleep",
      line: "Short or broken sleep lowers energy, mood and desire.",
      value: "10 to 15", unit: "%",
      claim: "lower testosterone after one week of five-hour nights, in healthy young men.",
      visual: { kind: "bars", rows: [{ label: "8 hours a night", value: 1, text: "Usual" }, { label: "5 hours a night", value: 0.87, text: "10 to 15% lower" }] },
      source: "Leproult R, Van Cauter E. JAMA, 2011.",
    },
    {
      name: "Weight and blood sugar",
      line: "Extra weight and high sugar can affect blood vessels and hormones.",
      value: "1 in 2", unit: "",
      claim: "men with diabetes have erection problems, across 145 studies.",
      visual: { kind: "people", lit: 5, of: 10 },
      source: "Kouidrat Y et al. Diabetic Medicine, 2017.",
    },
    {
      name: "Hormones",
      line: "Changes in hormone levels can lower desire and energy.",
      value: "1.6", unit: "% a year",
      claim: "average fall in testosterone as men age.",
      visual: { kind: "decline", from: 100, to: 62, years: [40, 70] },
      source: "Feldman HA et al. Journal of Clinical Endocrinology & Metabolism, 2002.",
    },
    {
      name: "Habits",
      line: "Smoking, alcohol and some medicines can all play a part.",
      value: "1.5", unit: "×",
      claim: "the risk of erection problems for men who smoke.",
      visual: { kind: "bars", rows: [{ label: "Don't smoke", value: 1 / 1.5, text: "1×" }, { label: "Smoke", value: 1, text: "1.5×" }] },
      source: "Cao S et al. PLoS One, 2013.",
    },
  ] as Beat[],
  footnote: "Figures from published research, shown to explain what your care team checks. Not a diagnosis.",
};

/* ---- Bento: why men choose maxmen ---------------------------------------------------------- */
export const shBento = {
  title: { before: "Why men choose", em: "maxmen." },
  lead: "We treat the cause with lifestyle and therapy, entirely online. No clinic, no waiting room, no prescription you didn't ask for.",
  call: { title: "100% online", note: "Video or audio from home. No clinic, no waiting room.", caller: "Your care team" },
  box: { title: "100% confidential", note: "Plain box, no labels. Nothing on your statement." },
  life: {
    title: "Lifestyle and therapy changes",
    note: "We work on what's behind it: sleep, stress, habits and confidence.",
    progress: {
      title: "Your progress", meta: "Week 3", ring: "3/4",
      rows: [
        { label: "Sleep routine", value: "5 of 7 nights", share: 5 / 7 },
        { label: "Breathing exercises", value: "4 of 7 days", share: 4 / 7 },
        { label: "Therapy sessions", value: "2 of 3 done", share: 2 / 3 },
      ],
      foot: "Doctor review on Friday",
    },
  },
  pills: {
    title: "No mandatory pills or injections",
    note: "Nothing is prescribed by default. You decide.",
    plan: { title: "Your plan", meta: "Built with you", items: ["Sleep routine", "Breathing exercises", "Therapy sessions", "Nutrition plan"], optional: { label: "Medication", meta: "Optional · your choice" } },
  },
  nutri: {
    title: "Your nutritionist plans around the food at home.",
    note: "Rice, roti and chai stay.",
    photo: { src: "/photos/meal-overhead.jpg", width: 1536, height: 1024, position: "50% 50%" },
    chips: [{ icon: "check", text: "Rice, roti and chai stay" }, { icon: "update", text: "Updated this week" }] as const,
  },
  chat: {
    title: "No questions asked",
    note: "Nothing to explain or justify. We listen, we never judge.",
    messages: [
      { from: "team", text: "Tell us in your own words. There's nothing you need to explain or justify." },
      { from: "you", text: "Things feel calmer this week." },
    ],
    reply: "Good to hear. Message us any time; we reply within [X hours].",
  },
};

/* ---- How it works -------------------------------------------------------------------------- */
export const shLifeline: LifelineData = {
  ...lifeline,
  end: { title: "Your first step takes about two minutes.", text: "One unhurried, 30-minute conversation with a health consultant." },
  stations: [
    { id: "pay", short: "Book for ₹69", title: "Book your ₹69 call", text: "Choose a time that suits you. It takes about two minutes, and your bank statement won't say what it's for." },
    { id: "doctor", short: "Talk it through", title: "Talk to a health consultant", text: "A private 30-minute discovery call by video or audio. Tell it your way; no awkward questions, no judgement." },
    { id: "plan", short: "Your plan", title: "Get your doctor-reviewed plan", text: "Lifestyle changes, therapy and nutrition, put together by a doctor, therapist and nutritionist. No mandatory pills or injections." },
    { id: "ongoing", short: "Follow up", title: "Follow up, privately", text: "Regular check-ins keep your plan on track, and any kit in your plan arrives in a plain box." },
  ],
  scenes: {
    ...lifeline.scenes,
    doctor: { chip: { title: "Call with your consultant", meta: "Live · 12:04" } },
    plan: { chip: { title: "Your plan is ready", meta: "No mandatory pills" }, pills: ["Lifestyle", "Therapy", "Nutrition"], trio: ["doctor", "chat", "leaf"] },
    ongoing: { label: "Your follow-ups", tag: "Therapy session", chip: { title: "Next follow-up", meta: "Thu · 7:30 pm" }, icon: "repeat" },
  },
};

/* ---- FAQ ----------------------------------------------------------------------------------- */
export const shFaq = {
  title: { before: "Questions men actually", em: "ask." },
  items: [
    { q: "Will anyone find out?", a: "No. Your records are seen only by your care team, packaging is plain, and messages, emails and bank statements never name a condition. You decide what you share, item by item." },
    { q: "Is this just something that happens with age?", a: "It gets more common with age, but age is rarely the whole story. Stress, sleep, weight and blood flow often play a part, and those can be looked at at any age." },
    { q: "Is it just stress?", a: "Sometimes stress is the main thing, and sometimes it sits on top of something physical. Your doctor and therapist look at both, so you're not left guessing." },
    { q: "Do I have to visit a clinic?", a: "No. Everything happens online, by video or audio, from wherever you're comfortable. Any kit in your plan is delivered to you in a plain box." },
    { q: "Will I have to take pills or injections?", a: "No. Your plan is built on natural treatment: lifestyle changes, therapy and nutrition. Nothing is mandatory, and every choice stays with you." },
    { q: "What happens on the ₹69 call?", a: "A private 30-minute discovery call with a health consultant, by video or audio. You talk it through your way, nothing you say is judged, and you leave knowing your next step. If a plan fits, it is reviewed by a doctor." },
    { q: "What if it's urgent?", a: "maxmen is not for emergencies. An erection that lasts more than four hours, chest pain or sudden new symptoms need care right away: call 112 or go to your nearest hospital." },
    { q: "What if I need to cancel or reschedule?", a: "[Refund and reschedule policy to be confirmed.]" },
  ],
  card: {
    kicker: "Still have questions?",
    title: "Talk it through, in private.",
    detail: "30-minute discovery call",
    points: ["Video or audio, your choice", "No obligation after the call", "Private from the first click"],
  },
};

export const shClosing = {
  title: { before: "Feel close again, one private step at a", em: "time." },
  sub: "Book your private 30-minute call today. A health consultant, a clear next step, and nothing on your statement.",
  cut: 3,
};
