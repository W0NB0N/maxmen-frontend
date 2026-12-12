// One illustrated station of the lifeline. Composed from the site's illustration language: a soft
// orb of light, a frosted glass plane with a hairline light edge (top-left light), fine grain and a
// 1.5 px line drawing (<Glyph>), plus a small UI chip. The stations shown are all illustrated
// (no photographs).
// Decorative: the station's own title and text carry the meaning, so the scene is aria-hidden.
// [data-depth] layers drift at their own rate while the track moves (set by Lifeline.tsx).
import { FogImage } from "@/components/atmosphere/FogImage";
import { Glyph, SolidIcon, type GlyphName } from "@/components/atmosphere/Glyph";
import { MARK_PATH } from "@/components/brand/paths";
import { createContext, useContext } from "react";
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

function Pay() {
  const S = useContext(SceneData);
  return (
    <>
      <Orb tone="sun" className={styles.oBR} />
      <div className={`${styles.plane} ${styles.card}`}>
        <span className={styles.label}>{S.pay.label}</span>
        <span className={styles.price}>{S.pay.price}</span>
        <span className={styles.rule} />
        <span className={styles.bars}><i style={{ width: "58%" }} /><i style={{ width: "36%" }} /></span>
      </div>
      <span className={styles.gPay} data-depth="-0.6"><Glyph name="pay" tone="dawn" size={52} /></span>
      <Chip icon="check" title={S.pay.chip.title} meta={S.pay.chip.meta} className={styles.cBL} />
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

function Doctor() {
  const S = useContext(SceneData);
  const d = S.doctor;
  return (
    <>
      <Orb tone="lume" className={styles.oTR} />
      {/* A call window drawn in the site's glass: the doctor's tile with rings of voice, your own
          view in the corner, the controls underneath. */}
      <div className={`${styles.plane} ${styles.call}`}>
        <span className={styles.callSelf} aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7" /><path d="M7 38c1-9 6.5-13.5 13-13.5S32 29 33 38Z" /></svg></span>
        <span className={styles.callWho}>
          <span className={styles.callRings}><i /><i /></span>
          <Glyph name="doctor" tone="lume" size={72} />
        </span>
        <span className={styles.callWave}>{[3, 6, 10, 6, 8, 4, 7, 3].map((h, i) => <i key={i} style={{ "--h": h, "--k": i } as React.CSSProperties} />)}</span>
        <span className={styles.callBar} data-rise>
          <i><Ico name="phone" /></i><i><Ico name="video" /></i><i data-hangup><svg viewBox="0 0 24 24" className={styles.ico} aria-hidden="true"><path d="M5 14.5c4-3.6 10-3.6 14 0l-1.8 2.2-3-1.4v-2.1a8 8 0 0 0-4.4 0v2.1l-3 1.4Z" /></svg></i>
        </span>
      </div>
      <Chip icon="video" title={d.chip.title} meta={d.chip.meta} live className={styles.cTopOut} />
    </>
  );
}

function Plan() {
  const S = useContext(SceneData);
  const p = S.plan;
  return (
    <>
      <Orb tone="sage" className={styles.oTC} />
      {/* Three experts, each with one unbroken thread down into the one plan. */}
      <svg className={styles.threads} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength={1} d="M20 24 C 20 42, 32 40, 32 56" />
        <path pathLength={1} d="M50 24 L 50 56" />
        <path pathLength={1} d="M80 24 C 80 42, 68 40, 68 56" />
      </svg>
      <span className={styles.trio} data-depth="-0.5">
        {(p.trio ?? ["doctor", "chat", "leaf"]).map((g, i) => (
          <Glyph key={g} name={g as GlyphName} tone={(["lume", "mist", "dawn"] as const)[i]} size={46} />
        ))}
      </span>
      <div className={`${styles.plane} ${styles.planCard}`} data-rise>
        <span className={styles.joins} aria-hidden="true"><i /><i /><i /></span>
        <span className={styles.planHead}><Ico name="plan" /><span><strong>{p.chip.title}</strong><small>{p.chip.meta}</small></span></span>
        <span className={styles.pills}>{p.pills.map((x) => <span key={x}>{x}</span>)}</span>
      </div>
    </>
  );
}

// Session points along the climb (x 0..100, y 0..40, lower y is higher).
const STEPS: [number, number][] = [[5, 34], [27, 29], [49, 22], [71, 15], [90, 7]];
const PATH = STEPS.reduce((d, [x, y], i) => {
  if (i === 0) return `M${x},${y}`;
  const [px, py] = STEPS[i - 1], mx = (px + x) / 2;
  return `${d} C${mx},${py} ${mx},${y} ${x},${y}`;
}, "");

function Ongoing() {
  const S = useContext(SceneData);
  const o = S.ongoing;
  return (
    <>
      <Orb tone="sun" className={styles.oBR} />
      {/* Sessions as a path that climbs: the ones done are ticked, the current one glows, and the
          plan adjusts there. No numbers or outcomes: nothing here is a promise. */}
      <div className={`${styles.plane} ${styles.progress}`}>
        <span className={styles.label}>{o.label}</span>
        <span className={styles.path}>
          <svg className={styles.pathLine} viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.pathGhost} d={PATH} />
            <path className={styles.pathDone} d={PATH} />
          </svg>
          {STEPS.map(([x, y], i) => (
            <span key={i} className={styles.step} style={{ left: `${x}%`, top: `${(y / 40) * 100}%`, "--k": i } as React.CSSProperties}
              data-state={i < 3 ? "done" : i === 3 ? "now" : undefined}>
              {i < 3 && <Ico name="check" />}
            </span>
          ))}
          <span className={styles.tag} style={{ left: `${STEPS[3][0]}%`, top: `${(STEPS[3][1] / 40) * 100}%` }}>
            {o.tag}
          </span>
        </span>
      </div>
      <span className={styles.gOngoing} data-depth="-0.6"><Glyph name={(o.icon ?? "growth") as GlyphName} tone="dawn" size={50} /></span>
      <Chip icon={(o.chipIcon ?? "calendar") as GlyphName} title={o.chip.title} meta={o.chip.meta} className={styles.cBL} />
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
