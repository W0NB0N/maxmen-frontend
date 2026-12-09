"use client";
// Navigation: one slim bar of clear glass. Lockup on the left; on the right two text links
// (desktop), a small booking pill and the menu trigger, set as plain text ("What we treat").
// Its colours follow what is under it (lib/surface): Ink on light grounds, Bone over photos and
// dark sections. It steps away while you scroll down and comes back when you scroll up. The menu
// opens a drawer from the right.
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { BookButton } from "@/components/booking/BookButton";
import { ScrollTrigger } from "@/lib/gsap";
import { useSurfaceUnder } from "@/lib/surface";
import { Drawer } from "./Drawer";
import styles from "./NavBar.module.css";

export function NavBar() {
  const nav = useRef<HTMLElement>(null);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  // Sample just under the bar's vertical middle at three points across it.
  const surface = useSurfaceUnder(nav, (r) => {
    const y = Math.max(1, r.top + r.height / 2);
    return [[r.width * 0.12, y], [r.width * 0.5, y], [r.width * 0.88, y]];
  });
  const dark = surface === "dark";

  useEffect(() => {
    let last = window.scrollY;
    const dir = ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (s) => {
        const y = s.scroll();
        if (Math.abs(y - last) < 6) return;
        setAway(y > last && y > 520);
        last = y;
      },
    });
    return () => { dir.kill(); };
  }, []);

  return (
    <header ref={nav} className={styles.nav} data-dark={dark || undefined} data-away={(away && !open) || undefined}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.logo} aria-label="maxmen, back to top">
          <Logo tone="bone" className={`${styles.lockup} ${styles.onPhoto}`} />
          <Logo tone="ink" className={`${styles.lockup} ${styles.onBone}`} />
        </a>
        <div className={styles.right}>
          <a href="#how-it-works" className={styles.link}><span data-t="How it works">How it works</span></a>
          <a href="#experts" className={styles.link}><span data-t="Our doctors">Our doctors</span></a>
          <BookButton size="sm" variant={dark ? "glass" : "primary"} className={styles.cta} magnetic={false}>
            Book · ₹69
          </BookButton>
          <button
            ref={burger}
            type="button"
            className={styles.burger}
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
          >
            <span className={styles.lines} aria-hidden="true"><i /><i /></span>
            <span className={styles.burgerLabel}>What we treat</span>
          </button>
        </div>
      </div>
      <Drawer open={open} onClose={() => { setOpen(false); burger.current?.focus(); }} />
    </header>
  );
}
