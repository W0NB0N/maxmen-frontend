"use client";
// Care that fits your life. The page's most colourful, tactile moment: an asymmetric bento of six
// tiles, each on its own tonal ground from the palette (Petrol, Sun-haze to Dawn, a pre-blurred
// sunrise run, Ink, Sky, Lume-mist to Sage) with a soft orb of light and grain.
// Fine pointer: tiles tilt a little toward the cursor, a light follows it inside the tile and along
// its edge, and each object comes alive (the phone leans in, the lid lifts, the check-in slides to
// Wednesday, a new notification arrives, the team types a reply). Touch: each object plays once as
// its tile scrolls into view. Tiles clear in with a stagger. Reduced motion: final states, still.
import { useRef } from "react";
import { Field } from "@/components/atmosphere/Field";
import { fitsLife } from "@/content/site";
import { bento } from "@/content/bento";
import { Phone, PlainBox, WeekCalendar, Notifications, Chat, CallMode } from "./bento/Objects";
import { useTiles } from "./bento/useTiles";
import styles from "./FitsLife.module.css";

type TileProps = {
  area: string;
  tone: string;
  i: number;
  title: string;
  note?: string;
  liveDelay?: number;
  children: React.ReactNode;
  before?: React.ReactNode;
  /** Copy sits at the foot of the tile (photo tiles). */
  bottom?: boolean;
};

export function Tile({ area, tone, i, title, note, liveDelay, children, before, bottom }: TileProps) {
  return (
    <li className={`${styles.cell} ${styles[area]}`} data-reveal style={{ "--i": i } as React.CSSProperties}>
      <div className={`${styles.tile} ${styles[tone]} grain`} data-tile data-live-delay={liveDelay} data-bottom={bottom || undefined}>
        {before}
        <span className={styles.orb} aria-hidden="true" />
        <span className={styles.orb2} aria-hidden="true" />
        <div className={styles.copy}>
          <h3 className={styles.cardTitle}>{title}</h3>
          {note && <p className={styles.cardNote}>{note}</p>}
        </div>
        {children}
        <span className={styles.sheen} aria-hidden="true" />
        <span className={styles.edge} aria-hidden="true" />
      </div>
    </li>
  );
}

type Props = {
  title?: { before: string; em: string };
  lead?: string;
  /** Grid arrangement: the homepage's six tiles, or the sexual health page's (a taller plate tile last). */
  layout?: "six" | "sh";
  children?: React.ReactNode;
};

export function FitsLife({ title = fitsLife.title, lead = bento.lead, layout = "six", children }: Props) {
  const { cards } = fitsLife;
  const gridRef = useRef<HTMLUListElement>(null);
  useTiles(gridRef);

  return (
    <section id="fits-life" className={styles.section} aria-labelledby="fits-title">
      <Field tone="bone" className={styles.field} />
      <div className="container">
        <div className={styles.head}>
          <h2 id="fits-title" className={`heading ${styles.title}`} data-reveal>
            {title.before} <em>{title.em}</em>
          </h2>
          <p className={`lead ${styles.lead}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>{lead}</p>
        </div>

        <ul ref={gridRef} className={styles.grid} data-layout={layout} role="list">
          {children ?? <>
          <Tile area="aCall" tone="tCall" i={0} title={cards.call} note={bento.call.note} liveDelay={500}>
            <Phone />
          </Tile>
          <Tile area="aBox" tone="tBox" i={1} title={cards.box} note={bento.box.note} liveDelay={500}>
            <PlainBox />
          </Tile>
          <Tile
            area="aCal" tone="tCal" i={2} title={cards.calendar} liveDelay={900}
            before={
              // The sunrise run, pre-blurred (public/photos/fog, ~2 KB): no live blur on photographs.
              // eslint-disable-next-line @next/next/no-img-element
              <img src="/photos/fog/run-dawn.webp" alt="" aria-hidden="true" className={styles.calPhoto} loading="lazy" decoding="async" />
            }
          >
            <WeekCalendar />
          </Tile>
          <Tile area="aNote" tone="tNote" i={3} title={bento.notify.title} note={bento.notify.note} liveDelay={900}>
            <Notifications />
          </Tile>
          <Tile area="aMode" tone="tMode" i={4} title={bento.mode.title} note={bento.mode.note}>
            <CallMode />
          </Tile>
          <Tile area="aChat" tone="tChat" i={5} title={cards.chat} note={bento.chat.note} liveDelay={3400}>
            <Chat />
          </Tile>
          </>}
        </ul>
      </div>
    </section>
  );
}
