"use client";
// Accent font review: pick the secondary face (the highlighted word in each headline) and see it
// live. Always shown for now; the choice sticks (localStorage). Remove this component, its script
// and the unused faces in app/fonts.ts before production.
import { useEffect, useState } from "react";
import styles from "./FontSwitch.module.css";

const ACCENTS = [
  ["sans", "Sans (current)"],
  ["fraunces", "Serif · Fraunces"],
  ["young", "Serif · Young Serif"],
  ["gloock", "Serif · Gloock"],
  ["caprasimo", "Serif · Caprasimo"],
  ["calistoga", "Serif · Calistoga"],
  ["bricolage", "Display · Bricolage"],
  ["syne", "Display · Syne"],
  ["unbounded", "Display · Unbounded"],
  ["gabarito", "Display · Gabarito"],
  ["funnel", "Display · Funnel Display"],
] as const;
const KEYS: readonly string[] = ACCENTS.map(([k]) => k);

/** Runs before paint (in <head>), so the chosen accent never flashes. */
export const accentScript = `(function(){try{var a=localStorage.getItem("mm-accent");if(a&&a!=="sans")document.documentElement.setAttribute("data-accent",a)}catch(e){}})()`;

export function AccentSwitch() {
  const [accent, setAccent] = useState("sans");
  useEffect(() => {
    try { const a = localStorage.getItem("mm-accent"); if (a && KEYS.includes(a)) setAccent(a); } catch {}
  }, []);
  const pick = (a: string) => {
    setAccent(a);
    const html = document.documentElement;
    if (a === "sans") html.removeAttribute("data-accent"); else html.setAttribute("data-accent", a);
    try { localStorage.setItem("mm-accent", a); } catch {}
    window.dispatchEvent(new Event("resize")); // pinned scenes re-measure the new type
  };
  return (
    <label className={styles.accent}>
      <span className={styles.label}>Accent font</span>
      <select value={accent} onChange={(e) => pick(e.target.value)} className={styles.select}>
        {ACCENTS.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
      </select>
    </label>
  );
}
