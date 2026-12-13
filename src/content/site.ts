// All homepage copy lives here. Source: claude/homepage-copy.md (project).
// Anything in [brackets] is a placeholder to confirm before launch.
import { company } from "./legal/company";

export const site = {
  name: "maxmen",
  url: "https://www.maxmen.in", // [placeholder: production domain]
  // Search title and description name the programs (public page, see CLAUDE.md). Share previews stay neutral.
  title: "Private men's health care online in India · maxmen",
  description:
    "Private care for men in India, for sexual health and weight loss. Start with a ₹69, 30-minute call, then a plan reviewed by a registered doctor.",
  shareTitle: "maxmen · Men's health, privately",
  shareDescription: "Private care for men in India. Start with one 30-minute call for ₹69.",
  cta: {
    label: "Book your Private Consultation",
    short: "Book consultation",
    reassurance: ["Private", "No obligation", "Video or audio, your choice"],
  },
  nav: [
    { label: "Sexual health", href: "/sexual-health" },
    { label: "Weight loss", href: "/weight-loss" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ],
  mobileBar: { price: "₹69", detail: "30-min discovery call" },
  // Introductory pricing shown beside every booking button. LEGAL: the struck price must be a
  // genuine regular price actually charged (Consumer Protection Act / ASCI on reference pricing).
  offer: { was: "₹499", now: "₹69", note: "Introductory offer" },
} as const;

export const hero = {
  // One italic word per headline: the `em` part. Centred, nothing else on the first screen.
  title: { before: "Feel like", em: "yourself", after: "again." },
  // Small line, bottom left of the photo.
  brand: "Private, doctor-led care for men in India.",
  // One full-bleed image. Couple image for now, until the owner sends the final hero.
  image: {
    desktop: { src: "/photos/hero/couple-close.webp", width: 1672, height: 941, position: "50% 45%" },
    mobile: { src: "/photos/hero/couple-close.webp", width: 1672, height: 941, position: "54% 50%" },
    alt: "A couple close together, foreheads touching and eyes closed, her hand resting on his cheek in warm evening light.",
  },
} as const;

export type Program = "sexual-health" | "weight-loss" | "unsure";

// Icon strip: one sentence about the method. Icons open inside the line on scroll.
// Each part is text, or an icon id that sits right after the text before it.
export const strip = {
  line: { before: "We find what's really holding men back and build them", em: "a way forward", after: "." },
} as const;

// Section 2 · The questions you ask at 2 a.m.
export const night = {
  title: { before: "The questions you ask at", em: "2 a.m." },
  field: "Search privately",
  queries: [
    { q: "why am I tired even after 8 hours of sleep", t: "1:58 am" },
    { q: "how to lose belly fat after 30", t: "2:03 am" },
    { q: "is it normal to lose interest in sex", t: "2:09 am" },
    { q: "trouble keeping an erection at 32, is that normal", t: "2:14 am" },
    { q: "how do I even talk to a doctor about this", t: "2:21 am" },
  ],
  answer: { before: "It's not just", em: "you." },
  figure: {
    value: "27.3%",
    text: "of Indian men aged 15 to 49 are overweight or obese, up from 22.9% in the previous survey.",
    source: "National Family Health Survey (NFHS-6), 2023-24, Ministry of Health and Family Welfare. Previous survey: NFHS-5, 2019-21.",
  },
} as const;

// Section 3 · Where would you like to start?
// [placeholder] Card photos are stand-ins until the owner sends the final program images.
export const programs = {
  title: { before: "Where would you like to", em: "start?" },
  cards: [
    {
      program: "sexual-health" as Program,
      href: "/sexual-health",
      name: "Sexual health",
      line: "Closer, calmer, confident.",
      // What it helps with, shown as pills.
      concerns: ["Erectile dysfunction", "Early ejaculation", "Low desire"],
      body: "A doctor and a therapist work on it together, privately and at a pace that suits you.",
      image: { src: "/photos/programs/hand-rings.webp", width: 1122, height: 1402, position: "50% 42%", alt: "A woman's hand, wearing two gold rings, resting on a man's shoulder in warm light." },
    },
    {
      program: "weight-loss" as Program,
      href: "/weight-loss",
      name: "Weight loss",
      line: "Built for the life you already have.",
      concerns: ["Belly fat", "Stubborn weight", "Low energy"],
      body: "Planned around Indian food, your work hours and the way you actually live.",
      // zoom < 1 pulls the photo back inside the card; the plain studio wall (bg) fills around it.
      image: { src: "/photos/programs/man-joy.webp", width: 1536, height: 1024, position: "42% 30%", alt: "A man laughing with his head tilted back, fist to his chest.", zoom: 0.8, bg: "linear-gradient(90deg, #8E5129 0%, #9B5A2E 50%, #A5612F 100%)" },
    },
  ],
  unsure: "Not sure which one fits? That's normal. Book a private consultation and your health consultant will point you the right way.",
} as const;

// Section 4 · It's rarely just one thing. Tangle → untangle → one shared thread.
export const onePlan = {
  title: { before: "It's rarely just", em: "one", after: "thing." },
  intro: "A stressful month, short sleep, a slow metabolism and a doubt that won't switch off can all show up as the same problem. So we look at all of it.",
  payoff: "One plan. Three experts who talk to each other, so you never have to repeat yourself.",
  tangle: ["stress", "short sleep", "slow metabolism", "a doubt that won't switch off"],
  knot: "Same symptom.",
  experts: [
    { role: "Doctor", covers: "metabolism, sleep, hormones" },
    { role: "Therapist", covers: "stress, the doubt" },
    { role: "Health coach", covers: "food, movement, routine" },
  ],
  thread: {
    title: "Your care thread",
    note: "Illustrative example",
    messages: [
      { who: "Dr. Mehta", role: "Doctor", initial: "M", text: "Sleep averaging 5.2h. Holding off on medication for now." },
      { who: "Coach Aarav", role: "Health coach", initial: "A", text: "Moved dinner earlier, added a 20-min evening walk." },
      { who: "Riya", role: "Therapist", initial: "R", text: "Work stress peaks on Mondays. Session moved to Sunday." },
    ],
  },
} as const;

// Section 5 · Your first 30 minutes. Certainty: nothing about the call is a surprise.
export const firstCall = {
  title: { before: "Your first", em: "30", after: "minutes." },
  intro: "One unhurried call with a doctor, by video or audio. No waiting room, no forms to dread, nobody you know.",
  steps: [
    { at: "00", title: "A doctor says hello.", text: "A registered doctor, by name. You can see their qualification and council registration before you join." },
    { at: "05", title: "You tell it your way.", text: "Sleep, work, food, stress, what you've already tried. Nothing is too small or too awkward to bring up." },
    { at: "15", title: "What's really going on.", text: "Your doctor connects the dots and tells you plainly what they think sits behind it." },
    { at: "25", title: "A clear next step.", text: "You leave with a recommendation you understand, and no obligation to go further." },
  ],
  doctor: { name: "Dr [Name]", meta: "MBBS, MD · Reg. no. [number]" },
  image: { src: "/photos/consult-home.jpg", width: 1024, height: 1536, alt: "A man on his sofa at home, smiling at his phone during a call." },
  note: "₹69 · 30 minutes · Private",
} as const;

// Section 6 · Then, a plan that lives in your pocket. A tangible future (no outcomes, no numbers).
export const pocket = {
  title: { before: "Then, a plan that lives in your", em: "pocket." },
  intro: "After the call, your care team builds one plan and stays with you on it. Quietly, on your phone, at your pace.",
  points: [
    { icon: "checkin", title: "Weekly check-ins", text: "Short, private and on your schedule. Your team sees how the week really went.", detail: "3 of 4 this week" },
    { icon: "thread", title: "One team, one thread", text: "Your doctor, therapist and nutritionist read the same notes. You never start from zero.", detail: "Doctor · Therapist · Nutritionist" },
    { icon: "adjust", title: "A plan that adjusts", text: "Late meetings, travel, a festival week. The plan bends around your life, not the other way round.", detail: "Plan updated today" },
  ],
  phone: {
    greeting: "Good evening",
    week: "Week 3 of your plan",
    message: { from: "Your nutritionist", text: "Saw your note about late meetings. I've moved your bigger meal to lunch this week." },
    today: [
      { label: "Check-in with your therapist", meta: "7:30 pm · Audio" },
      { label: "A 20 minute walk after dinner", meta: "Habits" },
      { label: "Lights out by 11:15", meta: "Sleep" },
    ],
  },
} as const;

// Section 7 · Statement band. Conversion point 2.
export const statement = {
  title: { before: "Strength isn't a body type. It's a", em: "habit." },
  steps: ["Find the root cause", "Build one plan", "Make it a habit"],
  image: { src: "/photos/stretch-rooftop.jpg", width: 1536, height: 1024, alt: "A man stretching on a rooftop above the city at sunrise." },
} as const;

// Section 8 · The people on your side. Layout after Ro's advisor rail.
// PLACEHOLDERS: the portraits are stand-ins supplied for layout only (logos blurred) and every name,
// qualification and registration number must be replaced with your real doctors before launch
// (Telemedicine Practice Guidelines 2020: name, qualification, council registration).
export const experts = {
  title: { before: "The people on your", em: "side." },
  intro: "Every plan is reviewed by a registered doctor, and signed off by a senior physician, before it reaches you. You'll know who is treating you, with their qualifications and council registration, before your plan starts.",
  proof: [
    { title: "Verified registration", text: "Every doctor is registered with a State Medical Council" },
    { title: "Focused on men's health", text: "40+ years of combined clinical experience" },
    { title: "Reviewed, never rushed", text: "A senior physician signs off every plan" },
  ],
  people: [
    // Qualifications, specialty, years and patient counts are drafted, not yet confirmed: check each
    // against the doctor's NMC / state council registration and records before launch (the card
    // carries a "Verified" seal). The years add up to the "40+ years of combined clinical
    // experience" in `proof` above.
    { name: "Dr Jitendar Verma", quals: "MBBS, MS, MCh (Urology), Fellowship in Andrology", specialty: "Andrologist", text: "Leads the medical team. Treats erectile, desire and fertility concerns.", years: 18, patients: "6,000+", photo: "/photos/experts/doctor-1.webp" },
    { name: "Dr Saksham Saxena", quals: "MBBS, MS, MCh (Urology)", specialty: "Urologist", text: "Treats ejaculatory, prostate and urinary concerns.", years: 11, patients: "3,500+", photo: "/photos/experts/doctor-2.webp" },
    { name: "Dr Hitesh Rathi", quals: "MBBS, MD, DM (Endocrinology)", specialty: "Endocrinologist", text: "Manages weight, blood sugar and hormones.", years: 15, patients: "5,000+", photo: "/photos/experts/doctor-3.webp" },
  ],
  // Fourth card: the wider team, shown as a team (no invented person or photo).
  team: {
    title: "Therapists and nutritionists",
    role: "On your care team",
    text: "Qualified therapists and nutritionists work from the same notes as your doctor, so every part of your plan holds together.",
    rows: ["[Qualification, e.g. clinical psychology]", "[Registration or certification]"],
  },
  footnote: "Photos, names and registration details are placeholders until your doctors are confirmed.",
} as const;

// Section 9 · Privacy. The page's quiet promise. Every line here is a product rule, not marketing.
export const privacy = {
  title: { before: "Nobody needs to know but", em: "you." },
  intro: "Privacy isn't a setting at maxmen. It's how everything is built, from the box to the notification on your phone.",
  promises: [
    { icon: "box", title: "A plain box", text: "Unmarked packaging. Nothing on the outside says what's inside, or who it's from." },
    { icon: "lock", title: "Private records", text: "Your notes are seen only by the people treating you. Never sold, never shared for ads." },
    { icon: "bell", title: "Quiet notifications", text: "No condition is ever named on your lock screen, in an email subject or on a bank statement." },
    { icon: "toggle", title: "Your data, your choice", text: "You choose what you share, item by item, and can withdraw consent any time." },
  ],
  lock: { time: "9:41", date: "Tuesday, 8 December", app: "maxmen", ago: "now", text: "You have a new message from maxmen." },
} as const;

// Section 10 · Questions men actually ask.
export const faq = {
  title: { before: "Questions men actually", em: "ask." },
  items: [
    { q: "Will anyone find out?", a: "No. Your records are seen only by your care team, packaging is plain, and messages, emails and bank statements never name a condition. You decide what you share, item by item." },
    { q: "What happens on the ₹69 call?", a: "Thirty minutes with a health consultant, not a doctor, by video or audio. You talk it through your way, they help you see what sits behind it, and you leave with a clear next step. If you start a plan, a registered doctor reviews it." },
    { q: "Do I have to sign up for anything after?", a: "No. The call is complete on its own. If a plan makes sense, your consultant explains what it involves and what it costs, and the decision is yours." },
    { q: "Will I have to take medicines?", a: "Not by default. Most plans start with sleep, food, stress and movement. If your doctor thinks medicine would help, they'll explain why, and the choice stays with you." },
    { q: "Who are the doctors?", a: "Registered medical practitioners in India. You'll see your doctor's name, qualification and State Medical Council registration number before your plan starts." },
    { q: "What if I need to cancel or reschedule?", a: "You can move your call for free up to 2 hours before it starts. If you cancel before the call begins, or we can't connect with you, you get a full refund to your original payment method. Our cancellation and refund policy has the details." },
  ],
  card: {
    price: "₹69",
    kicker: "Still have questions?",
    title: "Ask them on a private call.",
    detail: "30-minute discovery call",
    points: ["Video or audio, your choice", "No obligation after the call", "Private from the first click"],
  },
} as const;

// Section 11 · Closing. Conversion point 3.
export const closing = {
  title: { before: "Make today the day you feel like", em: "yourself." },
  sub: "Private, doctor-led care that looks at the whole of you. Start with one unhurried conversation.",
} as const;

export const footer = {
  links: [
    { label: "Sexual health", href: "/sexual-health" },
    { label: "Weight loss", href: "/weight-loss" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Our experts", href: "#experts" },
    { label: "FAQ", href: "#faq" },
  ],
  // Legal links come from content/legal (legalDocs); company details from content/legal/company.
  company: `${company.legalName} · CIN ${company.cin} · Udyam ${company.udyam} · ${company.address.oneLine}`,
  disclaimer: "maxmen arranges private online consultations and therapist-led programmes. The discovery call is with a health consultant, not a doctor. Doctor consultations are with independent registered medical practitioners under the Telemedicine Practice Guidelines, 2020. It is not for emergencies: if you need urgent help, call 112 or go to your nearest hospital. Results vary from person to person.",
  contact: company.email.care,
} as const;

// Care, up close. Four looping macro films (poster stills until the videos arrive). Each card:
// a line, a still/video, and one small glass chip of the product so it reads as care, not stock.
// To add a film: set `video` to "/video/<name>.mp4" (and a .webm beside it); the poster stays.
export const upClose = {
  title: { before: "Care, up", em: "close." },
  intro: "What a maxmen plan actually feels like, week to week.",
  cards: [
    { title: "A doctor who listens", poster: "/photos/hero/hand-on-chest.webp", w: 1670, h: 941, pos: "60% 50%", video: "", chip: { who: "Your doctor", text: "Let's start with your sleep." } },
    { title: "One plan, written for you", poster: "/photos/hero/held-forearm.webp", w: 1672, h: 941, pos: "55% 50%", video: "", chip: { who: "Your plan", text: "Week 3 · 3 experts" } },
    { title: "Habits that fit your day", poster: "/photos/meal-overhead.jpg", w: 1536, h: 1024, pos: "50% 50%", video: "", chip: { who: "Today", text: "20 minute walk after dinner" } },
    { title: "Private, start to finish", poster: "/photos/texture-water.jpg", w: 1536, h: 1024, pos: "50% 50%", video: "", chip: { who: "Delivered", text: "Plain box, no labels" } },
  ],
} as const;

// How it works (replaces "Your first 30 minutes"). Voy-style timeline, four steps.
// Each step's `image` is a stand-in from the library until the generated stills arrive
// (prompts in the project doc claude/how-it-works-image-prompts.md).
export const howItWorks = {
  title: { before: "How it", em: "works." },
  steps: [
    {
      title: "Book your care session",
      text: "Pick a time that suits you and pay ₹69. It takes about two minutes, and nothing on your statement says what it's for.",
      checks: ["30 minutes, video or audio", "Private from the first click", "No obligation after the call"],
      image: { src: "/photos/consult-home.jpg", w: 1024, h: 1536, pos: "50% 40%", alt: "A man on his sofa at home, smiling at his phone." },
      chip: { icon: "calendar", title: "Care session booked", meta: "Tue · 7:30 pm" },
      pills: ["Video", "Audio"],
      cta: true,
    },
    {
      title: "Connect with a care expert",
      text: "A registered doctor joins you at your time. You talk it through your way, and they work out what's really behind it.",
      checks: ["Doctor's name and registration shown before you join", "Video or audio, your choice", "Private and confidential"],
      image: { src: "/photos/portrait-45.jpg", w: 1024, h: 1536, pos: "50% 30%", alt: "A man in a linen shirt listening calmly, warm light on his face." },
      chip: { icon: "video", title: "Call with Dr [Name]", meta: "Live · 12:04" },
      pills: [],
      cta: false,
    },
    {
      title: "Start your treatment",
      text: "Your doctor, therapist and nutritionist agree one plan. If medicine is part of it, it arrives in a plain box with no labels.",
      checks: ["One plan from three experts", "Medicine only if your doctor recommends it", "Discreet delivery"],
      image: { src: "/photos/meal-overhead.jpg", w: 1536, h: 1024, pos: "45% 50%", alt: "A home-cooked Indian meal on a stone counter in morning light." },
      chip: { icon: "plan", title: "Your plan is ready", meta: "3 experts · 1 plan" },
      pills: ["Doctor", "Therapist", "Nutritionist"],
      cta: false,
    },
    {
      title: "Experience personalised care",
      text: "Short weekly check-ins, and a plan that adjusts as your week does. Your care team is a message away between sessions.",
      checks: ["Weekly check-ins", "Your plan adapts to your life", "Message your team between sessions"],
      image: { src: "/photos/run-dawn.jpg", w: 1536, h: 1024, pos: "38% 50%", alt: "A man running along the sea front at sunrise." },
      chip: { icon: "check", title: "Weekly check-in", meta: "Plan updated today" },
      pills: [],
      cta: false,
    },
  ],
} as const;

// Care that fits your life (replaces "Care, up close."). Voy-style bento of four soft cards.
export const fitsLife = {
  title: { before: "Care that fits your", em: "life." },
  cards: {
    call: "See your doctor from anywhere",
    box: "Delivered in a plain box",
    calendar: "Move check-ins around your week",
    chat: "Your care team, a message away",
  },
  chat: [
    { from: "team", who: "Your care team", text: "Hi! Just checking in. How did this week go?" },
    { from: "you", text: "Better than last week. Sleeping earlier now." },
  ],
  month: "January 2027",
} as const;
