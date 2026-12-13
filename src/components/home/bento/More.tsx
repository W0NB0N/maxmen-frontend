// More bento objects for the program pages, in the same language as Objects.tsx: frosted planes
// with a hairline light edge, reading the tile's --on (0 at rest, 1 on hover, focus or touch in view).
// Progress counts routines, never health numbers or outcomes.
import Image from "next/image";
import s from "./More.module.css";

/* ---- Tonight's wind-down on a pre-blurred photo: each step ticks off in turn as the tile comes
   alive, and the line between them fills. Routines only, never health numbers or outcomes. ---- */
type Step = { time: string; label: string };
export function Routine({ title, meta, steps, foot }: { title: string; meta: string; steps: readonly Step[]; foot: string }) {
  return (
    <div className={s.routine} aria-hidden="true">
      <div className={s.rHead}>
        <span className={s.moon}><svg viewBox="0 0 24 24"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z" /></svg></span>
        <span><strong>{title}</strong><small>{meta}</small></span>
      </div>
      <ol className={s.steps}>
        {steps.map((x, k) => (
          <li key={x.label} style={{ "--k": k } as React.CSSProperties}>
            <span className={s.tick}><svg viewBox="0 0 20 20"><path d="M5.5 10.5l3 3 6-7" /></svg></span>
            <span className={s.sLabel}>{x.label}</span>
            <small>{x.time}</small>
          </li>
        ))}
      </ol>
      <p className={s.pFoot}><i />{foot}</p>
    </div>
  );
}

/* ---- Medication, set aside: an untouched strip and a capped syringe, and its switch off ------- */
export function Medication({ title, meta, tag }: { title: string; meta: string; tag: string }) {
  return (
    <div className={s.med} aria-hidden="true">
      <div className={s.medArt}>
        <svg viewBox="0 0 280 120">
          <defs>
            <linearGradient id="med-foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FBFDFD" /><stop offset="1" stopColor="#D3DCDD" /></linearGradient>
            <linearGradient id="med-cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0.5" stopColor="#2E8C84" /><stop offset="0.5" stopColor="#FFFFFF" /></linearGradient>
            <linearGradient id="med-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="1" stopColor="#E4ECEC" stopOpacity="0.9" /></linearGradient>
          </defs>
          {/* A blister strip, every capsule still in it */}
          <g transform="translate(22 14) rotate(-7 64 41)"><g className={s.strip}>
            <rect x="0" y="0" width="128" height="82" rx="12" fill="url(#med-foil)" stroke="rgba(14,42,45,0.12)" />
            {[0, 1].map((row) => [0, 1, 2, 3].map((col) => (
              <g key={`${row}${col}`} transform={`translate(${16 + col * 27} ${12 + row * 32})`}>
                <rect x="-3" y="-2" width="20" height="30" rx="10" fill="rgba(255,255,255,0.6)" stroke="rgba(14,42,45,0.1)" />
                <rect x="0" y="1" width="14" height="24" rx="7" fill="url(#med-cap)" stroke="rgba(14,42,45,0.16)" strokeWidth="0.8" />
              </g>
            )))}
          </g></g>
          {/* A syringe, capped */}
          <g transform="translate(128 92) rotate(-20)"><g className={s.syringe}>
            <rect x="0" y="0" width="22" height="9" rx="2" fill="#0E2A2D" opacity="0.85" />
            <rect x="22" y="2.5" width="16" height="4" fill="#9AA9AA" />
            <rect x="38" y="-6" width="5" height="21" rx="2" fill="#C9D3D4" />
            <rect x="43" y="-3" width="74" height="15" rx="4" fill="url(#med-glass)" stroke="rgba(14,42,45,0.22)" />
            <rect x="72" y="0" width="43" height="9" rx="2" fill="rgba(142,230,207,0.55)" />
            {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${54 + k * 10} -3v5`} stroke="rgba(14,42,45,0.35)" strokeWidth="1" />)}
            <rect x="117" y="0" width="8" height="9" rx="1.5" fill="#C9D3D4" />
            <rect x="125" y="1.5" width="26" height="6" rx="3" fill="#E2E9E9" stroke="rgba(14,42,45,0.18)" />
          </g></g>
        </svg>
        <span className={s.medTag}><svg viewBox="0 0 20 20"><path d="M5.5 10.5l3 3 6-7" /></svg>{tag}</span>
      </div>
      <div className={s.medRow}><span><strong>{title}</strong><small>{meta}</small></span><i className={s.toggle} /></div>
    </div>
  );
}

/* ---- A photograph filling the tile, with small glass chips at the top ---------------------- */
export function PhotoFill({ src, width, height, position, chips }: { src: string; width: number; height: number; position: string; chips?: readonly { icon: "check" | "update"; text: string }[] }) {
  return (
    <>
      <Image src={src} alt="" width={width} height={height} sizes="(min-width: 1024px) 40vw, 100vw" className={s.photo} style={{ objectPosition: position }} />
      <span className={s.shade} aria-hidden="true" />
      {chips && (
        <span className={s.chips} aria-hidden="true">
          {chips.map((c, i) => (
            <span key={c.text} className={s.chip} style={{ "--k": i } as React.CSSProperties}>
              <i>{c.icon === "check"
                ? <svg viewBox="0 0 20 20"><path d="M5.5 10.5l3 3 6-7" /></svg>
                : <svg viewBox="0 0 20 20"><path d="M15.5 8a6 6 0 1 0 .4 4.2M15.8 3.6V8h-4.4" /></svg>}</i>
              {c.text}
            </span>
          ))}
        </span>
      )}
    </>
  );
}
