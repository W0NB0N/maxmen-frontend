// Shared shape for the dark "insight" scenes on the program pages: a list of areas, each with one
// figure and a small chart. Every figure carries its source.
export type Visual =
  | { kind: "timeline"; from: string; to: string; gap: string }
  | { kind: "dots"; solid: number; soft: number }
  | { kind: "bars"; rows: { label: string; value: number; text: string }[] }
  | { kind: "people"; lit: number; of: number; spread?: boolean }
  | { kind: "grids"; points: { label: string; value: number }[] }
  | { kind: "rings"; items: { label: string; value: number }[] }
  | { kind: "decline"; from: number; to: number; years: [number, number] }
  | { kind: "trend"; points: { label: string; value: number }[] }
  | { kind: "ring"; value: number; label: string };

// In a claim, *these words* are the crux: set brighter, so the figure and what it means read as one.
export type Beat = { name: string; line: string; value: string; unit?: string; claim: string; visual: Visual; source: string };

export type Insight = {
  title: { before: string; em: string };
  intro: string;
  hint: string;
  beats: Beat[];
  footnote: string;
};
