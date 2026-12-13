// The shorter legal pages: medical disclaimer, grievance redressal (Consumer Protection (E-Commerce)
// Rules, 2020 and the DPDP Act), contact (Razorpay KYC) and shipping and delivery (services only
// for now: the owner plans shipping later, 13 Dec 2026).
import { company as c, mail } from "./company";
import type { LegalDoc } from "./types";

export const medicalDisclaimer: LegalDoc = {
  href: "/medical-disclaimer",
  metaTitle: "Medical disclaimer",
  description: "What maxmen can and can't do, and what to do in an emergency.",
  title: { before: "Medical", em: "disclaimer." },
  intro: "Good care starts with being clear about its limits. Please read this before you rely on anything on our website or in our programmes.",
  sections: [
    {
      id: "emergency",
      title: "Not for emergencies",
      blocks: [
        { note: "maxmen is not an emergency service. If you have chest pain, trouble breathing, a painful erection lasting more than 4 hours, a severe reaction to a medicine, or any other emergency, call **112** or go to the nearest hospital now." },
        "If you're struggling emotionally or thinking about harming yourself, call Tele-MANAS, the Government of India's free mental health helpline, on **14416** (or 1-800-891-4416), any time of day.",
      ],
    },
    {
      id: "information",
      title: "Information on this website",
      blocks: [
        "Everything on our website, including articles, FAQs, figures and tools, is general information to help you understand your options. It is not medical advice for your situation and is no substitute for an examination by a qualified doctor. Don't ignore medical advice, or delay seeking it, because of something you read here.",
      ],
    },
    {
      id: "who",
      title: "Who you speak to",
      blocks: [
        {
          list: [
            "The discovery call is with a **health consultant, not a doctor**. It is not a medical consultation, diagnosis or prescription.",
            "Our **therapists and nutritionists** provide behavioural, lifestyle and nutrition support within their qualifications. They do not diagnose or prescribe.",
            "**Doctors** who consult through maxmen are independent Registered Medical Practitioners who follow the Telemedicine Practice Guidelines, 2020. They make their own clinical decisions, and may advise an in-person examination or tests where an online consultation isn't enough.",
          ],
        },
      ],
    },
    {
      id: "results",
      title: "Results vary",
      blocks: [
        "Every body and every life is different. Results depend on many factors, including your health, your circumstances and how consistently you follow your plan. **No result is guaranteed.** Any figure we quote is about the people studied in its source, not a prediction for you.",
      ],
    },
    {
      id: "medicines",
      title: "Medicines",
      blocks: [
        "Medicine is never a default at maxmen. A doctor prescribes it only when it's clinically right for you, and only with your agreement. Always tell your doctor about other medicines you take and any health conditions you have, follow the prescription exactly, and report side effects straight away. Never take a medicine prescribed for someone else.",
      ],
    },
    {
      id: "your-part",
      title: "Your part",
      blocks: [
        "Online care depends on the information you give us. Please be honest and complete about your symptoms, history and medicines, and tell us if anything changes. If your symptoms get worse, or you're unsure whether something is serious, see a doctor in person.",
      ],
    },
  ],
};

