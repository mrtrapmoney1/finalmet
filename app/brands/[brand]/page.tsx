import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import {
  BRANDS,
  brandBySlug,
  applianceBySlug,
  appliancePagesFor,
  brandedLabel,
  joinList,
  withArticle,
  symptomsFor,
} from "@/lib/brands";
import { SYMPTOMS } from "@/lib/symptoms";
import { photoForBrand } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { brandServiceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import { ProductRecords } from "@/components/content/ProductRecords";
import { PRODUCTS, productRecords } from "@/lib/product-records";
import { WarrantySteps } from "@/components/content/WarrantySteps";
import { tvBrandBySlug } from "@/lib/tv-brands";
import styles from "@/components/content/GuidePage.module.css";

type Params = { params: Promise<{ brand: string }> };

export function generateStaticParams() {
  return BRANDS.map((b) => ({ brand: b.slug }));
}

/** "Samsung appliance", but "GE Appliances", which already says it. */
const withAppliance = (name: string) => (/appliances$/i.test(name) ? name : `${name} appliance`);

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const brand = brandBySlug((await params).brand);
  if (!brand) return {};
  return pageMeta({
    title: `${withAppliance(brand.name)} repair in Lincoln & Omaha`,
    description: `Authorized in-home ${brand.name} repair in Lincoln, Omaha and 200+ zip codes, and how to start ${withArticle(brand)} warranty claim.`,
    path: `/brands/${brand.slug}`,
  });
}

export default async function BrandPage({ params }: Params) {
  const brand = brandBySlug((await params).brand);
  if (!brand) notFound();

  const kinds = brand.appliances.map((a) => applianceBySlug(a)!);
  const pages = appliancePagesFor(brand);
  const withPages = kinds.filter((k) => pages.includes(k.slug));
  const withoutPages = kinds.filter((k) => !pages.includes(k.slug));
  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Brands", path: "/brands" },
    { name: brand.name, path: `/brands/${brand.slug}` },
  ];

  return (
    <>
      <script
        {...jsonLdScript(
          brandServiceJsonLd({
            name: `${brand.name} Appliance Repair`,
            description: `${brand.name} warranty and out-of-pocket repair on ${joinList(kinds.map((k) => k.plural))} in your home, across 200+ zip codes in Nebraska and western Iowa, with original ${brand.name} parts.`,
            brands: brand.serviceBrands,
          }),
          breadcrumbJsonLd(trail),
        )}
      />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <p className={`eyebrow ${styles.heroEyebrow}`}>{`${brand.name} authorized servicer`}</p>
          <h1 className={`${styles.title} display`}>
            {withAppliance(brand.name)} repair<span className="dot">.</span>
          </h1>
          <p className={styles.body}>
            {brand.credential ? `${brand.credential} ` : ""}
            We do {brand.name} warranty and out-of-pocket repair on{" "}
            {joinList(kinds.map((k) => k.plural))} in your home, across 200+ zip codes
            in Nebraska and western Iowa, with original {brand.name} parts.
          </p>
          {brand.family && (
            <p className={styles.akaRow}>
              <span className={styles.akaLabel}>Includes</span>
              {brand.family.map((f) => (
                <span key={f} className={styles.aka}>
                  {f}
                </span>
              ))}
            </p>
          )}
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="#warranty" variant="outline" size="lg">
              How to file a claim
              <Icon name="arrow" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {withPages.length > 0 && (
        <section className={`section ${styles.related}`} aria-labelledby="kinds-heading">
          <div className="container">
            <h2 id="kinds-heading" className={`${styles.h2} display reveal`}>
              Which {brand.name} machine<span className="dot">?</span>
            </h2>
            <p className={`${styles.lede} reveal`}>
              Each page lists the parts we replace on that {brand.name} machine, from our own
              repair records. They show what we find on machines people call us about, not how often a brand fails.
            </p>
            <ul className={styles.relatedList}>
              {withPages.map((k) => (
                <li key={k.slug} className={styles.relatedItem}>
                  <Link href={`/brands/${brand.slug}/${k.slug}`} className={styles.relatedLink}>
                    <span>
                      {brand.name} {k.label.toLowerCase()} repair
                    </span>
                    <Icon name="arrow" size={16} className={styles.relatedArrow} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {withoutPages.length > 0 && (
        <section className={`section ${styles.related}`} aria-labelledby="doing-heading">
          <div className="container">
            <h2 id="doing-heading" className={`${styles.h2} display reveal`}>
              What&apos;s your {brand.name} doing<span className="dot">?</span>
            </h2>
            <p className={`${styles.lede} reveal`}>
              {`These guides for ${brand.name} ${joinList(withoutPages.map((k) => k.plural))} cover every brand we repair.`}
            </p>
            {withoutPages.map((k) => (
              <div key={k.slug} className="reveal">
                <p className={styles.termsLabel}>
                  {brand.name} {k.label.toLowerCase()}
                </p>
                <ul className={styles.relatedList}>
                  {symptomsFor(k, SYMPTOMS).map((s) => (
                    <li key={s.slug} className={styles.relatedItem}>
                      <Link href={`/fix/${s.slug}`} className={styles.relatedLink}>
                        <span>{brandedLabel(brand, k, s)}</span>
                        <Icon name="arrow" size={16} className={styles.relatedArrow} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <ProductRecords records={productRecords((r) => r.brand === brand.slug && PRODUCTS[r.product].service === "appliance")} />

      <WarrantySteps
        id="warranty"
        subject={brand.name}
        heading={`How ${withArticle(brand)} warranty claim works`}
        {...brand.warranty}
      />

      <section className={`section ${styles.detail}`}>
        <div className="container">
          <div className={styles.moreFoot}>
            {brand.tv && (
              <Link href={tvBrandBySlug(brand.slug) ? `/tv/${brand.slug}` : "/tv"} className={styles.moreFootLink}>
                {brand.name} TVs: drop-off repair at our Lincoln shop
                <Icon name="arrow" size={16} />
              </Link>
            )}
            <Link href="/bought-at" className={styles.moreFootLink}>
              Bought your {brand.name} at a big store? Who to call
              <Icon name="arrow" size={16} />
            </Link>
            <Link href="/brands" className={styles.moreFootLink}>
              All our brands
              <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTA photo={photoForBrand(brand.slug)} />
    </>
  );
}
