"use client";
// The rendered objects of the bento, drawn in the site's illustration language: orbs of light,
// frosted planes with a hairline light edge from the top left, grain. Each object reads the tile's
// --on (0 at rest, 1 on hover / focus / touch-in-view) so its "alive" state is plain CSS.
// Never outcomes, numbers about health or condition names.
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { MARK_PATH } from "@/components/brand/paths";
import { fitsLife } from "@/content/site";
import { bento } from "@/content/bento";
import s from "../FitsLife.module.css";

/* ---- Call timer: ticks only while the phone is on screen (1 Hz, paused off screen). ---- */
function CallTimer() {
  const ref = useRef<HTMLSpanElement>(null);
  const [t, setT] = useState(12 * 60 + 4);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = window.setInterval(() => setT((v) => v + 1), 1000);
    });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(id); };
  }, []);
  const m = Math.floor(t / 60), sec = String(t % 60).padStart(2, "0");
  return <span ref={ref} className={`${s.callTime} tabular`}><i />{m}:{sec}</span>;
}

/* ---- 1 · Phone mid-call, on a frosted plane over a Lume orb ---------------------------- */
export function Phone({ caller = bento.call.caller, chip = bento.call.chip }: { caller?: string; chip?: string }) {
  return (
    <div className={s.phoneStage} aria-hidden="true">
      <span className={s.phonePlane} />
      <div className={s.device}>
        <span className={`${s.btn} ${s.action}`} />
        <span className={`${s.btn} ${s.volUp}`} />
        <span className={`${s.btn} ${s.volDown}`} />
        <span className={`${s.btn} ${s.power}`} />
        <div className={s.bezel}>
          <div className={s.screen}>
            <Image src="/photos/portrait-45.jpg" alt="" width={1024} height={1536} sizes="280px" className={s.feed} />
            <span className={s.feedShade} />
            <span className={s.island} />
            <div className={s.callTop}>
              <span className={s.callName}>{caller}</span>
              <CallTimer />
            </div>
            <span className={s.selfView} />
            <div className={s.callBar}>
              <span><svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Z" /><path d="M18.5 11.5a6.5 6.5 0 0 1-13 0M12 18v3" /></svg></span>
              <span><svg viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="12" height="11" rx="3" /><path d="m15.5 10.5 5-3v9l-5-3" /></svg></span>
              <span><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 16 0v3a2 2 0 0 1-2 2h-1v-6h3M4 15a2 2 0 0 0 2 2h1v-6H4" /></svg></span>
              <span className={s.end}><svg viewBox="0 0 24 24"><path d="M3.5 13.5c4.7-4.2 12.3-4.2 17 0l-1.8 2.3a1 1 0 0 1-1.3.2l-2.2-1.4a1 1 0 0 1-.4-1v-1.5a11 11 0 0 0-5.6 0v1.5a1 1 0 0 1-.4 1L6.6 16a1 1 0 0 1-1.3-.2z" /></svg></span>
            </div>
            <span className={s.homeBar} />
            <span className={s.glare} />
          </div>
        </div>
      </div>
      <span className={s.callChip}><i />{chip}</span>
    </div>
  );
}

/* ---- 2 · The plain box: isometric, matte board, the lid lifts and lets out a little light ---- */
const C = 0.866, CX = 182, CY = 122;
type P3 = [number, number, number];
const pt = ([x, y, z]: P3) => `${((x - y) * C + CX).toFixed(1)},${((x + y) * 0.5 - z + CY).toFixed(1)}`;
const poly = (...q: P3[]) => q.map(pt).join(" ");
const W = 232, D = 168, HB = 76, E = 4, L0 = 56, L1 = 84;

