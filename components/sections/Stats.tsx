import { STATS, TRUST_BADGES } from "@/lib/business";
import { CountUp } from "@/components/ui/CountUp";
import styles from "./Stats.module.css";

const BBB_HREF = TRUST_BADGES.map((b) => ("href" in b ? b.href : undefined)).find((h) => h?.includes("bbb.org"));

/** The awning: a red band with a scalloped edge, right under the storefront. */
export function Stats() {
  return (
    <section className={styles.stats} aria-label="By the numbers">
      <div className={`container ${styles.grid}`}>
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className={styles.value}>
              <CountUp value={stat.value} />
            </p>
            <p className={styles.label}>
              {stat.label.startsWith("BBB") && BBB_HREF ? (
                <a href={BBB_HREF} className={styles.link}>
                  {stat.label}
                </a>
              ) : (
                stat.label
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
