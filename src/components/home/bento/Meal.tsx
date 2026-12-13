// The nutrition tile's object: a man photographs his thali, cut out against the tile's dark
// gradient in the corner. On hover (on touch, once in view) the planned meal drops in as glass
// cards that settle behind him. Values are illustrative; the caption says so.
import Image from "next/image";
import s from "./Meal.module.css";

type Item = { name: string; kcal: string; tag: string };

export function Meal({ items, caption, stays, staysWord }: { items: readonly Item[]; caption: string; stays: readonly string[]; staysWord: string }) {
  return (
    <>
      <p className={s.stays}>
        {stays.map((w) => (<span key={w}>{w} <em>{staysWord}</em></span>))}
      </p>
      <ul className={s.pops} aria-label="A planned meal">
        {items.map((x, k) => (
          <li key={x.name} className={s.pop} style={{ "--k": k } as React.CSSProperties}>
            <span><b>{x.name}</b><small>{x.kcal}</small></span>
            <em>{x.tag}</em>
          </li>
        ))}
      </ul>
      <span className={s.glow} aria-hidden="true" />
      <Image src="/photos/bento/meal-phone.webp" alt="" width={1000} height={1048} className={s.photo}
        sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 90vw" />
      <p className={s.caption}>{caption}</p>
    </>
  );
}
