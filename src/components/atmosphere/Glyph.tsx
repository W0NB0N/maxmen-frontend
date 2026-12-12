import { useId } from "react";
import styles from "./Glyph.module.css";

// The maxmen icon: a solid, filled pictogram on a 24 grid inside a plain tinted circle. Each icon is
// drawn as one mask: solid shapes (s) and bold strokes (b) are the ink, cut strokes (c) knock details
// out of it, so the circle's colour shows through the details on any ground. When its section clears
// into view ([data-in]) the icon settles in (scale + fade). Never outcomes, numbers, condition names
// or anatomy.
export type Parts = { s?: React.ReactNode; b?: React.ReactNode; c?: React.ReactNode };

export const GLYPHS = {
  find: {
    s: <circle cx="10.5" cy="10.5" r="7" />,
    b: <path d="m16 16 4.6 4.6" strokeWidth="3" />,
    c: <path d="M7.4 9.6a3.4 3.4 0 0 1 2.9-2.6" />,
  },
  knot: {
    b: <path d="M2.5 15.5c3.2 0 4.6-1.9 6.1-4.4 1.5-2.6 3.1-5.4 6-5.4 2.3 0 3.5 1.9 2.8 3.9-.7 2-3.5 3-5.7 1.8-2.1-1-2.5-3.8-.8-5.1 1.8-1.3 4.3.3 4.9 3.1.6 3.1 1.8 6.1 5.5 6.1" strokeWidth="2.6" />,
  },
  forward: {
    b: <><path d="M2.5 17c3.5 0 3.9-4.2 7.1-4.2s3.5 2.8 6.7 2.8c2.4 0 3.5-3.5 4.6-8.8" strokeWidth="2.6" /><path d="m17.4 8.9 3.5-2.3 1.3 3.9" strokeWidth="2.6" /></>,
  },
  phone: {
    s: <rect x="6" y="2" width="12" height="20" rx="3.2" />,
    c: <><path d="M10.5 5.2h3" /><path d="M9.2 13h.01M12 13h.01M14.8 13h.01" strokeWidth="2.2" /></>,
  },
  form: {
    s: <><rect x="4.5" y="3.5" width="15" height="18" rx="3" /><rect x="8.5" y="2" width="7" height="3.6" rx="1.4" /></>,
    c: <><path d="M8 6.6h8" strokeWidth="1.2" /><path d="M8.5 10.5h7M8.5 14h7M8.5 17.5h4" /></>,
  },
  pay: {
    s: <rect x="2.5" y="5.5" width="19" height="13" rx="3" />,
    c: <><path d="M2.5 10h19" strokeWidth="2.2" /><path d="M6.5 14.8h3.6" /></>,
  },
  clock: {
    s: <circle cx="12" cy="12" r="9.5" />,
    c: <path d="M12 7v5.2l3.3 2" strokeWidth="1.9" />,
  },
  chat: {
    s: <path d="M20.5 11.5c0 4.4-3.8 8-8.5 8-1.2 0-2.4-.2-3.4-.6L3.5 20l1.4-4A7.6 7.6 0 0 1 3.5 11.5C3.5 7.1 7.3 3.5 12 3.5s8.5 3.6 8.5 8Z" />,
    c: <path d="m8.6 11.6 2.3 2.3 4.4-4.4" strokeWidth="1.9" />,
  },
  // A doctor: white-coat lapels and a stethoscope cut out of the shoulders.
  doctor: {
    s: <><circle cx="12" cy="6.6" r="4" /><path d="M3.8 21.4c.6-4.7 3.8-7.5 8.2-7.5s7.6 2.8 8.2 7.5Z" /></>,
    c: <><path d="M10 14.2 12 17l2-2.8" /><path d="M8.3 14.9v2.6a1.8 1.8 0 0 0 3.6 0" /><path d="M15.6 18.3h.01" strokeWidth="2.6" /></>,
  },
  video: {
    s: <><rect x="2.5" y="6" width="13.5" height="12" rx="3" /><path d="M17.2 10.1 21.5 7.6v8.8l-4.3-2.5Z" /></>,
    c: <path d="M6 9.4h.01" strokeWidth="2.2" />,
  },
  plan: {
    s: <rect x="4.5" y="3" width="15" height="18" rx="3" />,
    c: <path d="M8.5 8h7M8.5 11.8h7M8.5 15.6h4" />,
  },
  repeat: {
    b: <><path d="M4.5 11a7.5 7.5 0 0 1 13-4.6L19.5 8.5" strokeWidth="2.4" /><path d="M19.5 4v4.5H15" strokeWidth="2.4" /><path d="M19.5 13a7.5 7.5 0 0 1-13 4.6L4.5 15.5" strokeWidth="2.4" /><path d="M4.5 20v-4.5H9" strokeWidth="2.4" /></>,
  },
  calendar: {
    s: <rect x="3.5" y="5" width="17" height="16" rx="3" />,
    b: <path d="M8.2 2.8v3.6M15.8 2.8v3.6" strokeWidth="2.2" />,
    c: <><path d="M3.5 10h17" strokeWidth="1.6" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.4h.01M12 17.4h.01" strokeWidth="2.2" /></>,
  },
  check: {
    s: <circle cx="12" cy="12" r="9.5" />,
    c: <path d="m7.9 12.3 2.8 2.8 5.4-5.6" strokeWidth="2" />,
  },
  box: {
    s: <path d="M3 7.7 12 3.4l9 4.3v8.8L12 21l-9-4.5Z" />,
    c: <path d="M3.6 8 12 12l8.4-4M12 12v8.6" />,
  },
  lock: {
    s: <rect x="4" y="10" width="16" height="11.5" rx="3" />,
    b: <path d="M7.9 10.5V8a4.1 4.1 0 0 1 8.2 0v2.5" strokeWidth="2.4" />,
    c: <path d="M12 14.3v3" strokeWidth="2" />,
  },
  bell: {
    s: <path d="M5.5 16.8V11a6.5 6.5 0 0 1 13 0v5.8l1.6 1.7H3.9Z" />,
    b: <path d="M10 21h4" strokeWidth="2.4" />,
  },
  toggle: {
    s: <rect x="2" y="6.5" width="20" height="11" rx="5.5" />,
    c: <circle cx="16.4" cy="12" r="3.1" fill="#000" stroke="none" />,
  },
  seal: {
    s: <path d="M12 2.2l2.4 1.8 3-.2 1 2.8 2.6 1.6-.9 2.9.9 2.9-2.6 1.6-1 2.8-3-.2-2.4 1.8-2.4-1.8-3 .2-1-2.8-2.6-1.6.9-2.9-.9-2.9 2.6-1.6 1-2.8 3 .2z" />,
    c: <path d="m8.6 12.2 2.3 2.3 4.6-4.7" strokeWidth="1.9" />,
  },
  team: {
    s: <><circle cx="8.5" cy="8" r="3.4" /><path d="M2 20c.5-3.7 3-5.8 6.5-5.8S14.5 16.3 15 20Z" /><circle cx="17" cy="8.8" r="2.7" /><path d="M16 13.9c.4-.1.8-.1 1.1-.1 2.8 0 4.6 1.9 4.9 5.2h-5.6c-.2-1.9-.6-3.6-1.5-4.9Z" /></>,
  },
  leaf: {
    s: <path d="M4.5 19.5c0-8.6 5.3-14.4 15-15 .6 9.6-5.3 15-15 15Z" />,
    c: <path d="M6.8 17.4c2.9-3.7 5.9-6.3 9.4-8.4" />,
  },
  moon: {
    s: <path d="M20 14.6A8.5 8.5 0 0 1 9.4 4a8.5 8.5 0 1 0 10.6 10.6Z" />,
  },
  // A lens: solid glass with a cut rim and a short heavy handle.
  search: {
    s: <circle cx="10.2" cy="10.2" r="7.4" />,
    b: <path d="m15.8 15.8 4.8 4.8" strokeWidth="3.2" />,
    c: <><circle cx="10.2" cy="10.2" r="4.4" strokeWidth="1.5" /><path d="M8 8.6a2.6 2.6 0 0 1 1.9-1.4" strokeWidth="1.5" /></>,
  },
  // What holds you back: two links of a chain.
  link: {
    b: <><path d="M10.2 13.8a4.3 4.3 0 0 0 6.1 0l3-3a4.3 4.3 0 0 0-6.1-6.1l-1.2 1.2" strokeWidth="2.6" /><path d="M13.8 10.2a4.3 4.3 0 0 0-6.1 0l-3 3a4.3 4.3 0 0 0 6.1 6.1l1.2-1.2" strokeWidth="2.6" /></>,
  },
  // Growth: rising bars under a trend line that ends in an arrow.
  growth: {
    s: <><rect x="3.5" y="15" width="4" height="6" rx="1.2" /><rect x="10" y="11.5" width="4" height="9.5" rx="1.2" /><rect x="16.5" y="8.5" width="4" height="12.5" rx="1.2" /><path d="M21.4 1.8 21 7.2l-4.6-2.9Z" /></>,
    b: <path d="M3.5 11 9 6.6l3.6 2.6 6.3-5" strokeWidth="2.2" />,
  },
  home: {
    s: <path d="M3.5 10.3 12 3.4l8.5 6.9V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" />,
    c: <rect x="10" y="14.6" width="4" height="6.6" rx="1" fill="#000" stroke="none" />,
  },
} satisfies Record<string, Parts>;

