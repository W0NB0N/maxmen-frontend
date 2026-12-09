// A light field: soft gradients behind a flat-coloured section that drift toward the pointer
// (MotionRoot writes --fx/--fy while it is on screen). Place it as the first child of a section with
// position: relative and isolation: isolate. Decorative only.
type Light = { x: string; y: string; w: string; c: string; d: number; o?: number };

const TONES: Record<string, Light[]> = {
  // Bone grounds: morning mist, a little warmth from one side.
  bone: [
    { x: "12%", y: "18%", w: "62vmax", c: "rgba(142, 230, 207, 0.30)", d: -5 },
    { x: "88%", y: "62%", w: "54vmax", c: "rgba(238, 148, 67, 0.13)", d: 6 },
    { x: "55%", y: "110%", w: "70vmax", c: "rgba(207, 224, 228, 0.55)", d: 3 },
  ],
  // Slate: cool blue-grey light with a little sand (the FAQ). Calmer than the mint and peach.
  slate: [
    { x: "10%", y: "20%", w: "60vmax", c: "rgba(168, 196, 214, 0.42)", d: -5 },
    { x: "90%", y: "70%", w: "52vmax", c: "rgba(216, 202, 178, 0.38)", d: 6 },
    { x: "50%", y: "112%", w: "70vmax", c: "rgba(196, 212, 214, 0.5)", d: 3 },
  ],
  // Mist band: cooler, quieter.
  mist: [
    { x: "20%", y: "30%", w: "58vmax", c: "rgba(142, 230, 207, 0.26)", d: -4 },
    { x: "84%", y: "80%", w: "50vmax", c: "rgba(255, 255, 255, 0.7)", d: 5 },
  ],
  // Night: deep teal glow and a faint Lume haze, like a screen lit in a dark room.
  night: [
    { x: "78%", y: "20%", w: "70vmax", c: "rgba(24, 104, 99, 0.55)", d: 6 },
    { x: "14%", y: "86%", w: "60vmax", c: "rgba(142, 230, 207, 0.12)", d: -6 },
    { x: "48%", y: "50%", w: "40vmax", c: "rgba(201, 138, 75, 0.07)", d: 3 },
  ],
  // Petrol: the brand's own colour lit from within.
  petrol: [
    { x: "22%", y: "24%", w: "60vmax", c: "rgba(142, 230, 207, 0.18)", d: -5 },
    { x: "86%", y: "78%", w: "56vmax", c: "rgba(201, 138, 75, 0.14)", d: 6 },
  ],
  // Golden hour: the closing card and warm bands.
  dawn: [
    { x: "16%", y: "26%", w: "56vmax", c: "rgba(142, 230, 207, 0.55)", d: -6 },
    { x: "82%", y: "30%", w: "50vmax", c: "rgba(242, 201, 160, 0.75)", d: 7 },
    { x: "62%", y: "96%", w: "60vmax", c: "rgba(207, 227, 214, 0.8)", d: 4 },
    { x: "30%", y: "90%", w: "36vmax", c: "rgba(238, 148, 67, 0.18)", d: -3 },
  ],
};

export type FieldTone = keyof typeof TONES;

export function Field({ tone = "bone", grain = true, className }: { tone?: FieldTone; grain?: boolean; className?: string }) {
  return (
    <div className={["field", className].filter(Boolean).join(" ")} aria-hidden="true" style={grain ? undefined : ({ "--grain-o": 0 } as React.CSSProperties)}>
      {TONES[tone].map((l, i) => (
        <i key={i} style={{ "--x": l.x, "--y": l.y, "--w": l.w, "--c": l.c, "--d": l.d, "--o": l.o ?? 1 } as React.CSSProperties} />
      ))}
    </div>
  );
}
