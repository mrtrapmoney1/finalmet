import Link from "next/link";
import { BUSINESS, SERVICES } from "@/lib/business";
import { BRANDS, applianceBySlug, joinList } from "@/lib/brands";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import styles from "@/components/content/GuidePage.module.css";

export const metadata = pageMeta({
  title: "Appliance brands we're authorized for",
  description:
    "Authorized in-home repair for Samsung, LG, GE Appliances, Frigidaire, Electrolux, Speed Queen, Haier, Midea, Fisher & Paykel and Kenmore, plus how each brand's warranty claim works.",
  path: "/brands",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Brands", path: "/brands" },
];

const tvBrands = SERVICES.find((s) => s.slug === "tv")!.brands;

export default function BrandsPage() {
  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Brands we&apos;re authorized for<span className="dot">.</span>
          </h1>
          <p className={styles.body}>
            Warranty repair on these brands goes through the manufacturer, and we&apos;re
            one of their authorized servicers here. Pick yours to see how its claim
            works and what we see most.
          </p>
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
          </div>
        </div>
      </section>

      <section className={`section ${styles.related}`} aria-labelledby="brands-heading">
        <div className="container">
          <h2 id="brands-heading" className={`${styles.h2} display reveal`}>
            Appliances, in your home<span className="dot">.</span>
          </h2>
          <ul className={styles.relatedList}>
            {BRANDS.map((b) => (
              <li key={b.slug} className={styles.relatedItem}>
                <Link href={`/brands/${b.slug}`} className={styles.relatedLink}>
                  <span>
                    {b.name}
                    <span className={styles.termDef}>
                      {" "}
                      {joinList(b.appliances.map((a) => applianceBySlug(a)!.plural))}
                    </span>
                  </span>
                  <Icon name="arrow" size={16} className={styles.relatedArrow} />
                </Link>
              </li>
            ))}
          </ul>

          <p className={styles.method}>
            TVs are drop-off at our Lincoln shop. We&apos;re authorized for{" "}
            {joinList(tvBrands)}.{" "}
            <Link href="/tv" className={styles.cardLink}>
              TV repair
            </Link>
            . Any other appliance brand, we repair with original manufacturer (OEM)
            parts, outside the brand&apos;s own warranty program.
          </p>

          <div className={styles.moreFoot}>
            <Link href="/bought-at" className={styles.moreFootLink}>
              Bought it at a big store? Who to call
              <Icon name="arrow" size={16} />
            </Link>
            <Link href="/home-warranty#coverage-map" className={styles.moreFootLink}>
              Which warranty goes with your brand
              <Icon name="arrow" size={16} />
            </Link>
            <Link href="/parts" className={styles.moreFootLink}>
              Where our parts come from
              <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTA photo="kitchen" />
    </>
  );
}
