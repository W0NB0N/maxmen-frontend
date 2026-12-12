import { programs, site } from "@/content/site";
import { programsCopy } from "@/content/sections-a";
import { Field } from "@/components/atmosphere/Field";
import { Glyph } from "@/components/atmosphere/Glyph";
import { BookButton } from "@/components/booking/BookButton";
import { PriceTag } from "@/components/ui/PriceTag";
import { ProgramCard } from "./ProgramCard";
import { ArchEdge } from "@/components/atmosphere/ArchEdge";
import styles from "./Programs.module.css";

// Section 3 · Where would you like to start? Conversion point 1.
// Two tall photographs in mist, each with a frosted panel; the whole card is one button that opens
// booking for that program (the fog lifts, the photo leans in, the panel rises on hover / focus).
// The one primary button in view sits in the "Not sure?" bar. The section rises out of the night
// above through a soft seam.
export function Programs() {
  return (
    <section id="programs" data-curtain className={styles.section} aria-labelledby="programs-title">
      <Field tone="bone" />
      <ArchEdge to="light" />
      <span className={styles.settle} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="programs-title" className={`heading ${styles.title}`} data-reveal>
            {programs.title.before} <em>{programs.title.em}</em>
          </h2>
          <p className={styles.intro} data-reveal="soft" style={{ "--i": 2 } as React.CSSProperties}>{programsCopy.intro}</p>
        </div>

        <div className={styles.grid}>
          {programs.cards.map((c, i) => (
            <ProgramCard key={c.program} card={c} index={i} tint={i === 0 ? "warm" : "cool"} />
          ))}
        </div>

        <div className={`${styles.unsure}`} data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <Glyph name="doctor" tone="lume" size={56} className={styles.unsureGlyph} />
          <p>{programs.unsure}</p>
          <div className={styles.unsureCta}>
            <BookButton priced>{site.cta.label}</BookButton>
            <PriceTag desktopOnly />
          </div>
        </div>
      </div>
    </section>
  );
}
