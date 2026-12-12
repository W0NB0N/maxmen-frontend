import { site } from "@/content/site";
import styles from "./PriceTag.module.css";

/** The introductory price, shown beside booking buttons: struck regular price, offer price, note. */
export function PriceTag({ tone = "ink", className, desktopOnly }: { tone?: "ink" | "light"; className?: string; desktopOnly?: boolean }) {
  const { was, now, note } = site.offer;
  return (
    <span className={[styles.tag, tone === "light" && styles.light, desktopOnly && styles.desktopOnly, className].filter(Boolean).join(" ")}>
      <span className={styles.nums}>
        <s aria-label={`Regular price ${was}`}>{was}</s>
        <b aria-label={`now ${now}`}>{now}</b>
      </span>
      <small>{note}</small>
    </span>
  );
}

/** A booking button with its price beside it (stacks under it on narrow spaces). */
export function CtaRow({ children, tone = "ink", className }: { children: React.ReactNode; tone?: "ink" | "light"; className?: string }) {
  return (
    <div className={[styles.row, className].filter(Boolean).join(" ")}>
      {children}
      <PriceTag tone={tone} />
    </div>
  );
}
