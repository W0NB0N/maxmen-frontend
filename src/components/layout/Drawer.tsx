"use client";
// The menu ("What we treat"): a clear glass panel that slides in from the right over a softly
// blurred page: the two programs first, then the page links and the booking foot.
// Native <dialog> + showModal(): focus is trapped and the page behind is inert. Escape, the close
// button, a click on the dimmed page and the Android back gesture (CloseWatcher) all close it, with
// the panel sliding back out before the dialog closes. Focus returns to the menu button.
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { BookButton } from "@/components/booking/BookButton";
import { useBooking } from "@/components/booking/BookingProvider";
import { PriceTag } from "@/components/ui/PriceTag";
import { FogImage } from "@/components/atmosphere/FogImage";
import { lockScroll, unlockScroll, scrollToTarget } from "@/lib/scroll";
import { programs, site, footer } from "@/content/site";
import type { Program } from "@/content/site";
import styles from "./Drawer.module.css";
import { sectionHref } from "@/content/legal/links";

const LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Where to start", href: "/#programs" },
  { label: "Our doctors", href: "#experts" },
  { label: "Questions", href: "#faq" },
];

export function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const after = useRef<(() => void) | null>(null);
  const { openBooking } = useBooking();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lockScroll();
    }
  }, [open]);

  const requestClose = (then?: () => void) => {
    const d = ref.current;
    if (!d?.open || closing) return;
    after.current = then ?? null;
    setClosing(true);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      d.close();
      setClosing(false);
      unlockScroll();
      onClose();
      const fn = after.current; after.current = null;
      if (fn) requestAnimationFrame(fn);
    }, reduce ? 0 : 460);
  };

  // In-page anchors scroll; a "/#..." anchor scrolls on the homepage and navigates elsewhere.
  // Legal pages have no sections, so their "#..." anchors go to the homepage (sectionHref).
  const go = (to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const href = sectionHref(to, pathname);
    const local = href.startsWith("/#") && pathname === "/" ? href.slice(1) : href;
    requestClose(() => (local.startsWith("#") ? scrollToTarget(local) : router.push(href)));
  };
  // Program cards open their page.
  const visit = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    requestClose(() => (pathname === href ? scrollTo({ top: 0, behavior: "smooth" }) : router.push(href)));
  };
  const book = (p?: Program) => requestClose(() => openBooking(p));

  return (
    <dialog
      ref={ref}
      id="site-menu"
      className={styles.dialog}
      aria-label="What we treat"
      data-closing={closing || undefined}
      onCancel={(e) => { e.preventDefault(); requestClose(); }}
      onClick={(e) => { if (e.target === ref.current) requestClose(); }}
    >
      {/* data-lenis-prevent: let the panel scroll natively while smooth scroll is stopped. */}
      <div className={`${styles.panel} grain`} style={{ "--grain-o": 0.07 } as React.CSSProperties} data-lenis-prevent>
        <div className={styles.head}>
          <Logo tone="ink" className={styles.lockup} />
          <button type="button" className={styles.close} onClick={() => requestClose()} aria-label="Close menu" autoFocus>
            <span aria-hidden="true"><i /><i /></span>
          </button>
        </div>

        <div className={styles.startBlock} style={{ "--i": 0 } as React.CSSProperties}>
          <h2 className={styles.kicker}>What we treat</h2>
          <div className={styles.cards}>
            {programs.cards.map((c) => (
              <a key={c.program} href={c.href} className={styles.card} data-fog-host onClick={visit(c.href)} aria-current={pathname === c.href ? "page" : undefined}>
                <FogImage src={c.image.src} alt="" width={c.image.width} height={c.image.height} sizes="200px" position={c.image.position} fog="bottom" className={styles.cardImg} />
                <span className={styles.cardName}>{c.name}</span>
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Site" className={styles.navBlock}>
          <ul role="list" className={styles.links}>
            {LINKS.map((l, i) => (
              <li key={l.href} style={{ "--i": i + 1 } as React.CSSProperties}>
                <a href={sectionHref(l.href, pathname)} onClick={go(l.href)} className={styles.link}>
                  <span className={styles.roll}><span>{l.label}</span><span aria-hidden="true">{l.label}</span></span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.foot} style={{ "--i": 5 } as React.CSSProperties} onClickCapture={(e) => {
          // The booking button inside opens the sheet: let the drawer slide out first.
          if ((e.target as HTMLElement).closest("button[aria-haspopup]")) { e.stopPropagation(); e.preventDefault(); book(); }
        }}>
          <div className={styles.priceRow}>
            <PriceTag />
            <p className={styles.reassure}>{site.cta.reassurance.join(" · ")}</p>
          </div>
          <BookButton block size="lg">{site.cta.label}</BookButton>
          <p className={styles.contact}>Questions first? <a href={`mailto:${footer.contact.replace(/[[\]]/g, "")}`}>{footer.contact}</a></p>
        </div>
      </div>
    </dialog>
  );
}
