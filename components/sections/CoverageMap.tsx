import Link from "next/link";
import { BUSINESS, SERVICES } from "@/lib/business";
import { BRANDS } from "@/lib/brands";
import { tvBrandBySlug } from "@/lib/tv-brands";
import { COVERAGE_DISCLAIMER, COVERAGE_ROUTES } from "@/lib/coverage";
import { Icon } from "@/components/ui/Icon";
import styles from "./CoverageMap.module.css";

const TV_BRANDS = SERVICES.find((s) => s.slug === "tv")!.brands.map((name) => {
  const page = tvBrandBySlug(name.toLowerCase());
  return { name, href: page ? `/tv/${page.slug}` : null };
});

/**
 * Brands on the left, the three kinds of coverage in the middle, the shop on the
 * right. It joins every brand to every kind on purpose: plans follow the store
 * or the seller, so a brand-by-company grid would claim links that don't exist.
 */
export function CoverageMap() {
  return (
    <section id="coverage-map" className={`section ${styles.wrap}`} aria-labelledby="coverage-heading">
      <div className="container">
        <div className={styles.head}>
          <h2 id="coverage-heading" className={`${styles.title} display`}>
            From your brand to your coverage<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Any of these brands can be covered in any of these three ways. Find the one that
            sounds like yours, and start the claim there.
          </p>
        </div>

        <div className={styles.map}>
          <div className={styles.brands}>
            <h3 className={styles.panelTitle}>The brand</h3>
            <h4 className={styles.group}>Appliances</h4>
            <ul className={styles.chips}>
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link href={`/brands/${b.slug}`} className={styles.chip}>{b.name}</Link>
                </li>
              ))}
            </ul>
            <h4 className={styles.group}>TVs</h4>
            <ul className={styles.chips}>
              {TV_BRANDS.map((b) => (
                <li key={b.name}>
                  {b.href ? (
                    <Link href={b.href} className={styles.chip}>{b.name}</Link>
                  ) : (
                    <span className={styles.plain}>{b.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <ol className={styles.routes}>
            {COVERAGE_ROUTES.map((r) => (
              <li key={r.id} className={styles.route}>
                <h3 className={styles.routeTitle}>{r.title}</h3>
                <p className={styles.sign}>{r.sign}</p>
                <p className={styles.move}>{r.firstMove}</p>
                {r.companies.length > 0 && (
                  <ul className={styles.companies}>
                    {r.companies.map((c) => (
                      <li key={c.name} className={styles.company}>
                        <span className={styles.companyName}>{c.name}</span>
                        <span className={styles.via}>{c.via}</span>
                        {c.claim && (
                          <a href={c.claim.href} target="_blank" rel="noopener noreferrer" className={styles.claim}>
                            {c.claim.label}
                            <Icon name="arrow" size={14} />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <div className={styles.shop}>
            <h3 className={styles.shopTitle}>The repair</h3>
            <p className={styles.shopBody}>
              Once a claim is open, ask whether you can request {BUSINESS.name}. Then call us
              with the claim number.
            </p>
            <a href={BUSINESS.phoneHref} className={styles.shopCall}>
              <Icon name="phone" size={18} />
              {BUSINESS.phone}
            </a>
          </div>
        </div>

        <p className={styles.note}>
          {COVERAGE_DISCLAIMER}{" "}
          <Link href="/bought-at" className={styles.noteLink}>
            Not sure who runs your store&apos;s plan?
          </Link>
        </p>
      </div>
    </section>
  );
}
