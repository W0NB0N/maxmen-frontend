// One illustrated station of the lifeline. Composed from the site's illustration language: a soft
// orb of light, a frosted glass plane with a hairline light edge (top-left light), fine grain and a
// 1.5 px line drawing (<Glyph>), plus a small UI chip. The stations shown are all illustrated
// (no photographs).
// Decorative: the station's own title and text carry the meaning, so the scene is aria-hidden.
// [data-depth] layers drift at their own rate while the track moves (set by Lifeline.tsx).
import { FogImage } from "@/components/atmosphere/FogImage";
import { Glyph, SolidIcon, type GlyphName } from "@/components/atmosphere/Glyph";
import { MARK_PATH } from "@/components/brand/paths";
import { createContext, useContext, useId } from "react";
import { lifeline, type LifelineData, type SceneKind } from "@/content/lifeline";
import styles from "./Scene.module.css";

/** Each page's scene copy (the homepage's by default). */
export const SceneData = createContext<LifelineData["scenes"]>(lifeline.scenes);

function Ico({ name }: { name: GlyphName }) {
  return <SolidIcon name={name} className={styles.ico} />;
}

function Chip({ icon, title, meta, dark, className, live }: { icon: GlyphName; title: string; meta: string; dark?: boolean; className?: string; live?: boolean }) {
  return (
    <span className={[styles.chip, dark ? `glass ${styles.onPhoto}` : "", className].filter(Boolean).join(" ")} data-depth="-1" data-rise>
      <span className={styles.chipIco}><Ico name={icon} /></span>
      <span className={styles.chipText}>
        <strong>{title}</strong>
        <small>{live && <i className={styles.live} />}{meta}</small>
      </span>
    </span>
  );
}

const Orb = ({ tone, className }: { tone: string; className?: string }) => (
  <span className={[styles.orbWrap, className].filter(Boolean).join(" ")} data-depth="1"><span className={styles.orb} data-tone={tone} /></span>
);

function Otp() {
  const S = useContext(SceneData);
  return (
    <>
      <Orb tone="lume" className={styles.oTL} />
      <div className={`${styles.plane} ${styles.phone}`}>
        <span className={styles.label}>{S.otp.label}</span>
        <span className={styles.otp}>
          {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} data-state={i < 4 ? "full" : i === 4 ? "caret" : undefined} />)}
        </span>
        <span className={styles.bars}><i style={{ width: "70%" }} /><i style={{ width: "46%" }} /></span>
      </div>
      <span className={styles.gOtp} data-depth="-0.6"><Glyph name="lock" tone="lume" size={52} /></span>
      <Chip icon="check" title={S.otp.chip.title} meta={S.otp.chip.meta} className={styles.cBL} />
    </>
  );
}

function Intake() {
  const S = useContext(SceneData);
  return (
    <>
      <Orb tone="sky" className={styles.oTR} />
      <div className={`${styles.plane} ${styles.form}`}>
        <span className={styles.label}>{S.intake.label}</span>
        <span className={styles.meter}><i /></span>
        {[62, 78, 54].map((w, i) => (
          <span key={i} className={styles.q}>
            <i style={{ width: `${w}%` }} />
            <span className={styles.opts}><b data-on={i !== 1 || undefined} /><b data-on={i === 1 || undefined} /></span>
          </span>
        ))}
      </div>
      <span className={styles.gIntake} data-depth="-0.6"><Glyph name="form" tone="mist" size={50} /></span>
      <Chip icon="lock" title={S.intake.chip.title} meta={S.intake.chip.meta} className={styles.cBR} />
    </>
  );
}

function Photo({ p, fog = "bottom" }: { p: { src: string; w: number; h: number; pos: string; alt: string }; fog?: "bottom" | "edges" }) {
  return (
    <FogImage src={p.src} alt="" width={p.w} height={p.h} position={p.pos} fog={fog}
      sizes="(min-width: 1024px) 440px, (min-width: 768px) 50vw, 90vw" className={styles.photo} />
  );
}

