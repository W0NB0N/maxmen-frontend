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
