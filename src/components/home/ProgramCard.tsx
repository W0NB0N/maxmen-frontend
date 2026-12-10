"use client";
import { programs } from "@/content/site";
import { useBooking } from "@/components/booking/BookingProvider";
import { FogImage } from "@/components/atmosphere/FogImage";
import styles from "./Programs.module.css";

type Card = (typeof programs.cards)[number];

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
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
  return (
    <article
      className={styles.card}
      data-tint={tint}
      data-surface="dark"
      data-fog-host
      data-reveal="soft"
      style={{ "--i": index } as React.CSSProperties}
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
          <span className={styles.cta}>{card.cta}</span>
          <span className={styles.chip}><Arrow /><Arrow /></span>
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
