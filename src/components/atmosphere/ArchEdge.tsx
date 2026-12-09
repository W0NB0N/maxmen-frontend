// ArchEdge: the arched top edge of a section that slides up over the one before it (see
// motion/Curtains). It sits just above the section's top: a wide, shallow dome of the section's own
// colour, ringed by a band of ember light that fades out into the section underneath. Decorative.
import styles from "./ArchEdge.module.css";

export function ArchEdge({ to, color }: { to: "dark" | "light"; color?: string }) {
  return <span className={styles.edge} data-to={to} style={color ? ({ "--c": color } as React.CSSProperties) : undefined} aria-hidden="true" />;
}
