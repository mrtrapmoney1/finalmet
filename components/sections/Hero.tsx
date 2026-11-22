import Link from "next/link";
import { SERVICES, TRUST_BADGES } from "@/lib/business";
import { triageBrandHints } from "@/lib/brands";
import { FIELD_NOTES } from "@/lib/field-notes";
import { SAMPLE, paceDisplay } from "@/lib/shares";
import { symptomBySlug, symptomCandidates } from "@/lib/symptoms";
import { Icon } from "@/components/ui/Icon";
import { Triage } from "@/components/Triage";
import { HeroGraticule } from "./HeroGraticule";
import { HeroLocal } from "./HeroLocal";
import { cssVars } from "@/lib/css-vars";
import styles from "./Hero.module.css";

/* The guides with the most calls a year behind them (2025 sample). These are
   the questions Lincoln actually asks, so they're the fastest way in. */
const TOP_GUIDES = Object.entries(FIELD_NOTES)
  .filter(([, n]) => n.pace)
  .sort(([, a], [, b]) => (b.pace ?? 0) - (a.pace ?? 0))
  .slice(0, 5)
  .map(([slug]) => symptomBySlug(slug))
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

const CANDIDATES = symptomCandidates();

const BRAND_HINTS = triageBrandHints(SERVICES.find((s) => s.slug === "tv")!.brands);

const TLDRS = Object.fromEntries(
  Object.entries(FIELD_NOTES).map(([slug, n]) => [slug, n.tldr]),
);

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <HeroGraticule />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            Repair notes from a Lincoln shop, since 1947
          </p>
          <h1 className={`display ${styles.headline}`}>
            What&apos;s it doing<span className="dot">?</span>
          </h1>
          <p className={`${styles.sub} reveal`} style={cssVars({ "--reveal-delay": "160ms" })}>
            Straight answers from a shop that sees{" "}
            {paceDisplay(SAMPLE.annualPace)} machines a year: what it usually
            is, what to check, and when to stop.
          </p>

          <div className={`${styles.triage} reveal`} style={cssVars({ "--reveal-delay": "240ms" })}>
            <Triage
              candidates={CANDIDATES}
              tldrs={TLDRS}
              brandHints={BRAND_HINTS.hints}
              applianceOf={BRAND_HINTS.applianceOf}
            />
          </div>
          <HeroLocal />

        </div>

        {/* Not <aside>: a complementary landmark nested in <main> trips axe
            (same note as ServiceDetail.tsx). */}
        <div
          role="region"
          className={`${styles.card} reveal`}
          aria-label="Most-asked repair guides"
          style={cssVars({ "--reveal-delay": "200ms" })}
        >
          <p className={styles.cardEyebrow}>Most asked in Lincoln</p>
          <ul className={styles.guideList}>
            {TOP_GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/fix/${g.slug}`} className={styles.guideLink}>
                  <span>{g.label}</span>
                  <Icon name="arrow" size={16} className={styles.guideArrow} />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/fix" className={styles.cardLink}>
            Every repair guide
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>

      <ul
        className={`container ${styles.creds} reveal`}
        aria-label="Credentials"
        style={cssVars({ "--reveal-delay": "360ms" })}
      >
        {TRUST_BADGES.map((b) => (
          <li key={b.label} className={styles.cred}>
            {"href" in b && b.href ? (
              <a href={b.href} className={styles.credLink}>
                {b.label}
              </a>
            ) : (
              b.label
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
