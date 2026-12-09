"use client";
// Font review: compare the type variants on the live page. Open any page with ?font=swiss,
// ?font=expanded or ?font=humanist: the choice sticks (localStorage) and a small switcher appears
// bottom left. "Done" hides the switcher and returns to the default. Visitors who never use the
// parameter see nothing and get the default.
import { useEffect, useState } from "react";
import styles from "./FontSwitch.module.css";

const FONT_VARIANTS = ["swiss", "expanded", "humanist"] as const;
type FontVariant = (typeof FONT_VARIANTS)[number];
const LABEL: Record<FontVariant, string> = { swiss: "Swiss", expanded: "Expanded", humanist: "Humanist" };

/** Runs before paint (in <head>), so the chosen variant never flashes. */
export const fontScript = `(function(){try{var v=["swiss","expanded","humanist"],q=new URLSearchParams(location.search).get("font"),s=localStorage;if(q&&v.indexOf(q)>-1){s.setItem("mm-font",q)}var f=s.getItem("mm-font");if(f&&v.indexOf(f)>-1)document.documentElement.setAttribute("data-font",f)}catch(e){}})()`;

export function FontSwitch() {
  const [font, setFont] = useState<FontVariant | null>(null);
  useEffect(() => {
    try {
      const f = localStorage.getItem("mm-font") as FontVariant | null;
      if (f && FONT_VARIANTS.includes(f)) setFont(f);
    } catch {}
  }, []);
  if (!font) return null;
  const pick = (f: FontVariant) => {
    setFont(f);
    document.documentElement.setAttribute("data-font", f);
    try { localStorage.setItem("mm-font", f); } catch {}
    window.dispatchEvent(new Event("resize")); // pinned scenes re-measure the new type
  };
  const done = () => {
    setFont(null);
    document.documentElement.setAttribute("data-font", "swiss");
    try { localStorage.removeItem("mm-font"); } catch {}
    window.dispatchEvent(new Event("resize"));
  };
  return (
    <div className={styles.bar} role="group" aria-label="Font variant (review)">
      <span className={styles.label}>Type</span>
      {FONT_VARIANTS.map((f) => (
        <button key={f} type="button" className={styles.opt} aria-pressed={font === f} onClick={() => pick(f)}>{LABEL[f]}</button>
      ))}
      <button type="button" className={styles.done} onClick={done} aria-label="Close font review">Done</button>
    </div>
  );
}
