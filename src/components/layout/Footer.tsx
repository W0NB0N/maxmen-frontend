"use client";
// Footer · 2 a.m. on Night. The lockup set edge to edge at the top (decorative; its light clears the
// fog where the cursor is, see footer/Wordmark), four link columns over a dim teal glow that drifts
// after the cursor, the medical disclaimer, and a quiet legal row with a "Back to top" control.
// Legal links and company details come from content/legal.
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { footer } from "@/content/site";
import { footerExtra as fx } from "@/content/footer-extra";
import { legalLinks, sectionHref } from "@/content/legal/links";
import { Field } from "@/components/atmosphere/Field";
import { MARK_PATH } from "@/components/brand/paths";
import { useBooking } from "@/components/booking/BookingProvider";
import { gsap } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { Wordmark } from "./footer/Wordmark";
import { RollLink } from "./footer/RollLink";
import styles from "./Footer.module.css";

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const glow = useRef<HTMLSpanElement>(null);
  const { openBooking } = useBooking();
  const pathname = usePathname();

  // The glow behind the columns follows the cursor, lagged (gsap.quickTo on transforms).
  useEffect(() => {
    const el = root.current, g = glow.current;
    if (!el || !g) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    gsap.set(g, { xPercent: -50, yPercent: -50 });
    const qx = gsap.quickTo(g, "x", { duration: 1.6, ease: "power3.out" });
    const qy = gsap.quickTo(g, "y", { duration: 1.6, ease: "power3.out" });
    const qo = gsap.quickTo(g, "opacity", { duration: 0.9, ease: "power2.out" });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      qx(e.clientX - r.left); qy(e.clientY - r.top); qo(1);
    };
    const leave = () => qo(0.55);
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  const toTop = () => {
    document.getElementById("main")?.focus({ preventScroll: true });
    scrollToTarget("#top", 0);
  };

  return (
    <footer ref={root} className={styles.footer} data-theme="night">
      <div className={styles.lights} aria-hidden="true">
        <Field tone="night" />
        <span ref={glow} className={styles.glow} />
      </div>

      <Wordmark />

      <div className={`container ${styles.body}`}>
        <div className={styles.brand}>
          <p className={styles.tagline}>{fx.tagline.before} <em>{fx.tagline.em}</em></p>
        </div>

        <nav aria-label="Footer" className={styles.nav}>
          {fx.columns.map((col) => (
            <div key={col.title} className={styles.col}>
              <h2 className={styles.colTitle}>{col.title}</h2>
              <ul role="list">
                {col.links.map((l) => <li key={l.label}><RollLink label={l.label} href={sectionHref(l.href, pathname)} /></li>)}
              </ul>
            </div>
          ))}
          <div className={styles.col}>
            <h2 className={styles.colTitle}>{fx.help.title}</h2>
            <ul role="list">
              <li><a href={`mailto:${footer.contact}`} className={styles.contact}>{footer.contact}</a></li>
              <li><RollLink label={fx.help.book} onClick={() => openBooking()} haspopup /></li>
            </ul>
          </div>
          <div className={styles.col}>
            <h2 className={styles.colTitle}>{fx.legalTitle}</h2>
            <ul role="list">
              {legalLinks.map((d) => <li key={d.href}><Link href={d.href} className={styles.quiet} aria-current={pathname === d.href ? "page" : undefined}>{d.label}</Link></li>)}
            </ul>
          </div>
        </nav>

        {/* The booking bar docks in the free space just above the disclaimer as the footer
            scrolls up (MobileBookBar); the footer keeps its own layout. */}
        <p className={styles.disclaimer} data-bar-dock>{footer.disclaimer}</p>

        <div className={styles.bottom}>
          <Link href="/" className={styles.home} aria-label={fx.home}>
            <svg viewBox="0 0 172 148" aria-hidden="true" focusable="false"><path d={MARK_PATH} /></svg>
          </Link>
          <p className={styles.legalLine}>© {new Date().getFullYear()} {footer.company}</p>
          <button type="button" className={styles.toTop} onClick={toTop}>
            <span className={styles.toTopLabel}>{fx.backToTop}</span>
            <span className={styles.toTopChip} aria-hidden="true">
              <svg viewBox="0 0 16 16"><path d="M8 13V3.5M4 7.5l4-4 4 4" /></svg>
              <svg viewBox="0 0 16 16"><path d="M8 13V3.5M4 7.5l4-4 4 4" /></svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
