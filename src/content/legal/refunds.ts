// Cancellation and refund policy. Part 1 (the ₹69 call) and Part 2 (leaving a programme early) are
// the owner's decisions of 13 Dec 2026; Part 3 is the Zero-Improvement Refund Policy from legal.txt.
// Razorpay KYC requires this page.
import { company as c, mail } from "./company";
import type { LegalDoc } from "./types";

export const refunds: LegalDoc = {
  href: "/refunds",
  metaTitle: "Cancellation and refund policy",
  description: "How to reschedule or cancel with maxmen, when you get a refund and how long it takes.",
  title: { before: "Cancellations and", em: "refunds." },
  intro:
    "Plans change. Here's exactly what happens to your booking and your money when they do, written so there are no surprises.",
  summary: [
    "Move your discovery call for free, up to 2 hours before it starts.",
    "Cancel your call any time before it starts for a full refund. If we cancel or can't connect with you, you get a full refund too.",
    "Leave a programme early and we refund the sessions you haven't used.",
    "Some programmes carry a conditional Zero-Improvement Refund if you complete them and see no measurable improvement.",
    "Approved refunds go back to your original payment method.",
  ],
  sections: [
    {
      id: "discovery-call",
      title: "The discovery call",
      blocks: [
        { sub: "Rescheduling" },
        "You can move your call to another time for free, as often as you need, up to **2 hours before** it is due to start. Reply to your WhatsApp confirmation or write to us, and we'll find a new time.",
        { sub: "Cancelling" },
        {
          list: [
            "**You cancel before the call starts:** you get a full refund.",
            "**We cancel, or can't deliver the call** (for example, no consultant is available or a technical problem on our side stops it): you get a full refund, or a new time if you prefer.",
            "**We can't reach you at the booked time:** we'll try again and message you a link to rebook, free of charge. If you'd rather not rebook, ask us for a refund before a call takes place.",
            "**Once the call has taken place,** the fee is not refundable, because the service has been delivered.",
          ],
        },
        "If a call was cut short or didn't happen as it should because of a problem on our side, tell us and we'll put it right with a new call or a refund.",
      ],
    },
    {
      id: "programmes",
      title: "Programmes",
      blocks: [
        { sub: "Before your programme starts" },
        "If you cancel after paying but before your first session, you get a full refund, minus the listed price of any separately priced consultation (such as a doctor or dietitian consultation) that has already been delivered.",
        { sub: "Leaving a programme early" },
        "You can stop your programme at any time. If you do, we refund the **sessions you haven't used**, worked out as:",
        { note: "Refund = programme price − (sessions delivered × per-session price) − listed price of any separately priced consultations already delivered." },
        "The per-session price and the price of any included consultation are set out in your package terms before you pay. A session counts as delivered if it took place, or if you missed it without notice and it couldn't reasonably be rebooked. A session you rescheduled in good time does not count.",
        "Stopping early means the Zero-Improvement Refund below no longer applies, because it depends on completing the programme. It never affects your right to a refund for unused sessions.",
        { sub: "Pausing on medical advice" },
        "If a doctor advises you to pause, we'll hold your remaining sessions and extend your programme period, or, if you can't continue, refund the unused sessions in full. A medically advised pause is never treated as non-compliance.",
        { sub: "If we can't deliver" },
        "If we cancel your programme, or can't provide the sessions you paid for, you get a refund for everything not delivered. We will never refuse a legitimate refund caused by our own failure to deliver.",
      ],
    },
    {
      id: "zero-improvement",
      title: "Zero-Improvement Refund Policy",
      blocks: [
        "We're committed to structured, therapist-led programmes with regular progress monitoring. Because individual outcomes vary, programmes marked as eligible carry a **conditional Zero-Improvement Refund**: if you complete the whole programme and the final assessment shows no measurable improvement against the goals we agreed at the start, you can apply for a refund.",
        "This is a conditional commitment, **not an unconditional money-back guarantee**. Your package terms say whether your programme is eligible.",
        { sub: "Taking part" },
        "To qualify, we ask you to:",
        {
          list: [
            "attend your scheduled therapy sessions, and follow-ups (usually every 10 days, or as your programme sets out);",
            "complete the exercises and activities agreed with your therapist;",
            "keep and share the progress records we reasonably ask for;",
            "take part in the initial, intermediate and final assessments;",
            "follow the agreed programme for its full duration.",
          ],
          ordered: true,
        },
        "Reasonable rescheduling is allowed for genuine personal difficulties, medical reasons or emergencies. If we think you're not taking part enough to meet these conditions, we'll tell you in writing at the time, so you have the chance to catch up.",
        { sub: "Measuring where you start" },
        "Before your programme begins, we document your starting point and the goals we'll measure progress against, and tell you which indicators the final review will use. Depending on your concern, these may include:",
        {
          list: [
            "**Erectile dysfunction:** erectile function indicators, your own report of progress, and a validated questionnaire such as the IIEF-5 where suitable.",
            "**Premature ejaculation:** indicators of ejaculatory control, your own report of progress, related distress and satisfaction, and a validated assessment where suitable.",
            "**Performance-related concerns:** agreed behavioural indicators, confidence indicators and relevant functional improvements.",
            "**Other wellness concerns:** the indicators documented at your initial assessment.",
          ],
        },
        "Any medical assessment or diagnosis remains the responsibility of a qualified medical practitioner.",
        { sub: "What counts as zero improvement" },
        "Zero improvement means your final assessment shows **no measurable positive change** against the agreed goals, compared with your initial assessment. We look at:",
        {
          list: [
            "your initial and final assessment records;",
            "your own report of progress;",
            "relevant objective or validated indicators, where appropriate;",
            "your participation in the programme;",
            "the goals agreed at the start.",
          ],
        },
        "A small change in one indicator doesn't decide the outcome on its own: we consider the overall documented result fairly and reasonably. The decision is never based only on your therapist's opinion.",
        { sub: "Who is eligible" },
        "You can be considered for this refund when all of the following are true:",
        {
          list: [
            "you completed the whole programme;",
            "you attended the required sessions and follow-ups, allowing for agreed rescheduling;",
            "you substantially completed the agreed therapy activities;",
            "you shared the progress information we asked for;",
            "initial and final assessments are available;",
            "the final assessment shows zero measurable improvement against the agreed goals;",
            "you didn't materially obstruct the assessment process.",
          ],
          ordered: true,
        },
        { sub: "When taking part falls short" },
        "Eligibility may be affected by material non-compliance, such as repeatedly missing sessions without telling us, consistently not completing agreed activities, repeatedly refusing assessments, giving materially inaccurate information, or leaving the programme before it ends.",
        "A single missed session or an isolated lapse will not, on its own, make you ineligible. Genuine medical difficulties, side effects, personal emergencies and other exceptional circumstances are considered individually, and we may offer an adjusted schedule, a pause or a revised programme. Any decision to reject a claim is supported by documented reasons that we share with you.",
        { sub: "Doctor consultations during a programme" },
        {
          list: [
            "If you need a medical evaluation, we may recommend a Registered Medical Practitioner. The doctor decides independently on any diagnosis, tests, medicine or treatment.",
            "Medical treatment and therapist-led services remain separate professional responsibilities.",
            "Following a reasonable medical recommendation is never treated as non-compliance. A medically advised pause or stop is considered individually in your review.",
            "Doctor consultation fees and third-party medical costs are treated as set out in your package terms.",
          ],
        },
        { sub: "How a claim is reviewed" },
        "Every claim gets a fair, documented review covering: programme completion, attendance and agreed rescheduling, your participation in exercises and therapy, your initial and final assessment records, and the agreed goals. Your therapist and an authorised maxmen representative review it together and prepare a written assessment and decision, which we share with you with our reasons.",
        "If you disagree, you can ask for a further review by an authorised reviewer who was not solely responsible for the first decision.",
        { sub: "How much is refunded" },
        "The refund amount, and any deductions that could apply, are set out in your package terms **before you pay**. They show the total programme price, the value of any separately priced services, the value of any included doctor consultation, and any third-party charges payable separately. No undisclosed or arbitrary deductions are ever made. Any deduction must have a disclosed, reasonable and proportionate basis and comply with the law. We share the calculation with you in writing.",
      ],
    },
    {
      id: "how-to",
      title: "How to ask for a refund",
      blocks: [
        `Write to ${mail(c.email.care)} from, or mentioning, the mobile number you booked with, or reply to any of our WhatsApp messages. Tell us what you'd like refunded and why. You don't need to give us any medical details to cancel.`,
        "For a Zero-Improvement claim, apply within 30 days of your final assessment, so the records are fresh.",
      ],
    },
    {
      id: "timeline",
      title: "When you get your money",
      blocks: [
        {
          list: [
            "Refunds for the discovery call, unused sessions and services we couldn't deliver are started within **7 business days** of your request being approved.",
            "Approved Zero-Improvement refunds are started within **10 to 15 business days** of approval.",
            "Refunds go back to the original payment method, through Razorpay. Banks and UPI apps usually take another 5 to 7 business days to show the money in your account.",
            "We'll message you when your refund has been started, with its reference number.",
          ],
        },
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      blocks: [
        "Nothing in this policy limits your rights or remedies under the Consumer Protection Act, 2019, or any other law. If anything here is unclear, we'll read it fairly and in line with the law. If you're unhappy with a refund decision, you can use our [grievance process](/grievance).",
      ],
    },
  ],
};
