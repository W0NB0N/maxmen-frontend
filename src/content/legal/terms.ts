// Terms and Conditions. The visitor ticks "I agree to the Terms and Conditions" on the phone step of
// the booking flow (components/booking/steps.tsx), so this is the contract for the ₹69 call and
// everything after it. Draws on legal.txt (consent form, refund and confidentiality policies).
import { company as c, mail } from "./company";
import type { LegalDoc } from "./types";

export const terms: LegalDoc = {
  href: "/terms",
  metaTitle: "Terms and conditions",
  description: "The terms for using maxmen, booking a consultation and joining a programme.",
  title: { before: "Terms and", em: "conditions." },
  intro:
    "These terms explain what maxmen does, what you can expect from us and what we ask of you. Please read them before you book. If anything is unclear, ask us before you pay.",
  summary: [
    "You must be 18 or older and in India to use maxmen.",
    "The ₹69 discovery call is with a health consultant, not a doctor. It is not a diagnosis or a prescription.",
    "Programmes are led by therapists. Doctor consultations happen only when they're part of your package or you choose one, and the doctor decides on any medical treatment independently.",
    "No result is guaranteed. Results vary from person to person.",
    "maxmen is not for emergencies. If you need urgent help, call 112 or go to the nearest hospital.",
    "You can reschedule your call for free up to 2 hours before it. Refunds follow our [Cancellation and refund policy](/refunds).",
  ],
  sections: [
    {
      id: "about",
      title: "About these terms",
      blocks: [
        `maxmen is a brand of **${c.legalName}**, a company registered in India (CIN ${c.cin}, Udyam registration ${c.udyam}), with its registered office at ${c.address.oneLine}. In these terms, "maxmen", "we", "us" and "our" mean ${c.legalName}. "You" means the person using our website or services.`,
        "These terms apply when you use our website, book a consultation, pay for a programme or talk to anyone on our team. By ticking \"I agree to the Terms and Conditions\" when you book, or by using our services, you accept these terms.",
        "These terms work together with our [Privacy policy](/privacy), [Cancellation and refund policy](/refunds), [Medical disclaimer](/medical-disclaimer) and, if you join a programme, the [Programme participation and therapy consent](/consent). Together they form the agreement between you and us. If they conflict, the document written for the specific situation applies.",
      ],
    },
    {
      id: "eligibility",
      title: "Who can use maxmen",
      blocks: [
        "To use maxmen you must:",
        {
          list: [
            "be **18 years or older** and able to enter a binding contract under Indian law;",
            "be in India when you use our services;",
            "use a mobile number that belongs to you, and keep the codes we send you private;",
            "give us true, complete and current information about yourself.",
          ],
        },
        "Our services are for you personally. Please don't book on someone else's behalf or share access with anyone else.",
      ],
    },
    {
      id: "services",
      title: "What maxmen does, and what it doesn't",
      blocks: [
        "maxmen arranges private, online care for men's health and wellness, including sexual wellness and weight management. Depending on what you choose, this may include:",
        {
          list: [
            "a discovery call with a health consultant;",
            "structured programmes led by qualified therapists, with guided exercises, education, lifestyle advice and regular progress reviews;",
            "nutrition or dietitian consultations;",
            "consultations with independent Registered Medical Practitioners (doctors), where they're part of your package or you choose one.",
          ],
        },
        "**What maxmen is not.** We are not an emergency service, a hospital or a pharmacy. Our therapists, health consultants and nutritionists do not diagnose medical conditions, prescribe medicines or provide medical treatment, unless they separately hold the qualification and legal authorisation to do so. Therapy and lifestyle support are not a substitute for medical diagnosis or treatment where you need it. Please read our [Medical disclaimer](/medical-disclaimer).",
        "We deliver our services online, by phone call or video call (Google Meet), with updates on WhatsApp. We do not currently ship any physical products. See [Shipping and delivery](/shipping).",
      ],
    },
    {
      id: "discovery-call",
      title: "The discovery call",
      blocks: [
        "Your first step with maxmen is a private, 30-minute discovery call, by phone or video, for the price shown when you book (currently ₹69 as an introductory offer).",
        {
          list: [
            "The call is with a **health consultant, not a doctor**. They listen, understand what's going on and explain the options that could suit you.",
            "The call is not a medical consultation. It does not give you a diagnosis, a prescription or medical advice.",
            "You can take the call now, if a consultant is free, or pick a time. We call you on the number you booked with, or send a Google Meet link for video.",
            "If we can't reach you at the booked time, we'll try again and send you a message so you can rebook.",
            "There is no obligation to buy anything after the call. If a programme makes sense, we'll explain what it includes and what it costs, and the decision is yours.",
          ],
        },
        "Rescheduling, cancellation and refunds for the call are covered in our [Cancellation and refund policy](/refunds).",
      ],
    },
    {
      id: "programmes",
      title: "Programmes and sessions",
      blocks: [
        "Programmes are packs of sessions over a set period. Before you pay, we tell you in writing the programme name, price, duration, number and type of sessions, whether a doctor or dietitian consultation is included, and any charges that are separate. These package terms form part of your agreement with us.",
        {
          list: [
            "Before your programme starts, we document your starting point and agree the goals we'll measure progress against.",
            "Before your first session you'll be asked to read and accept the [Programme participation and therapy consent](/consent).",
            "Our team schedules your sessions with you and sends confirmations and reminders on WhatsApp. Follow-up sessions are usually every 10 days, or as your programme sets out.",
            "If you can't make a session, tell us as early as you can and we'll find another time. Reasonable rescheduling is always considered.",
            "If you miss a session without telling us, we'll try to rebook it. A missed session that can't reasonably be rebooked within your programme period may count as used.",
            "Your programme runs for the period in your package terms. Sessions not used by the end of it may lapse unless we agree an extension with you, for example after a medical pause.",
          ],
        },
        "We may change the therapist or other professional assigned to you, for example for availability or on your request. We'll tell you before we do.",
      ],
    },
    {
      id: "medical",
      title: "Doctors and medical care",
      blocks: [
        "Some concerns need a medical evaluation. Where that's the case, we may recommend a consultation with a Registered Medical Practitioner.",
        {
          list: [
            "Doctors who consult through maxmen are independent registered practitioners. They follow the Telemedicine Practice Guidelines, 2020, and their own professional obligations.",
            "The doctor decides independently whether you need a diagnosis, tests, medicine, treatment or an in-person examination. Any prescription is the doctor's professional responsibility.",
            "Medicine is never a default. It is prescribed only if the doctor thinks it is clinically right for you, and only with your agreement.",
            "Your therapist cannot change, override or replace your doctor's advice or prescription.",
            "Prescriptions are shared with you digitally. You may buy prescribed medicines from any licensed pharmacy you choose. maxmen does not sell or deliver medicines at present.",
            "If a doctor consultation is not included in your package, we tell you its fee before you book it.",
          ],
        },
        "If you decline a medically recommended consultation, some programme activities may not be safe or suitable for you. In that case we may pause or adjust those activities for your safety, and we'll explain why.",
      ],
    },
    {
      id: "outcomes",
      title: "Results",
      blocks: [
        "Everyone is different. Results depend on many personal, behavioural and medical factors, and on taking part consistently. **We do not guarantee any particular result**, recovery or level of improvement, and nothing on our website or said by our team is a promise of one.",
        "Some programmes carry a conditional Zero-Improvement Refund, explained in full in our [Cancellation and refund policy](/refunds). It is not an unconditional money-back guarantee.",
      ],
    },
    {
      id: "payments",
      title: "Prices and payment",
      blocks: [
        {
          list: [
            "All prices are in Indian rupees (₹) and include applicable taxes unless we say otherwise.",
            "Payments are processed securely by Razorpay. We never see or store your full card, UPI or bank details.",
            "Introductory prices are shown against the regular price we charge. We may change prices at any time, but a change never affects a service you have already paid for.",
            "Your bank or UPI statement shows a neutral business name. It never names a condition.",
            "A booking or programme is confirmed only when your payment is confirmed. If a payment fails but money leaves your account, it is usually returned by your bank or payment provider automatically; if not, write to us and we'll help.",
          ],
        },
      ],
    },
    {
      id: "refunds",
      title: "Cancellations and refunds",
      blocks: [
        "How to reschedule or cancel, when you get a refund and how long it takes are set out in our [Cancellation and refund policy](/refunds). Nothing in these terms or that policy limits your rights under the Consumer Protection Act, 2019.",
      ],
    },
    {
      id: "your-part",
      title: "What we ask of you",
      blocks: [
        "Care works best as a partnership. We ask you to:",
        {
          list: [
            "give honest, accurate information, including your health history, medicines and anything that changes;",
            "attend your sessions, or tell us in good time if you can't;",
            "follow the plan you agree with your care team, and tell us about any side effects, difficulties or new medical advice;",
            "treat everyone on our team with courtesy and respect;",
            "use our services only for your own care, and only for lawful purposes.",
          ],
        },
        "You must not:",
        {
          list: [
            "harass, abuse, threaten or make sexual or inappropriate advances or comments to anyone on our team;",
            "record, photograph or share any call or session, or anyone on our team, without their consent;",
            "contact our professionals outside our official channels, or ask them for private meetings or personal favours;",
            "share false or misleading information, or impersonate anyone;",
            "misuse our website, for example by trying to break, overload, copy or reverse engineer it, or by accessing data that isn't yours.",
          ],
        },
      ],
    },
    {
      id: "conduct",
      title: "Professional conduct",
      blocks: [
        "Everyone who works with you through maxmen is bound by a written code of professional conduct, ethics and confidentiality. Your relationship with them is strictly professional and limited to your care.",
        `If anything anyone on our team says or does feels inappropriate, please tell us at ${mail(c.email.grievance)}. Every report is looked into confidentially, and you will never be penalised for raising a genuine concern in good faith.`,
      ],
    },
    {
      id: "communication",
      title: "How we contact you",
      blocks: [
        "We use WhatsApp to send your sign-in codes, booking confirmations, reminders, prescriptions and care updates, and we may call you on the number you give us. You agree to this when you book.",
        "Our messages are deliberately neutral: they never name a condition on your lock screen. You can stop non-essential messages at any time by replying STOP, though we may still need to contact you about services you've paid for.",
        "We send marketing messages only if you've separately agreed to receive them.",
      ],
    },
    {
      id: "privacy",
      title: "Privacy and confidentiality",
      blocks: [
        "We treat everything you share with us as confidential. How we collect, use, protect and share your information, and your rights over it, are explained in our [Privacy policy](/privacy).",
        "We never use your information, story or image in advertising, testimonials or on social media without your separate, specific written consent.",
      ],
    },
    {
      id: "third-parties",
      title: "Other services we use",
      blocks: [
        "Parts of our service run on third-party platforms, such as Razorpay for payments, WhatsApp for messages and Google Meet for video calls. Their own terms and privacy policies also apply when you use them. We are not responsible for outages or failures of those platforms, but we'll always help you rebook or get a refund if one stops us delivering a service you paid for.",
        "Our website may link to other websites. We don't control them and are not responsible for their content.",
      ],
    },
    {
      id: "ip",
      title: "Our content",
      blocks: [
        "The maxmen name, logo, website, programme materials, exercises and other content belong to us or our licensors. You may use them for your own personal care. You may not copy, sell, publish or share them for any other purpose without our written permission.",
      ],
    },
    {
      id: "liability",
      title: "Our responsibility to you",
      blocks: [
        "We provide our services with reasonable care and skill. Information on our website is general and educational; it is not medical advice for your situation.",
        "To the extent the law allows, we are not responsible for:",
        {
          list: [
            "loss caused by information you gave us that was untrue or incomplete;",
            "the independent clinical decisions of a treating doctor, or any medicine you buy from a pharmacy;",
            "delays or failures caused by events outside our reasonable control, such as network outages, failures of third-party platforms, natural events or government action;",
            "indirect or consequential loss that was not reasonably foreseeable.",
          ],
        },
        "Where we are responsible for a loss, our total liability for any claim is limited to the amount you paid for the service the claim relates to. **None of this limits liability that the law does not allow us to limit**, including for death or personal injury caused by our negligence, for fraud, or for our wilful misconduct, and none of it affects your statutory rights as a consumer.",
      ],
    },
    {
      id: "indemnity",
      title: "If you break these terms",
      blocks: [
        "You are responsible for loss you cause us by knowingly breaking these terms, by giving us false information on purpose, or by misusing our services.",
      ],
    },
    {
      id: "suspension",
      title: "Pausing or ending services",
      blocks: [
        "You can stop using maxmen at any time. If you leave a programme early, our [Cancellation and refund policy](/refunds) explains what you get back.",
        "We may pause or end your services, after telling you why, if you seriously or repeatedly break these terms, for example by harassing our team, or if continuing would put you or someone else at risk. Where we end services for safety reasons that are not your fault, or for our own reasons, you get a refund for services not delivered. Where we end them because you broke these terms, any refund follows our refund policy and the law.",
        "We may also pause programme activities on medical advice. A medically advised pause is never treated as you breaking these terms.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      blocks: [
        "We may update these terms as our services or the law change. The version and effective date at the top of this page tell you which version applies. If we make an important change, we'll tell you before it takes effect. A programme you have already paid for continues under the terms you agreed to, unless you agree otherwise or the law requires the change.",
      ],
    },
    {
      id: "law",
      title: "Governing law and disputes",
      blocks: [
        `These terms are governed by the laws of India. If you have a problem, please raise it with us first through our [grievance process](/grievance); most things can be put right quickly. Subject to that, the courts at ${c.courts} have jurisdiction, without affecting your right to approach a Consumer Disputes Redressal Commission or any other forum available to you under the Consumer Protection Act, 2019.`,
      ],
    },
    {
      id: "contact",
      title: "Contact and grievances",
      blocks: [
        `For questions about these terms or your care, write to ${mail(c.email.care)}. For complaints, write to our Grievance Officer at ${mail(c.email.grievance)}. Full details, including how quickly we respond, are on our [Grievance redressal](/grievance) page.`,
        `${c.legalName} · CIN ${c.cin} · Udyam ${c.udyam} · ${c.address.oneLine}`,
      ],
    },
  ],
};