function Time() {
  const S = useContext(SceneData);
  return (
    <>
      <Photo p={S.time.photo} />
      <span className={`${styles.chip} ${styles.stackChip} glass ${styles.onPhoto} ${styles.cBottom}`} data-depth="-1" data-rise>
        <span className={styles.chipRow}>
          <span className={styles.chipIco}><Ico name="calendar" /></span>
          <span className={styles.chipText}><strong>{S.time.chip.title}</strong><small>{S.time.chip.meta}</small></span>
        </span>
        <span className={styles.pills}>{S.time.pills.map((p, i) => <span key={p} data-on={i === 0 || undefined}>{p}</span>)}</span>
      </span>
    </>
  );
}

function WhatsApp() {
  const S = useContext(SceneData);
  const w = S.whatsapp;
  return (
    <>
      <Orb tone="lume" className={styles.oBL} />
      <div className={`${styles.plane} ${styles.chat}`}>
        <span className={styles.chatHead}>
          <span className={styles.avatar}><svg viewBox="0 0 172 148" aria-hidden="true"><path d={MARK_PATH} /></svg></span>
          <span><strong>{w.from}</strong><small>WhatsApp</small></span>
        </span>
        <span className={styles.bubble} data-rise>
          {w.message}
          <small>{w.time}<svg viewBox="0 0 20 12" aria-hidden="true"><path d="m1 6.5 3.2 3.2L11 2.8M8.6 9.2l.5.5L16 2.8" /></svg></small>
        </span>
      </div>
      <span className={styles.gChat} data-depth="-0.6"><Glyph name="chat" tone="lume" size={48} /></span>
    </>
  );
}

/* ---- Ring scenes (pay, doctor, plan, ongoing) ------------------------------------------------
   The site's ring element (as in "Your plan, in your pocket"): three frosted rings with hairline
   light edges around a core, a line of text along the outer ring, small glass satellites on it, and
   one glass note floating off it with the step's detail. */
function Rings({ arc, children, orbit, className }: { arc: string; children: React.ReactNode; orbit?: React.ReactNode; className?: string }) {
  const id = `ra${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <span className={[styles.rings, className].filter(Boolean).join(" ")}>
      <span className={styles.r3} /><span className={styles.r2} /><span className={styles.r1} />
      <svg className={styles.arcText} viewBox="0 0 200 200">
        <defs><path id={id} d="M30 100a70 70 0 0 1 140 0" /></defs>
        <text><textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{arc}</textPath></text>
      </svg>
      {orbit}
      <span className={styles.core}>{children}</span>
    </span>
  );
}

/** A small glass disc sitting on the outer ring at an angle (degrees, 0 = right, clockwise). */
const Sat = ({ at, children, k = 0 }: { at: number; children: React.ReactNode; k?: number }) => {
  const a = (at * Math.PI) / 180;
  return (
    <span className={styles.sat} style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%`, "--k": k } as React.CSSProperties} data-rise>
      {children}
    </span>
  );
};

function Note({ glyph, tone = "lume", title, badge, text, live, children, className }: {
  glyph: GlyphName; tone?: "lume" | "dawn" | "mist" | "sun"; title: string; badge?: string; text?: string; live?: boolean; children?: React.ReactNode; className?: string;
}) {
  return (
    <span className={[styles.note, className].filter(Boolean).join(" ")} data-depth="-1" data-rise>
      <span className={styles.noteHead}>
        <Glyph name={glyph} tone={tone} size={30} draw={false} />
        <b>{title}</b>
        {badge && <span className={styles.badge}><i />{badge}</span>}
      </span>
      {text && <span className={styles.noteText}>{live && <i className={styles.live} />}{text}</span>}
      {children}
    </span>
  );
}

function Pay() {
  const S = useContext(SceneData);
  return (
    <>
      <Orb tone="sun" className={styles.oBR} />
      <Rings arc={S.pay.label} orbit={<><Sat at={-35}><Ico name="pay" /></Sat><Sat at={200} k={1}><Ico name="lock" /></Sat></>}>
        <span className={styles.corePrice}>{S.pay.price}</span>
      </Rings>
      <Note glyph="check" title={S.pay.chip.title} text={S.pay.chip.meta} />
    </>
  );
}

