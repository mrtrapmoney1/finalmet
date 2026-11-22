import Link from "next/link";
import { SERVICES } from "@/lib/business";
import { Icon } from "@/components/ui/Icon";
import styles from "./ServiceLinks.module.css";

/**
 * The four service detail pages as a hairline link index.
 *
 * Shared by `ServiceDetail` (audit §4d), `/faq` (§4e) and `/glossary` — all
 * three needed the same way out to the specialties, so the list lives here
 * rather than being rebuilt per page. (`/how-it-works` and `/cod` were
 * former consumers, cut in Phase 4 of the "what broke" redesign — see
 * DECISIONS.md.) Titles and taglines come from `SERVICES`,
 * so there is no copy to keep in sync.
 *
 * `compact` drops the tagline for narrow columns (the /faq aside).
 */
export function ServiceLinks({
  exclude,
  compact = false,
  className = "",
}: {
  /** Slug to omit — used on a service page so it doesn't link to itself. */
  exclude?: string;
  compact?: boolean;
  className?: string;
}) {
  const items = SERVICES.filter((s) => s.slug !== exclude);

  return (
    <ul
      className={[styles.list, compact ? styles.compact : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((s) => (
        <li key={s.slug} className={styles.item}>
          <Link href={`/${s.slug}`} className={styles.link}>
            <span className={styles.title}>{s.title}</span>
            {!compact && <span className={styles.tagline}>{s.tagline}</span>}
            <Icon
              name="arrow"
              size={compact ? 16 : 20}
              className={styles.arrow}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
