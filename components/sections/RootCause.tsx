import Link from "next/link";
import { FIELD_NOTES } from "@/lib/field-notes";
import { symptomBySlug } from "@/lib/symptoms";
import { SOURCE_PHRASE } from "@/lib/shares";
import { ShareBars } from "@/components/content/ShareBars";
import { Icon } from "@/components/ui/Icon";
import styles from "./RootCause.module.css";

/* TO ADD A CHART: add a symptom slug. Its field note needs cause shares
   (`repaired` in lib/field-notes.ts), or the build stops here. */
const SLUGS = ["dryer-not-heating", "fridge-not-cooling"] as const;
const MAX_ROWS = 3;

const CHARTS = SLUGS.map((slug) => {
  const symptom = symptomBySlug(slug);
  const note = FIELD_NOTES[slug];
  if (!symptom || !note?.repaired) throw new Error(`RootCause: ${slug} has no published shares`);
  const rows = note.causes.slice(0, MAX_ROWS).map((c) => ({ label: c.name, share: c.share }));
  return { slug, label: symptom.label, rows, sample: note.repaired };
});

/** How we work, shown with the parts our own repairs actually needed. */
export function RootCause() {
  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="rootcause-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="rootcause-heading" className={`${styles.h2} display`}>
            We find the part that failed<span className="dot">.</span>
          </h2>
          <p className={styles.body}>
            One complaint can have several causes. So we diagnose first and put
            the estimate in writing before we touch the repair.
          </p>
          <ul className={styles.points}>
            <li>Written estimate before any work</li>
            <li>Diagnostic fee credited toward the repair</li>
            <li>Original manufacturer (OEM) parts for appliances</li>
          </ul>
        </div>

        <div className={styles.charts}>
          {CHARTS.map((chart) => (
            <div key={chart.slug} className={styles.chart}>
              <h3 className={styles.chartTitle}>{chart.label}</h3>
              <ShareBars rows={chart.rows} sample={chart.sample} className={styles.bars} />
              <Link href={`/fix/${chart.slug}`} className={styles.link}>
                What to check first
                <Icon name="arrow" size={16} />
              </Link>
            </div>
          ))}
          <p className={styles.source}>
            Share of these repairs that involved each part, rounded, from{" "}
            {SOURCE_PHRASE}. One repair can need several parts, so the percentages can add up to
            more than 100%.
          </p>
        </div>
      </div>
    </section>
  );
}
