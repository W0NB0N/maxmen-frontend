"use client";
import { programs } from "@/content/site";
import { useBooking } from "@/components/booking/BookingProvider";
import { FogImage } from "@/components/atmosphere/FogImage";
import styles from "./Programs.module.css";

type Card = (typeof programs.cards)[number];

// A doctor: head, white-coat shoulders with lapels, a stethoscope round the neck.
const Doctor = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="7" r="3.6" />
    <path d="M4.8 20.5c.5-3.9 3.3-6.3 7.2-6.3s6.7 2.4 7.2 6.3" />
    <path d="M9.6 14.5 12 17.4l2.4-2.9" />
    <path d="M8.6 15v2.3a1.6 1.6 0 0 0 3.2 0" />
    <circle cx="15.4" cy="17.8" r="1.1" />
  </svg>
);

/**
 * A program card: a photograph in mist with a deep frosted panel (light type, the concerns it
 * helps with as pills). The card holds exactly one <button>,
 * laid over the whole card and named by the program heading, so the entire card opens the booking
 * flow with the program chosen while the markup stays valid (no block content inside a button).
 */
export function ProgramCard({ card, index, tint }: { card: Card; index: number; tint: "warm" | "cool" }) {
  const { openBooking } = useBooking();
  const id = `program-${card.program}`;
  const zoom = "zoom" in card.image ? card.image : null;
  return (
    <article
      className={styles.card}
      data-tint={tint}
      data-zoom={zoom ? "" : undefined}
      style={{ "--i": index, ...(zoom ? { "--zoom": zoom.zoom, "--photo-bg": zoom.bg } : {}) } as React.CSSProperties}
      data-surface="dark"
      data-fog-host
      data-reveal="soft"
    >
      <FogImage
        src={card.image.src}
        alt={card.image.alt}
        width={card.image.width}
        height={card.image.height}
        sizes="(max-width: 767px) 100vw, 50vw"
        position={card.image.position}
        fog="custom"
        parallax={0.06}
        className={styles.photo}
      />
      <span className={styles.shade} aria-hidden="true" />

      <div className={styles.panel}>
        <h3 id={`${id}-name`} className={styles.name}>{card.name}</h3>
        <p id={`${id}-line`} className={styles.line}>{card.line}</p>
        <ul id={`${id}-for`} className={styles.pills} role="list" aria-label="Helps with">
          {card.concerns.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p id={`${id}-body`} className={styles.text}>{card.body}</p>
        <span className={styles.foot} aria-hidden="true">
          <span className={styles.chip}><Doctor /></span>
        </span>
      </div>

      {/* The card's one button, laid over the whole card and named by the heading. */}
      <button
        type="button"
        className={styles.hit}
        onClick={() => openBooking(card.program)}
        aria-haspopup="dialog"
        aria-labelledby={`${id}-name`}
        aria-describedby={`${id}-line ${id}-for ${id}-body`}
      />
    </article>
  );
}
