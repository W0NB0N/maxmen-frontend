// Shape of a legal document. Strings support two inline marks: **bold** and [text](href).
import type { LegalHref } from "./links";

export type LegalBlock =
  | string // a paragraph
  | { list: string[]; ordered?: boolean }
  | { table: { caption: string; head: string[]; rows: string[][] } }
  | { note: string } // a highlighted callout
  | { sub: string } // a small subheading inside a section
  | { facts: [label: string, value: string][] }; // label and value pairs (contact details)

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalDoc = {
  /** Route, listed in links.ts with its label. Never a condition name (see CLAUDE.md). */
  href: LegalHref;
  /** <title> and meta description: neutral, no condition names. */
  metaTitle: string;
  description: string;
  /** The H1: one accent word in `em`. */
  title: { before: string; em: string; after?: string };
  intro: string;
  /** "In short": the plain-language summary shown above the full text. */
  summary?: string[];
  sections: LegalSection[];
};
