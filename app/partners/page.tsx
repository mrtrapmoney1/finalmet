import Link from "next/link";
import { BUSINESS, SERVICES, type ServiceSlug } from "@/lib/business";
import { BRANDS, joinList } from "@/lib/brands";
import { TV_BRANDS } from "@/lib/tv-brands";
import { COVERAGE_ROUTES, COVERAGE_DISCLAIMER } from "@/lib/coverage";
import { MSA, SUPPLIERS, SUPPLIER_DISCLAIMER } from "@/lib/partners";
import { RETAILERS, RETAILER_DISCLAIMER } from "@/lib/retailers";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import guide from "@/components/content/GuidePage.module.css";
import styles from "@/components/content/Partners.module.css";

export const metadata = pageMeta({
  title: "Brands, parts suppliers and plans we work with",
  description:
    "The brands we're authorized to service, our parts suppliers (Marcone and Encompass), and the warranty and protection plans whose claims we repair on.",
  path: "/partners",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Who we work with", path: "/partners" },
];

const brandsFor = (slug: ServiceSlug) => joinList(SERVICES.find((s) => s.slug === slug)!.brands);
const PLANS = COVERAGE_ROUTES.flatMap((r) => r.companies);
const SERVICER_EMAIL = `mailto:${BUSINESS.email}?subject=${encodeURIComponent("Servicer inquiry: Nebraska and western Iowa")}`;

export default function PartnersPage() {
  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={guide.hero}>
        <div className={`container ${guide.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${guide.title} display`}>
            Who we work with<span className="dot">.</span>
          </h1>
          <p className={guide.body}>
            Here is who we buy parts from, which brands authorize us, and whose plan claims we repair on.
          </p>
          <div className={guide.actions}>
            <Button href="#servicer" variant="accent" size="lg">
              Need a servicer here?
              <Icon name="arrow" size={20} />
            </Button>
            <Button href={BUSINESS.phoneHref} variant="outline" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
          </div>
        </div>
      </section>

      <div className={`section ${guide.findings}`}>
        <div className="container">
          <section id="suppliers" className={styles.row} aria-labelledby="suppliers-heading">
            <h2 id="suppliers-heading" className={`${styles.rowTitle} display`}>
              Parts suppliers
            </h2>
            <div className={styles.rowBody}>
              <ul className={`${styles.names} ${styles.lead} display`}>
                {SUPPLIERS.map((s) => (
                  <li key={s.id}>
                    <Link href={`/parts#${s.id}`}>{s.name}</Link>
                  </li>
                ))}
              </ul>
              <p>
                We buy original manufacturer parts through both, and we&apos;re a member of the{" "}
                <Link href="/parts#msa" className={styles.textLink}>
                  {MSA.name} ({MSA.short})
                </Link>
                .
              </p>
              <p className={styles.small}>{SUPPLIER_DISCLAIMER}</p>
            </div>
          </section>

          <section id="brands" className={styles.row} aria-labelledby="brands-heading">
            <h2 id="brands-heading" className={`${styles.rowTitle} display`}>
              Brands we&apos;re authorized for
            </h2>
            <div className={styles.rowBody}>
              <p>Appliances, repaired in your home. Each page has the brand&apos;s own warranty steps.</p>
              <ul className={styles.names}>
                {BRANDS.map((b) => (
                  <li key={b.slug}>
                    <Link href={`/brands/${b.slug}`}>{b.name}</Link>
                  </li>
                ))}
              </ul>
              <p>TVs, repaired at our Lincoln shop: {brandsFor("tv")}. Warranty steps for these:</p>
              <ul className={styles.names}>
                {TV_BRANDS.map((b) => (
                  <li key={b.slug}>
                    <Link href={`/tv/${b.slug}`}>{b.name} TV</Link>
                  </li>
                ))}
              </ul>
              <p>
                <Link href="/audio" className={styles.textLink}>
                  Audio
                </Link>
                : {brandsFor("audio")}.{" "}
                <Link href="/commercial" className={styles.textLink}>
                  Commercial microwaves
                </Link>
                : {brandsFor("commercial")}.
              </p>
            </div>
          </section>

          <section id="plans" className={styles.row} aria-labelledby="plans-heading">
            <h2 id="plans-heading" className={`${styles.rowTitle} display`}>
              Warranty and protection plans
            </h2>
            <div className={styles.rowBody}>
              <p>Which plans each company is behind:</p>
              <ul className={styles.lines}>
                {PLANS.map((p) => (
                  <li key={p.name}>
                    <strong>{p.name}</strong>
                    <span>{p.via}.</span>
                  </li>
                ))}
              </ul>
              <p className={styles.small}>{COVERAGE_DISCLAIMER}</p>
              <p>
                <Link href="/home-warranty#coverage-map" className={`${styles.textLink} ${styles.alone}`}>
                  Find which one may cover your machine
                </Link>
              </p>
            </div>
          </section>

          <section id="stores" className={styles.row} aria-labelledby="stores-heading">
            <h2 id="stores-heading" className={`${styles.rowTitle} display`}>
              Stores people buy from
            </h2>
            <div className={styles.rowBody}>
              <p>These aren&apos;t partners of ours. Pick yours to see who handles the repair.</p>
              <ul className={styles.names}>
                {RETAILERS.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/bought-at/${r.slug}`}>{r.name}</Link>
                  </li>
                ))}
              </ul>
              <p className={styles.small}>{RETAILER_DISCLAIMER}</p>
            </div>
          </section>

          <section id="servicer" className={styles.row} aria-labelledby="servicer-heading">
            <h2 id="servicer-heading" className={`${styles.rowTitle} display`}>
              Need a servicer in Nebraska?
            </h2>
            <div className={styles.rowBody}>
              <p>
                Brands, plan administrators and vendors: we take in-home appliance work across{" "}
                <Link href="/service-area" className={styles.textLink}>
                  200+ zip codes in Nebraska and western Iowa
                </Link>
                , and TV, audio and commercial microwave work at our Lincoln shop.{" "}
                <a href={BUSINESS.social.bbb} className={styles.textLink} rel="noopener noreferrer">
                  BBB Accredited, A+
                </a>
                .
              </p>
              <p>
                Email your service agreement, the products, and the zip codes you need covered to{" "}
                <a href={SERVICER_EMAIL} className={styles.textLink}>
                  {BUSINESS.email}
                </a>
                .
              </p>
              <p>
                <Link href="/dealers" className={`${styles.textLink} ${styles.alone}`}>
                  Dealers, landlords and local businesses
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>

      <CTA photo="tools" heading="Just need something fixed?" />
    </>
  );
}
