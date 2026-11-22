import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import styles from "./Breadcrumbs.module.css";

export interface Crumb {
  name: string;
  /** Site-relative path. "" is the home page. */
  path: string;
}

/**
 * Visible breadcrumbs for nested routes — closes audit §4h
 * (reviews/phase0-site-architecture-audit.md), which asked for real breadcrumbs,
 * not just markup. Prior to this the only structural path back up from a service
 * detail page was the footer.
 *
 * The same `Crumb[]` is handed to `breadcrumbJsonLd()` on every page that renders
 * this, so the visible trail and the structured data are generated from one
 * array and cannot drift apart.
 *
 * The last crumb is the current page: rendered as plain text with
 * `aria-current="page"`, never as a link to itself.
 */
export function Breadcrumbs({ trail, className = "" }: { trail: Crumb[]; className?: string }) {
  if (trail.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb" className={`${styles.wrap} ${className}`}>
      <ol className={styles.list}>
        {trail.map((crumb, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li key={crumb.path} className={styles.item}>
              {i > 0 && (
                <Icon name="arrow" size={12} className={styles.sep} aria-hidden="true" />
              )}
              {isLast ? (
                <span className={styles.current} aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path || "/"} className={styles.link}>
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
