"use client";
// Arch: the hand-over between a Bone section and a night one. A dome of colour rises from the
// bottom of the screen (deep green at its heart, a ring of peach, then cream into the page) and
// grows until it fills the screen, so the next section is already there when the band ends.
// `to="dark"` sits at the foot of a light section (transparent around the dome, so a sticky line
// above holds until the colour passes over it); `to="light"` sits at the head of one, opening a
// Bone dome out of the night.
// The band is taller than the screen and its stage is sticky: the dome stays inside the stage's
// edges while the stage enters, then fills it while pinned, so no edge of the dome is ever cut.
// Static (no JS or reduced motion): the arch is drawn half risen.
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import styles from "./Arch.module.css";

export function Arch({ to, dark = "#0A1F22", className }: { to: "dark" | "light"; dark?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!document.documentElement.classList.contains("motion")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = el.firstElementChild as HTMLElement;
    const dome = stage.firstElementChild as HTMLElement;
    const geo = { pin: 0.5, sPin: 0.4, sEnd: 1.2 };
    const measure = () => {
      const w = stage.clientWidth, h = stage.clientHeight, R = dome.offsetWidth / 2 || 1;
      geo.pin = Math.max(0.05, Math.min(0.95, h / (el.offsetHeight || 1))); // progress at which the stage pins
      geo.sPin = (0.94 * h) / (0.88 * R); // outer edge just inside the stage top
      geo.sEnd = (1.08 * Math.hypot(w / 2, h)) / (0.5 * R); // core past the top corners
    };
    const render = (p: number) => {
      const s = p < geo.pin
        ? 0.04 + (geo.sPin - 0.04) * Math.pow(p / geo.pin, 1.6)
        : geo.sPin + (geo.sEnd - geo.sPin) * Math.pow((p - geo.pin) / (1 - geo.pin), 1.15);
      el.style.setProperty("--s", s.toFixed(4));
      window.dispatchEvent(new Event("mm:surface"));
    };
    measure();
    const st = ScrollTrigger.create({
      trigger: el, start: "top bottom", end: "bottom bottom",
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => { measure(); render(self.progress); },
    });
    return () => { st.kill(); el.style.removeProperty("--s"); };
  }, []);
  return (
    <div ref={ref} className={[styles.arch, className].filter(Boolean).join(" ")} data-to={to} style={{ "--dark": dark } as React.CSSProperties} aria-hidden="true">
      {/* The stage and the dome's heart mark their surface, so the nav and booking bar over them
          switch tone with the colour actually under them. */}
      <div className={styles.stage} data-surface={to === "light" ? "dark" : undefined}>
        <span className={styles.dome}><i className={styles.core} data-surface={to} /></span>
      </div>
    </div>
  );
}
