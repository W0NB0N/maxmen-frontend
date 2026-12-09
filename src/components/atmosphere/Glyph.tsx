import styles from "./Glyph.module.css";

// The maxmen illustration language, in its smallest form. Every icon on the site is built the same
// way: a soft orb of light (the tone), a frosted glass plane laid over it with a hairline light edge,
// fine grain, and a 1.5 px rounded line drawing on a 24 grid that draws itself in when its section
// clears into view. Light comes from the top left. Never outcomes, numbers, condition names or anatomy.
export const GLYPHS = {
  find: <><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5" /></>,
  knot: <path d="M2.5 15.5c3.2 0 4.6-1.9 6.1-4.4 1.5-2.6 3.1-5.4 6-5.4 2.3 0 3.5 1.9 2.8 3.9-.7 2-3.5 3-5.7 1.8-2.1-1-2.5-3.8-.8-5.1 1.8-1.3 4.3.3 4.9 3.1.6 3.1 1.8 6.1 5.5 6.1" />,
  forward: <><path d="M2.5 17c3.5 0 3.9-4.2 7.1-4.2s3.5 2.8 6.7 2.8c2.4 0 3.5-3.5 4.6-8.8" /><path d="m17.6 8.8 3.3-2.1 1.2 3.7" /></>,
  phone: <><rect x="6.5" y="2.5" width="11" height="19" rx="3" /><path d="M10.5 5.5h3" /><path d="M9.2 13h.01M12 13h.01M14.8 13h.01" /></>,
  form: <><rect x="5" y="4" width="14" height="17" rx="3" /><path d="M9 4.2V3h6v1.2" /><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4" /></>,
  pay: <><rect x="3" y="6" width="18" height="12.5" rx="3" /><path d="M3 10.5h18" /><path d="M7 15h3.5" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  chat: <><path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1.2 0-2.3-.2-3.3-.6L4 19.5l1.3-3.7A7.2 7.2 0 0 1 4 11.5C4 7.4 7.6 4 12 4s8 3.4 8 7.5Z" /><path d="m9 11.7 2.1 2.1 4-4.1" /></>,
  doctor: <><circle cx="12" cy="7.5" r="3.5" /><path d="M5 20.5c.6-3.9 3.4-6 7-6s6.4 2.1 7 6" /><path d="M9.5 15.2v2.3a2.5 2.5 0 0 0 5 0v-2.3" /></>,
  video: <><rect x="3" y="6.5" width="12.5" height="11" rx="3" /><path d="m15.5 10.5 5.5-3v9l-5.5-3" /></>,
  plan: <><rect x="5" y="3.5" width="14" height="17" rx="3" /><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" /></>,
  repeat: <><path d="M4.5 11a7.5 7.5 0 0 1 13-4.6L19.5 8.5" /><path d="M19.5 4v4.5H15" /><path d="M19.5 13a7.5 7.5 0 0 1-13 4.6L4.5 15.5" /><path d="M4.5 20v-4.5H9" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="3" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="m8.3 12.3 2.5 2.5 5-5.2" /></>,
  box: <><path d="M3.5 8 12 4l8.5 4v8.5L12 20.5l-8.5-4Z" /><path d="M3.5 8 12 12l8.5-4M12 12v8.5" /></>,
  lock: <><rect x="4.5" y="10.5" width="15" height="10" rx="3" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /><path d="M12 14.5v2" /></>,
  bell: <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15Z" /><path d="M10 20.5h4" /></>,
  toggle: <><rect x="2.5" y="7" width="19" height="10" rx="5" /><circle cx="16.5" cy="12" r="3" /></>,
  seal: <><path d="M12 2.6l2.3 1.7 2.8-.2 1 2.7 2.4 1.5-.9 2.7.9 2.7-2.4 1.5-1 2.7-2.8-.2L12 21.4l-2.3-1.7-2.8.2-1-2.7-2.4-1.5.9-2.7-.9-2.7 2.4-1.5 1-2.7 2.8.2z" /><path d="m8.6 12.2 2.2 2.2 4.6-4.6" /></>,
  team: <><circle cx="8" cy="8.5" r="3" /><circle cx="16.5" cy="9.5" r="2.5" /><path d="M2.5 19c.5-3.3 2.6-5 5.5-5s5 1.7 5.5 5" /><path d="M14.5 14.3c.6-.2 1.3-.3 2-.3 2.5 0 4.2 1.5 4.6 4.5" /></>,
  leaf: <><path d="M5 19c0-8 5-13.5 14-14 .5 9-5 14-13 14" /><path d="M5 19c3-4 6-6.5 9.5-8.5" /></>,
  moon: <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" />,
  home: <><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19Z" /><path d="M9.5 20.5v-5.5h5v5.5" /></>,
} as const;

export type GlyphName = keyof typeof GLYPHS;
export type GlyphTone = "lume" | "sun" | "mist" | "petrol" | "night" | "dawn";

type Props = { name: GlyphName; tone?: GlyphTone; size?: number; className?: string; draw?: boolean };

/** One illustrated icon tile. Decorative: pair it with a visible label. */
export function Glyph({ name, tone = "lume", size = 56, className, draw = true }: Props) {
  return (
    <span
      className={[styles.glyph, className].filter(Boolean).join(" ")}
      data-tone={tone}
      data-draw={draw || undefined}
      style={{ "--s": `${size}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      <span className={styles.orb} />
      <span className={styles.plane} />
      <svg viewBox="0 0 24 24" className={styles.line} focusable="false">
        <g>{GLYPHS[name]}</g>
      </svg>
    </span>
  );
}
