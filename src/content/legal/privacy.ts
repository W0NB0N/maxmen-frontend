// Privacy policy: the notice under the Digital Personal Data Protection Act, 2023, merged with the
// "Confidentiality of therapy sessions and personal information" policy from legal.txt. Kept true to
// what the backend actually stores (backend/CONTEXT.md, app/services/data_rights.py) and the
// processors it uses. If a processor or a data field changes, update this page.
import { company as c, mail } from "./company";
import type { LegalDoc } from "./types";

export const privacy: LegalDoc = {
  href: "/privacy",
  metaTitle: "Privacy policy",
  description: "What maxmen collects, why, who can see it, how long we keep it and how to exercise your rights.",
  title: { before: "Your privacy,", em: "plainly." },
  intro:
    "What you share with us is personal. This policy explains what we collect, why we need it, who can see it and the control you have over it.",
  summary: [
    "We collect only what we need to arrange and deliver your care.",
    "Your health information is seen only by the people involved in your care, and only for that purpose.",
    "We never sell your data, and never use it for advertising or testimonials without your separate consent.",
    "Messages, emails and payment statements never name a condition.",
    "You can ask to see, correct or erase your data, and withdraw consent, at any time.",
  ],
  sections: [
    {
      id: "who",
      title: "Who we are",
      blocks: [
        `maxmen is a brand of ${c.legalName} (CIN ${c.cin}), ${c.address.oneLine}. We decide how and why your personal data is processed, which makes us the "Data Fiduciary" under the Digital Personal Data Protection Act, 2023 (the DPDP Act).`,
        "This policy applies to our website, the booking flow, our calls and sessions, WhatsApp messages and any other way you deal with us.",
      ],
    },
    {
      id: "collect",
      title: "What we collect",
      blocks: [
        {
          table: {
            caption: "The personal data we collect, when, and why",
            head: ["What", "When", "Why"],
            rows: [
              ["Mobile number", "When you start booking", "To sign you in with a one-time code, and to contact you about your care"],
              ["Your name", "When you give it (optional at first)", "To address you and keep your records straight"],
              ["The area you'd like help with (for example sexual health or weight)", "When you book", "To match you with the right consultant and programme"],
              ["Your consents, with the time and the IP address they were given from", "When you tick them", "As a record that you agreed, which the law requires"],
              ["Payment details: amount, status and Razorpay reference numbers", "When you pay", "To confirm payments, issue refunds and keep accounts. Razorpay handles your card, UPI or bank details; we never see or store them"],
              ["Booking details: times, call or video preference, attendance", "When you book and attend", "To run your calls and sessions"],
              ["Health information: your concern, medical history, medicines, lifestyle, goals and progress", "During calls, sessions and check-ins", "To understand your situation, plan your care and measure progress"],
              ["Clinical records: consultation and session notes, assessments, prescriptions and therapy plans", "Created by your care team", "To deliver safe, continuous care and keep records the law requires"],
              ["Messages: WhatsApp conversations, support tickets, feedback and check-in answers", "When you write to us or reply", "To support you and improve our service"],
              ["Technical data: IP address, browser and device information, error logs", "When you use our website", "To keep the website secure and working"],
            ],
          },
        },
        "We don't ask for anything we don't need. You may choose not to share some information, but your care team may then be unable to assess or support you safely.",
        "We do not knowingly collect data from anyone under 18. If we learn that we have, we delete it.",
      ],
    },
    {
      id: "use",
      title: "How we use it",
      blocks: [
        "We use your personal data only to:",
        {
          list: [
            "sign you in and keep your account secure;",
            "arrange, deliver and follow up on your discovery call, programme and sessions;",
            "share relevant information with a doctor or other professional involved in your care;",
            "take payments, issue refunds and keep accounts;",
            "send booking confirmations, reminders, prescriptions and care updates;",
            "handle questions, complaints and data requests;",
            "check the quality and safety of our care, including professional supervision;",
            "meet our legal obligations, and protect our rights where the law allows.",
          ],
        },
        "We process your data on the basis of your consent, which you give in the booking flow and when you join a programme, and for the legitimate uses the DPDP Act allows, such as meeting a legal obligation or responding to a medical emergency.",
      ],
    },
    {
      id: "who-sees",
      title: "Who can see your information",
      blocks: [
        "Access inside maxmen is limited by role, and every access to customer records is logged.",
        {
          list: [
            "**Your health consultant, therapist, doctor and nutritionist** see the health information they need to care for you. They see only their own patients.",
            "**Our operations, sales and support team** see your contact and booking details, and the area you asked for help with, so they can schedule and help you. They do not see your clinical notes or prescriptions.",
            "**A small number of senior staff** can see more, for supervision, quality review, refunds and data requests.",
          ],
        },
        "Everyone who works with you is bound by a written confidentiality agreement, and those obligations continue after they leave.",
      ],
    },
    {
      id: "sharing",
      title: "When we share it",
      blocks: [
        "**We never sell your personal data, and never share it for advertising.** We share it only:",
        {
          list: [
            "with a doctor or other healthcare provider involved in your care, with your consent;",
            "with the service providers listed below, who process it on our instructions;",
            "where the law requires it, for example a court order or a lawful request from a government authority;",
            "where it's needed to protect someone's life or health in a genuine emergency, as the law allows.",
          ],
        },
        "We share only what is reasonably necessary for the purpose.",
        { sub: "Our service providers" },
        {
          table: {
            caption: "Service providers that process personal data for us",
            head: ["Provider", "What they do for us"],
            rows: [
              ["Razorpay", "Takes payments and processes refunds"],
              ["Meta (WhatsApp Business Platform)", "Sends and receives our WhatsApp messages, including sign-in codes"],
              ["Google (Calendar and Meet)", "Creates video call links and calendar entries for your calls and sessions"],
              ["Vercel", "Hosts our website and counts page visits (Vercel Web Analytics, no cookies)"],
              ["Render", "Runs our booking and records system"],
              ["Our database and file storage provider (Supabase or Neon)", "Stores your records, encrypted, including prescription files in private storage"],
              ["Sentry", "Records technical errors so we can fix them"],
            ],
          },
        },
        "Some of these providers store or process data outside India. Where they do, it's under contracts that require them to protect it, and only to countries the Government of India has not restricted.",
      ],
    },
    {
      id: "discretion",
      title: "Discretion in every message",
      blocks: [
        {
          list: [
            "Our WhatsApp messages, email subjects and notifications never name a condition. A typical message reads: \"Your maxmen consultation is confirmed for 7:30 pm.\"",
            "Links we send you, and the titles of the pages they open, never name a condition.",
            "Your bank or UPI statement shows a neutral business name.",
            "We never write your health details into our technical logs.",
          ],
        },
      ],
    },
    {
      id: "recording",
      title: "Recordings, testimonials and marketing",
      blocks: [
        {
          list: [
            "We never audio-record, video-record or photograph a call or session for promotional purposes without your separate consent.",
            "We record a call for any other purpose, such as quality or clinical records, only if we tell you at the start and you agree. You can say no without it affecting your care.",
            "We never use your information, story or image in advertising, testimonials, social media or anywhere public without your separate, specific and informed consent. Consenting to care is never consent to promotion.",
            "We send marketing messages only if you've agreed to them, and you can stop them at any time.",
          ],
        },
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      blocks: [
        "We use organisational and technical safeguards appropriate to health data, including encrypted connections, encrypted backups, role-based access, audit logs of who viewed what, one-time sign-in codes that expire in minutes and are never stored in readable form, and private file storage reached only through short-lived links.",
        `No system is perfectly secure. If a breach affects your data, we'll tell you and the Data Protection Board of India as the law requires, and explain what we're doing about it.`,
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      blocks: [
        {
          list: [
            "**Your care records** are kept while you have an account with us, so your care stays continuous.",
            "**If you ask us to erase your data,** we remove your name, number, health answers, notes and messages, and keep only what the law requires: payment and refund records (for tax and accounting), the record that you gave consent, and prescriptions already issued, which medical record rules require us to keep, with your name and contact details removed.",
            "**Sign-in codes** expire within minutes.",
            "**Technical logs** are kept for a short time, usually no more than 90 days.",
          ],
        },
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      blocks: [
        "Under the DPDP Act, you have the right to:",
        {
          list: [
            "**access** a summary of your personal data and how we use it, and a copy of it;",
            "**correct, complete or update** inaccurate or incomplete data;",
            "**erase** your data, subject to what the law requires us to keep;",
            "**withdraw consent** at any time, as easily as you gave it;",
            "**nominate** someone to exercise these rights for you if you die or become unable to;",
            "**raise a grievance** with us, and then with the Data Protection Board of India if you're not satisfied.",
          ],
        },
        `To use any of these rights, write to ${mail(c.email.care)} from, or mentioning, the mobile number you registered with. We may ask you to confirm it's you before we act. We respond within 30 days.`,
      ],
    },
    {
      id: "withdraw",
      title: "Withdrawing consent",
      blocks: [
        "You can withdraw consent at any time by writing to us. To stop WhatsApp updates, reply STOP to any of our messages, and START to turn them back on.",
        "Withdrawing consent doesn't undo what we did lawfully before. If you withdraw consent to us processing your health information, we won't be able to continue your care, and we'll explain what that means for any programme you've paid for under our [Cancellation and refund policy](/refunds).",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and storage on your device",
      blocks: [
        "Our website does not use advertising or tracking cookies. We keep two small items in your browser:",
        {
          list: [
            "a sign-in token, so you stay signed in during booking (removed when you sign out);",
            "a note that you've already seen the opening animation, which clears when you close the tab.",
          ],
        },
        "Razorpay's payment window may set its own cookies to process your payment securely.",
        "To see which pages are visited, we use Vercel Web Analytics. It sets no cookies and stores nothing in your browser. It records the page address (without anything after a ? or #), the referring site, and your browser, device type and country. It does not record your name, phone number, health details or what you type, and it does not track you across other websites.",
      ],
    },
    {
      id: "confidentiality",
      title: "Confidentiality is not absolute",
      blocks: [
        "We keep what you share confidential, but there are narrow exceptions set by law: a court order, a legal duty to report, or a genuine risk to someone's life or safety. In those cases we disclose only what is required, and we'll tell you unless the law prevents it.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        "If we change how we use your data, we'll update this page and its version and date. If a change is significant, we'll tell you before it takes effect and, where the law requires, ask for your consent again.",
      ],
    },
    {
      id: "contact",
      title: "Questions and complaints",
      blocks: [
        `For privacy questions and data requests, write to ${mail(c.email.care)}. For complaints, contact our Grievance Officer, ${c.grievanceOfficer.name}, at ${mail(c.email.grievance)}. See [Grievance redressal](/grievance) for timelines and how to escalate, including to the Data Protection Board of India.`,
      ],
    },
  ],
};