export type GlyphName = keyof typeof GLYPHS;
export type GlyphTone = "lume" | "sun" | "mist" | "petrol" | "night" | "dawn";

/** The bare solid pictogram (fills currentColor), for places that supply their own circle. Pass a
 *  named glyph, or custom parts in the same format. */
export function SolidIcon({ name, parts, className }: { name?: GlyphName; parts?: Parts; className?: string }) {
  const raw = useId();
  const id = `g${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const p: Parts = parts ?? (name ? GLYPHS[name] : {});
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          {p.s && <g fill="#fff">{p.s}</g>}
          {p.b && <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">{p.b}</g>}
          {p.c && <g fill="none" stroke="#000" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{p.c}</g>}
        </mask>
      </defs>
      <rect x="-2" y="-2" width="28" height="28" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}

type Props = { name: GlyphName; tone?: GlyphTone; size?: number; className?: string; draw?: boolean };

/** One icon in its circle. Decorative: pair it with a visible label. */
export function Glyph({ name, tone = "lume", size = 56, className, draw = true }: Props) {
  return (
    <span
      className={[styles.glyph, className].filter(Boolean).join(" ")}
      data-tone={tone}
      data-draw={draw || undefined}
      style={{ "--s": `${size}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      <SolidIcon name={name} className={styles.icon} />
    </span>
  );
}
