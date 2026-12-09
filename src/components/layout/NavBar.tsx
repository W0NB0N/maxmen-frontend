"use client";
// Navigation, after hims.com: one slim bar. Lockup on the left; on the right a compact booking pill
// (desktop) and a round menu button. Over the hero it is clear glass with the Bone lockup; once the
// hero has gone it settles onto frosted Bone. It steps away while you scroll down and comes back the
// moment you scroll up. The menu opens a drawer from the right.
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { BookButton } from "@/components/booking/BookButton";
import { ScrollTrigger } from "@/lib/gsap";
import { Drawer } from "./Drawer";
import styles from "./NavBar.module.css";

export function NavBar() {
  const [over, setOver] = useState(false);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Clear over a full-bleed photo that sits under the nav ([data-nav-over]); the hero is now an inset
    // panel below the nav, so on the homepage the nav stays on frosted Bone.
    const hero = document.querySelector<HTMLElement>("[data-nav-over]");
    const overHero = hero
      ? ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top+=64", onToggle: (s) => setOver(s.isActive), onRefresh: (s) => setOver(s.isActive || window.scrollY < 10) })
      : null;
    if (!hero) setOver(false);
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
    return () => { overHero?.kill(); dir.kill(); };
  }, []);

  return (
    <header className={styles.nav} data-over={over || undefined} data-away={(away && !open) || undefined}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.logo} aria-label="maxmen, back to top">
          <Logo tone="bone" className={`${styles.lockup} ${styles.onPhoto}`} />
          <Logo tone="ink" className={`${styles.lockup} ${styles.onBone}`} />
        </a>
        <div className={styles.right}>
          <a href="#how-it-works" className={styles.link}><span data-t="How it works">How it works</span></a>
          <a href="#experts" className={styles.link}><span data-t="Our doctors">Our doctors</span></a>
          <BookButton size="sm" variant={over ? "glass" : "primary"} className={styles.cta} magnetic={false}>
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
            <span className={styles.burgerLabel}>Menu</span>
            <span className={styles.lines} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
      <Drawer open={open} onClose={() => { setOpen(false); burger.current?.focus(); }} />
    </header>
  );
}
