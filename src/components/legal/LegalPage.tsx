// One layout for every legal page (terms, privacy, refunds...). Server-rendered and fully readable
// without JavaScript. A Bone header in a light field with the accent heading, the version line and an
// "In short" card, then the full text with a sticky contents list on desktop (a collapsible one on
// phones) and links to the other policies at the end. Copy lives in content/legal.
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Field } from "@/components/atmosphere/Field";
import { Icon } from "@/components/ui/Icon";
import { legalLinks, legalVersion, type LegalDoc } from "@/content/legal";
import type { LegalBlock } from "@/content/legal/types";
import styles from "./LegalPage.module.css";

/** Renders **bold** and [text](href) inside a string. */
function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={m.index}>{m[1]}</strong>);
    } else {
      const [label, href] = [m[2], m[3]];
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} href={href}>{label}</Link>
        ) : href.startsWith("http") ? (
          <a key={m.index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        ) : (
          <a key={m.index} href={href}>{label}</a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{rich(block)}</p>;
  if ("sub" in block) return <h3 className={styles.sub}>{block.sub}</h3>;
  if ("note" in block) return <p className={styles.note}>{rich(block.note)}</p>;
  if ("list" in block) {
    const items = block.list.map((t, i) => <li key={i}>{rich(t)}</li>);
    return block.ordered ? <ol className={styles.ol}>{items}</ol> : <ul className={styles.ul}>{items}</ul>;
  }
  if ("facts" in block) {
    return (
      <dl className={styles.facts}>
        {block.facts.map(([k, v]) => (
          <div key={k} className={styles.fact}>
            <dt>{k}</dt>
            <dd>{rich(v)}</dd>
          </div>
        ))}
      </dl>
    );
  }
  const t = block.table;
  return (
    <div className={styles.tableWrap} role="region" aria-label={t.caption} tabIndex={0}>
      <table className={styles.table}>
        <caption className="sr-only">{t.caption}</caption>
        <thead>
          <tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i}>{r.map((cell, j) => (j === 0 ? <th key={j} scope="row">{rich(cell)}</th> : <td key={j}>{rich(cell)}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  // Number the clauses unless the document numbers its own (the consent form does).
  const numbered = doc.sections.length > 3 && !doc.sections.some((s) => /^\d/.test(s.title));
  const heading = (title: string, i: number) => (numbered ? `${i + 1}. ${title}` : title);
  const hasToc = doc.sections.length > 2;
  const others = legalLinks.filter((d) => d.href !== doc.href);
  const toc = (
    <ol role="list" className={styles.tocList}>
      {doc.sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{heading(s.title, i)}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <article className={styles.page} aria-labelledby="legal-title">
      <header className={styles.head}>
        <Field tone="bone" />
        <div className={`container ${styles.headInner}`}>
          <p className="eyebrow" data-reveal="soft">Legal</p>
          <h1 id="legal-title" className={`heading ${styles.title}`} data-reveal style={{ "--i": 1 } as CSSProperties}>
            {doc.title.before} <em>{doc.title.em}</em>
            {doc.title.after ? ` ${doc.title.after}` : null}
          </h1>
          <p className={`lead ${styles.intro}`} data-reveal style={{ "--i": 2 } as CSSProperties}>{doc.intro}</p>
          <p className={styles.meta} data-reveal="soft" style={{ "--i": 3 } as CSSProperties}>
            Version {legalVersion.version} · Effective {legalVersion.effective}
          </p>

          {doc.summary && (
            <section className={styles.summary} aria-labelledby="legal-short" data-reveal style={{ "--i": 4 } as CSSProperties}>
              <h2 id="legal-short" className={styles.summaryTitle}>In <em className="accent">short</em></h2>
              <ul role="list">
                {doc.summary.map((s, i) => (
                  <li key={i}>
                    <span className={styles.tick} aria-hidden="true"><Icon name="check" size={14} /></span>
                    <span>{rich(s)}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.summaryNote}>This summary helps you find your way. The full text below is what applies.</p>
            </section>
          )}
        </div>
      </header>

      <div className={`container ${styles.body}`} data-toc={hasToc || undefined}>
        {hasToc && (
          <>
            <nav className={styles.toc} aria-label="On this page">
              <p className={styles.tocTitle}>On this page</p>
              {toc}
            </nav>
            <details className={styles.tocMobile}>
              <summary>On this page</summary>
              <nav aria-label="On this page">{toc}</nav>
            </details>
          </>
        )}

        <div className={styles.content}>
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className={styles.section} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`} className={styles.h2}>{heading(s.title, i)}</h2>
              {s.blocks.map((b, j) => <Block key={j} block={b} />)}
            </section>
          ))}

          <aside className={styles.others} aria-labelledby="legal-others">
            <h2 id="legal-others" className={styles.othersTitle}>Other policies</h2>
            <ul role="list">
              {others.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className={styles.otherLink}>
                    <span>{d.label}</span>
                    <Icon name="arrowRight" size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </article>
  );
}