function Doctor() {
  const S = useContext(SceneData);
  const d = S.doctor;
  return (
    <>
      <Orb tone="lume" className={styles.oTR} />
      <Rings arc="video or audio · your choice"
        orbit={<><Sat at={-30}><Ico name="video" /></Sat><Sat at={210} k={1}><Ico name="phone" /></Sat></>}>
        <span className={styles.pulse} aria-hidden="true"><i /><i /></span>
        <Glyph name="doctor" tone="lume" size={64} draw={false} />
      </Rings>
      <Note glyph="video" title={d.chip.title} text={d.chip.meta} live badge="Private" />
    </>
  );
}

function Plan() {
  const S = useContext(SceneData);
  const p = S.plan;
  const trio = (p.trio ?? ["doctor", "chat", "leaf"]) as GlyphName[];
  return (
    <>
      <Orb tone="sage" className={styles.oTC} />
      <Rings arc={p.chip.meta} orbit={<>{trio.map((g, i) => (
        <Sat key={g} at={[-150, -30, 150][i]} k={i}><Glyph name={g} tone={(["lume", "mist", "dawn"] as const)[i]} size={40} draw={false} /></Sat>
      ))}</>}>
        <span className={styles.coreMark}><svg viewBox="0 0 172 148" aria-hidden="true"><path d={MARK_PATH} /></svg></span>
      </Rings>
      <Note glyph="plan" title={p.chip.title} badge="Ready">
        <span className={styles.pills}>{p.pills.map((x) => <span key={x}>{x}</span>)}</span>
      </Note>
    </>
  );
}

// Sessions around the outer ring, clockwise from lower left (clear of the note): three done, one
// now, one to come. The done line runs from the first to the current one (180°).
const SESS = [150, 210, 270, 330, 20];
function Ongoing() {
  const S = useContext(SceneData);
  const o = S.ongoing;
  return (
    <>
      <Orb tone="sun" className={styles.oBR} />
      <Rings arc={o.label} orbit={
        <>
          <svg className={styles.sessRing} viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="50" className={styles.sessGhost} />
            <circle cx="50" cy="50" r="50" pathLength={360} className={styles.sessDone} />
          </svg>
          {SESS.map((a, i) => (
            <span key={a} className={styles.sess} data-state={i < 3 ? "done" : i === 3 ? "now" : undefined}
              style={{ left: `${50 + 50 * Math.cos((a * Math.PI) / 180)}%`, top: `${50 + 50 * Math.sin((a * Math.PI) / 180)}%`, "--k": i } as React.CSSProperties}>
              {i < 3 && <Ico name="check" />}
            </span>
          ))}
        </>
      }>
        <Glyph name={(o.icon ?? "growth") as GlyphName} tone="dawn" size={60} draw={false} />
      </Rings>
      <Note glyph={(o.chipIcon ?? "calendar") as GlyphName} tone="dawn" title={o.chip.title} text={o.chip.meta} badge={o.tag} />
    </>
  );
}

const SCENES: Record<SceneKind, () => React.ReactNode> = {
  otp: Otp, intake: Intake, pay: Pay, time: Time, whatsapp: WhatsApp, doctor: Doctor, plan: Plan, ongoing: Ongoing,
};

const TINT: Record<SceneKind, string> = {
  otp: "lume", intake: "sage", pay: "sun", time: "photo", whatsapp: "sky", doctor: "sky", plan: "lume", ongoing: "sun",
};

export function Scene({ kind, className }: { kind: SceneKind; className?: string }) {
  const Body = SCENES[kind];
  return (
    <div className={[styles.scene, className].filter(Boolean).join(" ")} data-tint={TINT[kind]} data-kind={kind} aria-hidden="true">
      <Body />
    </div>
  );
}
