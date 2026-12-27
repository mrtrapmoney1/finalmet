import Link from "next/link";
import styles from "./GuidePage.module.css";

/**
 * "How the claim works" block shared by the brand and retailer pages.
 * Server component; the data comes from lib/brands.ts or lib/retailers.ts,
 * each step taken from the company's own page (listed under `sources`).
 */
export function WarrantySteps({
  id,
  subject,
  heading,
  summary,
  steps,
  contacts,
  sources,
  checked,
}: {
  id: string;
  /** Who the claim is with, named in the "Not covered?" card: "Samsung", "Menards". */
  subject: string;
  heading: string;
  summary: string;
  steps: string[];
  contacts: { label: string; href: string }[];
  sources: { label: string; href: string }[];
  checked: string;
}) {
  const checkedLabel = new Date(`${checked}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section id={id} className={`section ${styles.checksSection}`} aria-labelledby={`${id}-heading`}>
      <div className={`container ${styles.checksGrid}`}>
        <div className="reveal">
          <h2 id={`${id}-heading`} className={`${styles.h2} display`}>
            {heading}
            <span className="dot">.</span>
          </h2>
          <p className={styles.lede}>{summary}</p>
          <ol className={styles.checks}>
            {steps.map((s) => (
              <li key={s} className={styles.check}>
                {s}
              </li>
            ))}
          </ol>
          <p className={styles.method}>
            Taken from the company&apos;s own pages, checked {checkedLabel}. Coverage
            decisions belong to the manufacturer or plan provider, and terms
            change, so check yours before you file.{" "}
            {sources.length > 1 ? "Sources: " : "Source: "}
            {sources.map((src, i) => (
              <span key={src.href}>
                <a href={src.href} className={styles.cardLink} rel="noopener noreferrer">
                  {src.label}
                </a>
                {i < sources.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
        <div className={`${styles.card} reveal`}>
          <p className={styles.cardLabel}>Start the claim</p>
          <ul className={styles.brandList}>
            {contacts.map((c) => (
              <li key={c.href} className={styles.brand}>
                <a href={c.href} className={styles.cardLink} rel="noopener noreferrer">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
          <hr className={styles.cardDivider} />
          <p className={styles.cardLabel}>Not covered?</p>
          <p className={styles.cardNote}>
            {`If ${subject} won't cover it, you can still pay us directly; the diagnostic fee counts toward the repair if you go ahead. `}
            <Link href="/faq#what-does-a-diagnostic-cost" className={styles.cardLink}>
              See pricing
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
