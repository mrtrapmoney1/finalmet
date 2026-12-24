import Link from "next/link";
import { FIELD_NOTES } from "@/lib/field-notes";
import { symptomBySlug } from "@/lib/symptoms";
import { Icon } from "@/components/ui/Icon";
import { cssVars } from "@/lib/css-vars";
import styles from "./WasntBroken.module.css";

/* Real calls where the machine turned out to be fine. Each finding is quoted
   from a field note's `notBroken` list (never written here), picked by a
   phrase it contains, so editing the note updates this section. A pick that no
   longer matches fails the build instead of rendering stale copy. */
const PICKS = [
  { slug: "dishwasher-not-draining", phrase: "knockout plug" },
  { slug: "washer-noisy", phrase: "Shipping bolts" },
  { slug: "dryer-not-heating", phrase: "240-volt outlet" },
  { slug: "receiver-no-power", phrase: "protect mode" },
] as const;

const FINDINGS = PICKS.map(({ slug, phrase }) => {
  const symptom = symptomBySlug(slug);
  const finding = FIELD_NOTES[slug]?.notBroken.find((n) => n.includes(phrase));
  if (!symptom || !finding) {
    throw new Error(`WasntBroken: no "${phrase}" finding in the ${slug} field note`);
  }
  return { slug, label: symptom.label, finding };
});

export function WasntBroken() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="wasnt-broken-heading">
      <div className="container">
        <div className={`${styles.head} reveal`}>
          <h2 id="wasnt-broken-heading" className={`${styles.h2} display`}>
            It wasn&apos;t broken<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Real calls from our repair tickets where the machine was fine. Worth
            a look before you book a visit.
          </p>
        </div>
        <ul className={styles.grid}>
          {FINDINGS.map((f, i) => (
            <li
              key={f.slug}
              className={`${styles.item} reveal`}
              style={cssVars({ "--reveal-delay": `${i * 80}ms` })}
            >
              <span className={styles.stamp} aria-hidden="true">Machine OK</span>
              <p className={styles.label}>{f.label}</p>
              <p className={styles.finding}>{f.finding}</p>
              <Link href={`/fix/${f.slug}`} className={styles.link}>
                What else to check
                <Icon name="arrow" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