export const grievance: LegalDoc = {
  href: "/grievance",
  metaTitle: "Grievance redressal",
  description: "How to raise a complaint with maxmen, who handles it and how quickly.",
  title: { before: "Raise a", em: "concern." },
  intro: "If something hasn't gone the way it should, we want to know. Every complaint is handled privately, taken seriously and answered in writing.",
  sections: [
    {
      id: "officer",
      title: "Grievance Officer",
      blocks: [
        {
          facts: [
            ["Name", c.grievanceOfficer.name],
            ["Designation", `${c.grievanceOfficer.designation}, ${c.legalName}`],
            ["Email", mail(c.email.grievance)],
            ["Address", c.address.oneLine],
          ],
        },
        "The Grievance Officer handles complaints about our services, payments and refunds, conduct of anyone on our team, and how we handle your personal data.",
      ],
    },
    {
      id: "how",
      title: "How to raise a complaint",
      blocks: [
        `Write to ${mail(c.email.grievance)}, or reply "help" to any of our WhatsApp messages. Please include:`,
        {
          list: [
            "your name and the mobile number you booked with;",
            "what happened, and when;",
            "any reference numbers, such as a payment reference;",
            "what you'd like us to do to put it right.",
          ],
        },
        "You don't need to share medical details to raise a complaint.",
      ],
    },
    {
      id: "timeline",
      title: "What happens next",
      blocks: [
        {
          list: [
            "We **acknowledge** your complaint within **48 hours**, with a reference number.",
            "We aim to **resolve** it within **one month** of receiving it, and tell you the outcome and our reasons in writing.",
            "Concerns about someone's safety, or the conduct of anyone on our team, are treated as a priority.",
            "If you're not satisfied with our answer, you can ask for a review by a senior person who wasn't involved in the first decision.",
          ],
        },
        "You will never be penalised, or treated differently, for raising a genuine concern in good faith.",
      ],
    },
    {
      id: "escalate",
      title: "If you're still not satisfied",
      blocks: [
        "You can also approach:",
        {
          list: [
            "the **National Consumer Helpline**: call 1915 or visit [consumerhelpline.gov.in](https://consumerhelpline.gov.in);",
            "a **Consumer Disputes Redressal Commission**, including online through [e-daakhil.nic.in](https://e-daakhil.nic.in), under the Consumer Protection Act, 2019;",
            "for complaints about your personal data, the **Data Protection Board of India**, under the Digital Personal Data Protection Act, 2023, once you've raised it with us first.",
          ],
        },
      ],
    },
  ],
};

export const contact: LegalDoc = {
  href: "/contact",
  metaTitle: "Contact us",
  description: "How to reach the maxmen team.",
  title: { before: "Talk to", em: "us." },
  intro: "Questions about booking, your programme, a payment or your data? Write to us and a real person will reply, privately.",
  sections: [
    {
      id: "reach",
      title: "How to reach us",
      blocks: [
        {
          facts: [
            ["Care and support", mail(c.email.care)],
            ["Complaints", `${mail(c.email.grievance)} ([how we handle them](/grievance))`],
            ["WhatsApp", "Reply to any message from maxmen"],
            ["Hours", c.hours],
          ],
        },
        "If you've already booked, replying on WhatsApp is usually quickest.",
        { note: "Not for emergencies. If you need urgent medical help, call **112** or go to the nearest hospital." },
      ],
    },
    {
      id: "company",
      title: "Company details",
      blocks: [
        {
          facts: [
            ["Legal name", c.legalName],
            ["Brand", c.brand],
            ["CIN", c.cin],
            ["Udyam registration", c.udyam],
            ["Registered office", c.address.oneLine],
            ["Website", c.website],
          ],
        },
      ],
    },
  ],
};

export const shipping: LegalDoc = {
  href: "/shipping",
  metaTitle: "Shipping and delivery",
  description: "How maxmen services are delivered.",
  title: { before: "Shipping and", em: "delivery." },
  intro: "Everything maxmen offers today happens online, so there's nothing to wait for at the door.",
  sections: [
    {
      id: "services",
      title: "How our services are delivered",
      blocks: [
        {
          list: [
            "**Discovery calls and sessions** take place by phone or Google Meet video call, at the time you book or agree with us. Confirmation and a reminder reach you on WhatsApp.",
            "**Instant calls**, when a consultant is free, usually begin within minutes of payment.",
            "**Prescriptions and therapy plans** are shared digitally, on WhatsApp, as a PDF you can download.",
            "If we can't deliver a service you paid for, our [Cancellation and refund policy](/refunds) applies.",
          ],
        },
      ],
    },
    {
      id: "physical",
      title: "Physical products",
      blocks: [
        "maxmen does not currently sell or ship any physical products, including medicines. If a doctor prescribes a medicine, you can buy it from any licensed pharmacy you choose.",
        "If we begin delivering products, we'll update this page with delivery areas, timelines and charges before taking any order.",
      ],
    },
  ],
};
