import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import { symptomsByService } from "@/lib/symptoms";
import { TV_BRANDS, tvBrandBySlug } from "@/lib/tv-brands";
import { pageMeta } from "@/lib/seo";
import { businessRef, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import { ProductRecords } from "@/components/content/ProductRecords";
import { productRecords } from "@/lib/product-records";
import { WarrantySteps } from "@/components/content/WarrantySteps";
import styles from "@/components/content/GuidePage.module.css";

/* "samsung tv repair near me", "sony bravia tv repair": brand TV searches
   already show impressions. One page per authorized TV brand whose own
   warranty process we could source (lib/tv-brands.ts). What makes each page
   different is that brand's claim process, so it leads. Never a brand x city
   page. */

export const dynamicParams = false;

export function generateStaticParams() {
  return TV_BRANDS.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const brand = tvBrandBySlug((await params).brand);
  if (!brand) return {};
  return pageMeta({
    title: `${brand.name} TV Repair in Lincoln, NE`,
    description: `Authorized ${brand.name} TV repair at our Lincoln shop: tested on the bench, walk-in drop-off. ${brand.warranty.summary}`,
    path: `/tv/${brand.slug}`,
  });
}

export default async function TvBrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const brand = tvBrandBySlug((await params).brand);
  if (!brand) notFound();

  const path = `/tv/${brand.slug}`;
  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "TV Repair", path: "/tv" },
    { name: `${brand.name} TV Repair`, path },
  ];
  const guides = symptomsByService("tv");
  const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
  const branded = (label: string) =>
    /^tv\b/i.test(label) ? `${brand.name} ${label}` : `${brand.name} TV: ${lowerFirst(label)}`;

  return (
    <>
      <script
        {...jsonLdScript(
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${brand.name} TV Repair`,
            serviceType: "TV Repair",
            provider: businessRef(),
            areaServed: { "@type": "City", name: BUSINESS.city },
            serviceOutput: "Shop drop-off repair",
            brand: { "@type": "Brand", name: brand.name },
          },
          breadcrumbJsonLd(trail),
        )}
      />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            {brand.name} TV repair<span className="dot">.</span>
          </h1>
          <p className={styles.tldr}>
            We&apos;re an authorized {brand.name} TV servicer. {brand.name} sets go on our bench in{" "}
            {BUSINESS.city} for testing and repair: power supply, T-Con, LED driver and main board.
            Under warranty? Start with the steps below. Otherwise, bring it in; we never repair TVs in the home.
          </p>
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="#warranty" variant="outline" size="lg">
              {brand.name} warranty steps
              <Icon name="arrow" size={20} />
            </Button>
          </div>
        </div>
      </section>

      <ProductRecords records={productRecords((r) => r.product === "tv" && r.brand === brand.slug)} />

      <WarrantySteps
        id="warranty"
        subject={brand.name}
        heading={`${brand.name} TV under warranty`}
        {...brand.warranty}
      />

      <section className={`section ${styles.findings}`} aria-labelledby="symptoms-heading">
        <div className="container">
          <h2 id="symptoms-heading" className={`${styles.h2} display reveal`}>
            What your {brand.name} is doing<span className="dot">.</span>
          </h2>
          <ul className={styles.relatedList}>
            {guides.map((s) => (
              <li key={s.slug} className={`${styles.relatedItem} reveal`}>
                <Link href={`/fix/${s.slug}`} className={styles.relatedLink}>
                  {branded(s.label)}
                  <span className={styles.relatedArrow} aria-hidden="true">
                    <Icon name="arrow" size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.moreFoot}>
            {TV_BRANDS.filter((b) => b.slug !== brand.slug).map((b) => (
              <Link key={b.slug} href={`/tv/${b.slug}`} className={styles.moreFootLink}>
                {b.name} TV repair
                <Icon name="arrow" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        heading={`${brand.name} TV acting up?`}
        body={`Call the shop with the ${brand.name} model number and what the screen is doing. Walk-in drop-off, no appointment.`}
        photo="tv-couch"
        item="tv"
      />
    </>
  );
}
