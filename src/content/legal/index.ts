// Every legal page. Their order and labels live in links.ts (light enough for client components).
import { terms } from "./terms";
import { privacy } from "./privacy";
import { refunds } from "./refunds";
import { consent } from "./consent";
import { medicalDisclaimer, grievance, contact, shipping } from "./support";

export { terms, privacy, refunds, consent, medicalDisclaimer, grievance, contact, shipping };
export { company, legalVersion } from "./company";
export { legalLinks, sectionHref } from "./links";
export type { LegalDoc } from "./types";
