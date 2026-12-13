"use client";
// Navigation: one slim bar of clear glass. Lockup on the left; on the right two text links
// (desktop) and the menu trigger, set as plain text ("What we treat"). No booking button: the
// glass booking bar carries that.
// Its colours follow what is under it (lib/surface): Ink on light grounds, Bone over photos and
// dark sections. It always stays in view. The menu opens a drawer from the right.
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { sectionHref } from "@/content/legal/links";
import { useSurfaceUnder } from "@/lib/surface";
import { Drawer } from "./Drawer";
import styles from "./NavBar.module.css";

export function NavBar() {
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  // Sample just under the bar's vertical middle at three points across it.
  const surface = useSurfaceUnder(nav, (r) => {
    const y = Math.max(1, r.top + r.height / 2);
    return [[r.width * 0.12, y], [r.width * 0.5, y], [r.width * 0.88, y]];
  });
  const dark = surface === "dark";
  const pathname = usePathname();
  const home = pathname === "/";

  return (
    <header ref={nav} className={styles.nav} data-dark={dark || undefined}>
      <div className={`container ${styles.bar}`}>
        <a href={home ? "#top" : "/"} className={styles.logo} aria-label={home ? "maxmen, back to top" : "maxmen, home"}>
          <Logo tone="bone" className={`${styles.lockup} ${styles.onPhoto}`} />
          <Logo tone="ink" className={`${styles.lockup} ${styles.onBone}`} />
        </a>
        <div className={styles.right}>
          <a href={sectionHref("#how-it-works", pathname)} className={styles.link}><span>How it works</span></a>
          <a href={sectionHref("#experts", pathname)} className={styles.link}><span>Our doctors</span></a>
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
