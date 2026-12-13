// Programme participation and therapy consent: legal.txt's "Patient voluntary participation &
// therapy consent form" with clause 9 (professional boundaries) removed and the rest renumbered, as
// the owner decided. Those boundaries stay in the internal Therapist Professional Conduct, Ethics &
// Confidentiality Agreement (not published). Accepted electronically before a programme starts.
import { company as c, mail } from "./company";
import type { LegalDoc } from "./types";

export const consent: LegalDoc = {
  href: "/consent",
  metaTitle: "Programme participation and therapy consent",
  description: "The consent you give before starting a maxmen programme: what it involves, its limits and your choices.",
  title: { before: "Programme participation and therapy", em: "consent." },
  intro:
    "Before your programme starts, we ask you to read and accept this consent. It's published here so you can read it at your own pace, before you decide anything.",
  summary: [
    "Taking part is entirely your choice, and you can ask questions before you agree.",
    "Programmes are therapist-led. Therapists don't diagnose or prescribe; doctors do that independently.",
    "No physical or intimate activity is ever required, and you can decline any activity.",
    "Results vary and are not guaranteed.",
    "Your information stays confidential and is never used for promotion without separate consent.",
  ],
  sections: [
    {
      id: "voluntary",
      title: "1. Voluntary participation",
      blocks: [
        "I confirm that my decision to enrol in the maxmen programme is entirely voluntary and has been made without force, pressure, coercion or misleading representations.",
        "I have independently considered the programme information, services, charges and applicable terms before making my decision.",
        "I understand that I may ask questions and seek clarification before giving consent.",
      ],
    },
    {
      id: "scope",
      title: "2. Nature and scope of services",
      blocks: [
        "I understand that maxmen primarily provides structured, therapist-led men's sexual wellness and health programmes, which may include:",
        {
          list: [
            "behavioural and psychological support within the professional qualifications and competence of the assigned therapist;",
            "guided exercises and educational activities;",
            "lifestyle and wellness recommendations;",
            "regular therapy and progress-monitoring sessions;",
            "follow-up support and programme reviews;",
            "doctor or dietitian consultations, where specifically included in the selected package.",
          ],
        },
        "I understand that therapists are not authorised to independently diagnose medical conditions, prescribe medication or provide medical treatment unless they separately hold the relevant professional qualifications and legal authorisation.",
        "maxmen does not present therapy services as a substitute for medical diagnosis or treatment.",
      ],
    },
    {
      id: "doctor",
      title: "3. Doctor consultation and medical referral",
      blocks: [
        "I understand that certain sexual wellness concerns, including erectile dysfunction (ED), premature ejaculation (PE) and other sexual health concerns, may need medical evaluation. I acknowledge that:",
        {
          list: [
            "maxmen may recommend a consultation with an appropriately qualified Registered Medical Practitioner (RMP);",
            "a doctor consultation may be arranged through an independent medical practitioner or healthcare provider, subject to availability and my package terms;",
            "the treating doctor will independently evaluate my condition and decide whether diagnosis, tests, medication, treatment or further referral is needed;",
            "any prescription, diagnosis or medical treatment remains the independent professional responsibility of the treating doctor;",
            "my therapist cannot override, alter or replace the medical advice or prescription of my treating doctor;",
            "doctor consultation charges, if any, will be told to me before booking, unless they're included in my package;",
            "I may be advised to have an in-person medical evaluation where medically appropriate.",
          ],
          ordered: true,
        },
        "I understand that declining a medically recommended consultation may affect the suitability or safety of certain therapy activities, and that maxmen may pause or adjust those activities where reasonably necessary for my safety.",
      ],
    },
    {
      id: "understanding",
      title: "4. Understanding of the programme",
      blocks: [
        "I confirm that I have been told about:",
        {
          list: [
            "the nature and objectives of the programme;",
            "the expected duration and frequency of sessions;",
            "the activities and exercises involved;",
            "the potential benefits and limitations;",
            "the importance of consistency and taking part;",
            "the possibility that individual results may vary.",
          ],
        },
        "I confirm that I have had the opportunity to ask questions and receive answers before enrolling.",
      ],
    },
    {
      id: "activities",
      title: "5. Treatment activities",
      blocks: [
        "I understand that my programme may involve:",
        {
          list: [
            "guided behavioural exercises;",
            "lifestyle changes;",
            "educational sessions;",
            "therapist-led discussions;",
            "regular progress assessments;",
            "other activities appropriate to my programme and within the therapist's professional scope.",
          ],
        },
        "**No physical or intimate activity will be required as a condition of taking part in therapy.**",
        "I understand that I may raise concerns about, or decline, any activity that makes me uncomfortable. Any such concern will be reviewed professionally, and the programme may be adjusted where appropriate.",
      ],
    },
    {
      id: "responsibilities",
      title: "6. My responsibilities",
      blocks: [
        "I agree to:",
        {
          list: [
            "take part consistently in scheduled sessions;",
            "complete the exercises and activities agreed with my therapist;",
            "attend scheduled follow-ups, or ask for reasonable rescheduling;",
            "give truthful and accurate information;",
            "tell my therapist about relevant medical advice, changes in medication, side effects or difficulties that may affect my participation;",
            "cooperate with reasonable progress-monitoring requirements;",
            "follow the professional instructions that apply to my programme.",
          ],
          ordered: true,
        },
        "I understand that my cooperation matters for a meaningful evaluation of the programme.",
      ],
    },
    {
      id: "records",
      title: "7. Progress records and assessments",
      blocks: [
        "I agree to give accurate information and keep relevant progress records as reasonably requested.",
        "I understand that initial, intermediate and final assessments may be used to evaluate progress against the goals documented at the start of my programme.",
        "I acknowledge that progress records are kept for programme management, professional review and, where applicable, refund assessment.",
      ],
    },
    {
      id: "outcomes",
      title: "8. Outcomes and limitations",
      blocks: [
        "I understand that:",
        {
          list: [
            "individual outcomes may vary;",
            "results depend on several personal, behavioural and medical factors;",
            "no specific improvement, recovery or treatment outcome is guaranteed;",
            "therapy may not be suitable as the only intervention for everyone;",
            "further medical evaluation may be needed depending on my circumstances.",
          ],
          ordered: true,
        },
        "I acknowledge that taking part in the programme is not a guarantee of medical recovery or of any particular sexual performance outcome.",
      ],
    },
    {
      id: "emergencies",
      title: "9. Medical referral and emergencies",
      blocks: [
        "I understand that maxmen is not an emergency medical service or an emergency response facility.",
        "If I experience concerning symptoms, side effects or a medical emergency, I should seek appropriate medical help immediately (call 112, or go to the nearest hospital).",
        "maxmen may recommend pausing or adjusting therapy and referring me to an appropriately qualified healthcare professional.",
      ],
    },
    {
      id: "refund",
      title: "10. Refund policy acknowledgement",
      blocks: [
        "I confirm that I have received, read and understood the maxmen [Zero-Improvement Refund Policy](/refunds#zero-improvement) before making payment.",
        "I understand that the refund commitment is conditional and subject to the eligibility criteria, assessment process and other terms in that policy, and that it is not an unconditional money-back guarantee.",
        "Nothing in that policy or this consent restricts any statutory consumer rights or remedies available to me.",
      ],
    },
    {
      id: "discontinuation",
      title: "11. Leaving the programme",
      blocks: [
        "I understand that voluntarily stopping, withdrawing from or abandoning the programme before completing the prescribed plan may affect my eligibility under the conditional Zero-Improvement Refund Policy.",
        "Refund requests arising from non-delivery, deficient services, cancellation by maxmen, medical circumstances or other legitimate grounds will be considered under the [Cancellation and refund policy](/refunds) and the law, including a refund for sessions I haven't used.",
      ],
    },
    {
      id: "follow-up",
      title: "12. Follow-up commitment",
      blocks: [
        "I understand that regular follow-up sessions, usually every 10 days or as my programme sets out, are an important part of my therapy.",
        "I agree to attend these sessions, take part in progress reviews and tell my therapist if I can't attend a scheduled appointment. Reasonable rescheduling may be considered in genuine circumstances.",
      ],
    },
    {
      id: "confidentiality",
      title: "13. Confidentiality and personal information",
      blocks: [
        "I understand that maxmen will handle my personal information and therapy records with appropriate confidentiality and security. My information may be accessed by authorised personnel only for legitimate purposes, including:",
        {
          list: [
            "delivering and managing my programme;",
            "monitoring my progress;",
            "keeping necessary records;",
            "billing and customer support;",
            "quality assurance and professional supervision;",
            "meeting legal and regulatory obligations.",
          ],
        },
        "Where a doctor consultation or medical referral is needed, relevant information may be shared with the doctor or healthcare provider concerned with my consent, or where the law otherwise permits or requires.",
        "My personal information will not be used for advertising, promotional content, testimonials or public display without separate, specific and informed consent. Sessions will not be audio-recorded, video-recorded or photographed for promotional purposes without separate consent.",
        "Access to records and requests about my personal information are handled under applicable data protection law and the maxmen [Privacy policy](/privacy).",
      ],
    },
    {
      id: "electronic",
      title: "14. Electronic consent",
      blocks: [
        "I understand that this consent may be given by digital signature, electronic acceptance, one-time-code verification or another legally recognised electronic method.",
        "I confirm that I have had enough opportunity to read and understand this document before giving consent.",
        "I acknowledge that maxmen may keep the electronic record of my acceptance as evidence of my consent, subject to applicable law.",
      ],
    },
    {
      id: "declaration",
      title: "Declaration",
      blocks: [
        "When you accept this consent, you confirm that:",
        {
          list: [
            "you have read and understood this document;",
            "you have received an explanation of the programme and its limitations;",
            "you understand the difference between therapy services and medical consultations;",
            "you have reviewed the Zero-Improvement Refund Policy;",
            "you have had the opportunity to ask questions;",
            "you voluntarily agree to take part in the maxmen programme.",
          ],
        },
        "Your acceptance is recorded with your name, mobile number, email address (if given), programme name and duration, whether a doctor consultation is included in your package, and the date and method of your electronic consent. It is countersigned for maxmen by an authorised representative.",
        `Questions before you accept? Write to ${mail(c.email.care)}. Concerns about anyone on our team? Write to ${mail(c.email.grievance)}.`,
      ],
    },
  ],
};
