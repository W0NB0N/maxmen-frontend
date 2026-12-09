// ArchEdge: the gradient reveal at the top of a section that slides up over the one before it
// (see motion/Curtains), after ohimark's: an overlay one screen tall plus a short lead-in, painted
// in the previous section's ground except for a wide elliptical dome through which the new section
// shows. Between the two, bands of light (night → ember → orange → peach → Bone, or the reverse).
// As the section rises the overlay is squashed toward the section's top (scaleY 1 → 0), so the
// arch starts round with broad bands and flattens as the bands thin. Decorative; only while
// curtains run (html.curtains).
import styles from "./ArchEdge.module.css";

export function ArchEdge({ to, color, from }: { to: "dark" | "light"; color?: string; from?: string }) {
  const vars = { ...(color ? { "--c": color } : {}), ...(from ? { "--from": from } : {}) } as React.CSSProperties;
  return <span className={styles.edge} data-to={to} data-arch style={vars} aria-hidden="true" />;
}