export function PlainBox() {
  const id = useId().replace(/:/g, "");
  const g = (n: string) => `${id}${n}`;
  return (
    <div className={s.boxStage} aria-hidden="true">
      <svg viewBox="0 0 430 380" className={s.boxSvg}>
        <defs>
          <filter id={g("blur")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12" /></filter>
          <filter id={g("glow")} x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="16" /></filter>
          <linearGradient id={g("top")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" /><stop offset=".55" stopColor="#FAF6F0" /><stop offset="1" stopColor="#EFE7DC" />
          </linearGradient>
          <linearGradient id={g("left")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3ECE3" /><stop offset="1" stopColor="#E4D8CA" />
          </linearGradient>
          <linearGradient id={g("right")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#D9CABA" /><stop offset="1" stopColor="#C8B6A3" />
          </linearGradient>
          <linearGradient id={g("band")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5A4632" stopOpacity=".28" /><stop offset="1" stopColor="#5A4632" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={g("light")} cx=".5" cy=".55" r=".6">
            <stop offset="0" stopColor="#FFFFFF" /><stop offset=".5" stopColor="#EAF9F3" /><stop offset="1" stopColor="#BDEFDF" />
          </radialGradient>
        </defs>

        {/* Ground shadow, cast down and right (light from the top left) */}
        <polygon className={s.boxShadow} points={poly([16, 26, -18], [W + 36, 26, -18], [W + 36, D + 30, -18], [16, D + 30, -18])} fill="#6B4A2B" opacity=".34" filter={`url(#${g("blur")})`} />

        {/* Base */}
        <polygon points={poly([0, D, 0], [W, D, 0], [W, D, HB], [0, D, HB])} fill={`url(#${g("left")})`} />
        <polygon points={poly([W, 0, 0], [W, D, 0], [W, D, HB], [W, 0, HB])} fill={`url(#${g("right")})`} />
        <polyline points={poly([W, D, 0], [W, D, HB])} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" />
        {/* The lid's shadow on the base: fades as the lid lifts */}
        <g className={s.lidShade}>
          <polygon points={poly([0, D, L0 - 16], [W, D, L0 - 16], [W, D, L0], [0, D, L0])} fill={`url(#${g("band")})`} />
          <polygon points={poly([W, 0, L0 - 16], [W, D, L0 - 16], [W, D, L0], [W, 0, L0])} fill={`url(#${g("band")})`} />
        </g>

        {/* The light inside: a pale glow that only shows when the lid lifts */}
        <g className={s.boxLight}>
          <polygon points={poly([0, 0, HB], [W, 0, HB], [W, D, HB], [0, D, HB])} fill={`url(#${g("light")})`} />
          <ellipse cx={CX + (W - D) * C * 0.5} cy={CY + (W + D) * 0.25 - HB - 6} rx="150" ry="46" fill="#E4FAF2" opacity=".9" filter={`url(#${g("glow")})`} />
        </g>

        {/* Lid */}
        <g className={s.lid}>
          <polygon points={poly([-E, D + E, L0], [W + E, D + E, L0], [W + E, D + E, L1], [-E, D + E, L1])} fill={`url(#${g("left")})`} />
          <polygon points={poly([W + E, -E, L0], [W + E, D + E, L0], [W + E, D + E, L1], [W + E, -E, L1])} fill={`url(#${g("right")})`} />
          <polygon points={poly([-E, -E, L1], [W + E, -E, L1], [W + E, D + E, L1], [-E, D + E, L1])} fill={`url(#${g("top")})`} />
          {/* hairline light edges: top-left */}
          <polyline points={poly([-E, D + E, L1], [-E, -E, L1], [W + E, -E, L1])} fill="none" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
          <polyline points={poly([-E, D + E, L1], [W + E, D + E, L1], [W + E, -E, L1])} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1" strokeLinejoin="round" />
          <polyline points={poly([W + E, D + E, L0], [W + E, D + E, L1])} fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1" />
          <polyline points={poly([-E, D + E, L0], [W + E, D + E, L0], [W + E, -E, L0])} fill="none" stroke="#7A6450" strokeOpacity=".22" strokeWidth="1" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

/* ---- 3 · Week strip: the check-in dot slides from Friday to Wednesday -------------------- */
export function WeekCalendar({ after, to }: { after?: string; to?: number }) {
  const c = { ...bento.calendar, ...(after ? { after } : {}), ...(to !== undefined ? { to } : {}) };
  return (
    <div className={s.calendar} aria-hidden="true">
      <div className={s.calHead}>
        <strong>{fitsLife.month}</strong>
        <span className={s.calNav}>
          <svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6" /></svg>
          <svg viewBox="0 0 24 24"><path d="m10 6 6 6-6 6" /></svg>
        </span>
      </div>
      <div className={s.week} style={{ "--from": c.from, "--to": c.to } as React.CSSProperties}>
        <span className={s.slot} />
        {c.week.map((day, i) => (
          <span key={day.n} className={s.day} data-from={i === c.from || undefined} data-to={i === c.to || undefined}>
            <b>{day.d}</b>
            <span>{day.n}</span>
          </span>
        ))}
        <span className={s.dotRail}><i className={s.dot} /></span>
      </div>
      <p className={s.calNote}>
        <i />
        <span className={s.swap}>
          <span className={s.before}>{c.before}</span>
          <span className={s.after}>{c.after}</span>
        </span>
      </p>
    </div>
  );
}

/* ---- 4 · Quiet notifications --------------------------------------------------------- */
function Note({ when, text, className }: { when: string; text: string; className: string }) {
  return (
    <div className={`${s.note} ${className}`}>
      <span className={s.noteIcon}><svg viewBox="0 0 172 148"><path d={MARK_PATH} /></svg></span>
      <span className={s.noteBody}>
        <span className={s.noteHead}><b>maxmen</b><small>{when}</small></span>
        <span className={s.noteText}>{text}</span>
      </span>
    </div>
  );
}
export function Notifications() {
  const n = bento.notify;
  return (
    <div className={s.notes} aria-hidden="true">
      <Note {...n.older} className={s.older} />
      <Note {...n.newer} className={s.newer} />
    </div>
  );
}

/* ---- 5 · Care-team chat: plays like iMessage; on hover the team types a reply ------------- */
type Msg = { from: string; text: string };
export function Chat({ messages = fitsLife.chat, reply = bento.chat.reply }: { messages?: readonly Msg[]; reply?: string }) {
  return (
    <div className={s.chat} aria-hidden="true">
      <div className={s.chatHead}>
        <span className={s.chatAvatar}><svg viewBox="0 0 172 148"><path d={MARK_PATH} /></svg></span>
        <span className={s.chatWho}><b>{bento.chat.team}</b><small>{bento.chat.roles}</small></span>
        <span className={s.chatLive}><i />Private</span>
      </div>
      <div className={s.thread}>
        <span className={s.stamp}>Today 9:41</span>
        {messages.map((m, i) => (
          <p key={i} className={s.msg} data-from={m.from} style={{ "--d": `${0.45 + i * 1.1}s` } as React.CSSProperties}>{m.text}</p>
        ))}
        <span className={s.replySlot}>
          <span className={s.typing}><i /><i /><i /></span>
          <p className={`${s.msg} ${s.reply}`} data-from="team">{reply}</p>
        </span>
      </div>
      <div className={s.composer}>
        <span className={s.plus}><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" /></svg></span>
        <span className={s.inputPill}>Message</span>
      </div>
    </div>
  );
}

/* ---- 6 · Video or audio: a real two-way switch (the one interactive control here) ---------- */
/** A placeholder person: frosted glass disc with a soft silhouette (no real face). */
function GlassUser({ className }: { className?: string }) {
  return (
    <span className={`${s.gUser} ${className ?? ""}`}>
      <svg viewBox="0 0 24 24"><circle cx="12" cy="9.2" r="4" /><path d="M4.6 21.4c.8-4.2 3.8-6.6 7.4-6.6s6.6 2.4 7.4 6.6Z" /></svg>
    </span>
  );
}

const MicIcon = () => <svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Z" /><path d="M18.5 11.5a6.5 6.5 0 0 1-13 0M12 18v3" /></svg>;
const CamIcon = () => <svg viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="12" height="11" rx="3" /><path d="m15.5 10.5 5-3v9l-5-3" /></svg>;
const SpeakerIcon = () => <svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" /><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /></svg>;
const EndIcon = () => <svg viewBox="0 0 24 24"><path d="M3.5 13.5c4.7-4.2 12.3-4.2 17 0l-1.8 2.3a1 1 0 0 1-1.3.2l-2.2-1.4a1 1 0 0 1-.4-1v-1.5a11 11 0 0 0-5.6 0v1.5a1 1 0 0 1-.4 1L6.6 16a1 1 0 0 1-1.3-.2z" /></svg>;

export function CallMode() {
  const [mode, setMode] = useState<"Video" | "Audio">("Video");
  return (
    <div className={s.mode}>
      {/* Video: a call on a laptop. Audio: a call on a phone, rings of sound and a waveform. The
          people are frosted glass placeholders, never a real face. The switch swaps the devices. */}
      <span className={s.modeArt} aria-hidden="true" data-mode={mode}>
        <span className={s.modePlane} />
        <span className={s.laptop}>
          <span className={s.lapLid}>
            <span className={s.lapScreen}>
              <span className={s.screenGlow} />
              <span className={s.winTag}><i />Video</span>
              <GlassUser className={s.lapUser} />
              <span className={s.selfView}><GlassUser className={s.selfUser} /></span>
              <span className={s.winBar}><i><MicIcon /></i><i><CamIcon /></i><i className={s.winEnd}><EndIcon /></i></span>
            </span>
          </span>
          <span className={s.lapBase} />
        </span>
        <span className={s.handset}>
          <span className={s.hsScreen}>
            <span className={s.screenGlow} />
            <span className={s.hsIsland} />
            <span className={s.winTag}><i />Audio</span>
            <span className={s.voice}>
              <span className={s.rings}><i /><i /></span>
              <GlassUser className={s.voiceUser} />
            </span>
            <span className={s.wave}>{[4, 8, 13, 7, 11, 5, 9].map((h, i) => <i key={i} style={{ "--h": h, "--k": i } as React.CSSProperties} />)}</span>
            <span className={s.winBar}><i><MicIcon /></i><i><SpeakerIcon /></i><i className={s.winEnd}><EndIcon /></i></span>
          </span>
        </span>
      </span>
      <div className={s.seg} role="group" aria-label="Preview a call type" data-mode={mode}>
        <span className={s.segThumb} aria-hidden="true" />
        {bento.mode.options.map((o) => (
          <button key={o} type="button" className={s.segBtn} aria-pressed={mode === o} onClick={() => setMode(o)}>{o}</button>
        ))}
      </div>
    </div>
  );
}
