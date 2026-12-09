// A footer link whose letters roll up one after another on hover (a twin row rolls in from below)
// while a small arrow travels in. The visible letters are decorative; the real name is the sr-only text.
import type { ReactNode } from "react";
import styles from "../Footer.module.css";

function Roll({ label }: { label: string }) {
  const chars = Array.from(label);
  const row = chars.map((c, i) => (
    <span key={i} style={{ "--c": i } as React.CSSProperties}>{c === " " ? " " : c}</span>
  ));
  return (
    <span className={styles.roll} aria-hidden="true">
      <span className={styles.rowA}>{row}</span>
      <span className={styles.rowB}>{row}</span>
    </span>
  );
}

const Arrow = () => (
  <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9M8.5 4l4 4-4 4" /></svg>
);

type Props = { label: string; href?: string; onClick?: () => void; extra?: ReactNode; haspopup?: boolean };

export function RollLink({ label, href, onClick, haspopup }: Props) {
  const inner = (
    <>
      <span className="sr-only">{label}</span>
      <Roll label={label} />
      <Arrow />
    </>
  );
  if (href) return <a className={styles.link} href={href}>{inner}</a>;
  return (
    <button type="button" className={styles.link} onClick={onClick} aria-haspopup={haspopup ? "dialog" : undefined}>
      {inner}
    </button>
  );
}
