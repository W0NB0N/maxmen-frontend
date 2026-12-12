// More bento objects for the program pages, in the same language as Objects.tsx: frosted planes
// with a hairline light edge, reading the tile's --on (0 at rest, 1 on hover, focus or touch in view).
// Progress counts routines, never health numbers or outcomes.
import Image from "next/image";
import s from "./More.module.css";

/* ---- A week's progress on a pre-blurred photo: rows fill when the tile comes alive ---------- */
type Row = { label: string; value: string; share: number };
export function Progress({ title, meta, ring, rows, foot }: { title: string; meta: string; ring: string; rows: readonly Row[]; foot: string }) {
  return (
    <div className={s.progress} aria-hidden="true">
      <div className={s.pHead}>
        <span><strong>{title}</strong><small>{meta}</small></span>
        <span className={s.ring}>
          <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" /><circle cx="20" cy="20" r="16" pathLength={1} className={s.ringOn} /></svg>
          <b>{ring}</b>
        </span>
      </div>
      {rows.map((r, i) => (
        <div key={r.label} className={s.pRow}>
          <span className={s.pLabel}><span>{r.label}</span><small>{r.value}</small></span>
          <span className={s.bar}><i style={{ "--w": r.share, "--k": i } as React.CSSProperties} /></span>
        </div>
      ))}
      <p className={s.pFoot}><i />{foot}</p>
    </div>
  );
}

/* ---- Your plan, built with you: everything on, medication off unless you choose ------------ */
export function PlanToggles({ title, meta, items, optional }: { title: string; meta: string; items: readonly string[]; optional: { label: string; meta: string } }) {
  return (
    <div className={s.plan} aria-hidden="true">
      <div className={s.planHead}><strong>{title}</strong><small>{meta}</small></div>
      {items.map((x, i) => (
        <div key={x} className={s.planRow}><span>{x}</span><i className={s.toggle} data-on style={{ "--k": i } as React.CSSProperties} /></div>
      ))}
      <div className={s.planRow} data-optional><span>{optional.label}<small>{optional.meta}</small></span><i className={s.toggle} /></div>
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
