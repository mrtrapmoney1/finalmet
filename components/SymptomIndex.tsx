import Link from "next/link";
import { SERVICES } from "@/lib/business";
import { symptomsByService } from "@/lib/symptoms";
import styles from "./Triage.module.css";

/**
 * The no-JS / crawlable half of the triage front door: every symptom as a real
 * link, grouped by service. A server component on purpose, so the full list
 * costs HTML only, never client JS. The Triage search box sits beside it and
 * never gates it.
 */
export function SymptomIndex() {
  return (
    <div className={styles.index}>
      {SERVICES.map((service) => {
        const items = symptomsByService(service.slug);
        if (!items.length) return null;
        return (
          <div key={service.slug} className={styles.indexGroup}>
            <h3 className={styles.indexTitle}>
              <Link href={`/${service.slug}`} className="tap">
                {service.title}
              </Link>
            </h3>
            <p className={styles.indexMeta}>
              {service.delivery === "in-home" ? "In-home · 200+ zip codes" : "Drop-off · Lincoln shop"}
            </p>
            <ul className={styles.indexList}>
              {items.map((s) => (
                <li key={s.slug} className={styles.indexItem}>
                  <Link href={`/fix/${s.slug}`} className={styles.indexLink}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
