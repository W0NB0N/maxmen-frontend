// The one source for the company's legal details. Every legal page, the footer and the JSON-LD read
// from here, so a change is made once. Anything in [brackets] must be filled before launch.
// Source: Udyam Registration Certificate (29 Nov 2026) and the owner's answers (13 Dec 2026).

export const company = {
  brand: "maxmen",
  legalName: "MaxMen Healthcare Private Limited",
  cin: "[CIN]", // [placeholder] Corporate Identification Number from the certificate of incorporation
  udyam: "UDYAM-DL-11-0180833",
  address: {
    lines: ["White Flats, Janakpuri Block A2", "Near Janak Cinema, Janakpuri", "West Delhi, Delhi 110058, India"],
    oneLine: "White Flats, Janakpuri Block A2, Near Janak Cinema, Janakpuri, West Delhi, Delhi 110058, India",
  },
  email: {
    care: "care@maxmen.in",
    grievance: "grievance@maxmen.in",
  },
  grievanceOfficer: {
    name: "[Grievance Officer name]", // [placeholder]
    designation: "Grievance Officer",
  },
  hours: "[Monday to Saturday, 10 am to 7 pm IST]", // [placeholder] support hours
  courts: "New Delhi",
  website: "www.maxmen.in",
} as const;

/** Version and date shared by every policy published together. Bump both when any text changes. */
export const legalVersion = { version: "1.1", effective: "14 December 2026" } as const;

/** Markdown-style link to an email address, for use inside legal copy. */
export const mail = (address: string) => `[${address}](mailto:${address})`;
