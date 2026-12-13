import { MARK_PATH } from "@/components/brand/paths";

// The maxmen mark "drawing itself" with compositor-only motion, so it stays smooth while the page's
// JavaScript loads (a stroke-dashoffset draw runs on the main thread and stutters there). A hairline
// copy is uncovered by a diagonal wipe: two nested layers moving in opposite directions, the outer
// one clips. Then a solid copy fades in over it. Each user styles the parts through its own module.
export type DrawnMarkClasses = { mark: string; wipe: string; wipeIn: string; line: string; solid: string };

export function DrawnMark({ c, viewBox }: { c: DrawnMarkClasses; viewBox: string }) {
  return (
    <span className={c.mark} aria-hidden="true">
      <span className={c.wipe}>
        <span className={c.wipeIn}>
          <svg viewBox={viewBox} className={c.line} focusable="false"><path d={MARK_PATH} /></svg>
        </span>
      </span>
      <svg viewBox={viewBox} className={c.solid} focusable="false"><path d={MARK_PATH} /></svg>
    </span>
  );
}
