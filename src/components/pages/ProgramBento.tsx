"use client";
// The program pages' bento, built from the homepage's tiles (FitsLife) and objects, with the
// program builds' own cards: progress, a plan you switch on yourself, the nutritionist's plate.
import { FitsLife, Tile } from "@/components/home/FitsLife";
import { Phone, PlainBox, WeekCalendar, Notifications, Chat } from "@/components/home/bento/Objects";
import { Progress, PlanToggles, PhotoFill } from "@/components/home/bento/More";
import { bento } from "@/content/bento";
import { shBento } from "@/content/sexual-health";
import { wlBento } from "@/content/weight-loss";
import styles from "@/components/home/FitsLife.module.css";

// The pre-blurred sunrise run behind the progress and calendar tiles (no live blur on photographs).
// eslint-disable-next-line @next/next/no-img-element
const RunFog = () => <img src="/photos/fog/run-dawn.webp" alt="" aria-hidden="true" className={styles.calPhoto} loading="lazy" decoding="async" />;

export function SexualHealthBento() {
  const b = shBento;
  return (
    <FitsLife title={b.title} lead={b.lead} layout="seven">
      <Tile area="aCall" tone="tCall" i={0} title={b.call.title} note={b.call.note} liveDelay={500}><Phone caller={b.call.caller} /></Tile>
      <Tile area="aBox" tone="tBox" i={1} title={b.box.title} note={b.box.note} liveDelay={500}><PlainBox /></Tile>
      <Tile area="aCal" tone="tCal" i={2} title={b.life.title} note={b.life.note} liveDelay={700} before={<RunFog />}><Progress {...b.life.progress} /></Tile>
      <Tile area="aMode" tone="tMode" i={3} title={b.pills.title} note={b.pills.note} liveDelay={600}><PlanToggles {...b.pills.plan} /></Tile>
      <Tile area="aNutri" tone="tPhoto" i={4} title={b.nutri.title} note={b.nutri.note} bottom><PhotoFill {...b.nutri.photo} chips={b.nutri.chips} /></Tile>
      <Tile area="aNote" tone="tNote" i={5} title={bento.notify.title} note={bento.notify.note} liveDelay={900}><Notifications /></Tile>
      <Tile area="aChat" tone="tChat" i={6} title={b.chat.title} note={b.chat.note} liveDelay={3400}><Chat messages={b.chat.messages} reply={b.chat.reply} /></Tile>
    </FitsLife>
  );
}

export function WeightLossBento() {
  const b = wlBento;
  return (
    <FitsLife title={b.title} lead={b.lead}>
      <Tile area="aCall" tone="tCall" i={0} title={b.call.title} note={b.call.note} liveDelay={500}><Phone caller={b.call.caller} /></Tile>
      <Tile area="aBox" tone="tBox" i={1} title={b.box.title} note={b.box.note} liveDelay={500}><PlainBox /></Tile>
      <Tile area="aCal" tone="tCal" i={2} title={b.cal.title} note={b.cal.note} liveDelay={900} before={<RunFog />}><WeekCalendar after={b.cal.after} to={b.cal.to} /></Tile>
      <Tile area="aNote" tone="tPhoto" i={3} title={b.life.title} note={b.life.note} bottom><PhotoFill {...b.life.photo} chips={b.life.chips} /></Tile>
      <Tile area="aMode" tone="tPhoto" i={4} title={b.nutri.title} note={b.nutri.note} bottom><PhotoFill {...b.nutri.photo} chips={b.nutri.chips} /></Tile>
      <Tile area="aChat" tone="tChat" i={5} title={b.chat.title} note={b.chat.note} liveDelay={3400}><Chat messages={b.chat.messages} reply={b.chat.reply} /></Tile>
    </FitsLife>
  );
}
