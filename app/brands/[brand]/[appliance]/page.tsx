import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import {
  BRANDS,
  brandBySlug,
  applianceBySlug,
  brandAppliancePairs,
  appliancePagesFor,
  brandedLabel,
  symptomsFor,
  withArticle,
} from "@/lib/brands";
import { brandApplianceRecord } from "@/lib/brand-records";
import { SAMPLE, MIN_SAMPLE, paceDisplay } from "@/lib/shares";
import { ShareBars } from "@/components/content/ShareBars";
import { SYMPTOMS } from "@/lib/symptoms";
import { photoForBrand } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { brandServiceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import styles from "@/components/content/GuidePage.module.css";

type Params = { params: Promise<{ brand: string; appliance: string }> };

export function generateStaticParams() {
  return brandAppliancePairs().map(({ brand, appliance }) => ({
    brand: brand.slug,
    appliance: appliance.slug,
  }));
}

export const dynamicParams = false;

/** Only pairs with a ticket record have a page (lib/brand-records.ts). */
function resolve(brandSlug: string, applianceSlug: string) {
  const brand = brandBySlug(brandSlug);
  const appliance = applianceBySlug(applianceSlug);
  const record = brandApplianceRecord(brandSlug, applianceSlug);
  if (!brand || !appliance || !record || !brand.appliances.includes(appliance.slug)) return null;
  return { brand, appliance, record };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await params;
  const found = resolve(p.brand, p.appliance);
  if (!found) return {};
  const { brand, appliance, record } = found;
  const kind = appliance.label.toLowerCase();
  return pageMeta({
    title: `${brand.name} ${kind} repair, Lincoln & Omaha`,
    description: `${record.takeaway} Plus where ${withArticle(brand)} warranty claim starts. In-home repair in Lincoln, Omaha and 200+ zip codes.`,
    path: `/brands/${brand.slug}/${appliance.slug}`,
  });
}

export default async function BrandAppliancePage({ params }: Params) {
  const p = await params;
  const found = resolve(p.brand, p.appliance);
  if (!found) notFound();
  const { brand, appliance, record } = found;

  const kind = appliance.label.toLowerCase();
  const plural = appliance.plural;
  const symptoms = symptomsFor(appliance, SYMPTOMS);
  const showShares = record.repaired >= MIN_SAMPLE;
  const otherKinds = appliancePagesFor(brand)
    .filter((a) => a !== appliance.slug)
    .map((a) => applianceBySlug(a)!);
  const otherBrands = BRANDS.filter(
    (b) => b.slug !== brand.slug && appliancePagesFor(b).includes(appliance.slug),
  );

  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Brands", path: "/brands" },
    { name: brand.name, path: `/brands/${brand.slug}` },
    { name: `${brand.name} ${kind}`, path: `/brands/${brand.slug}/${appliance.slug}` },
  ];

  return (
    <>
      <script
        {...jsonLdScript(
          brandServiceJsonLd({
            name: `${brand.name} ${appliance.label} Repair`,
            description: record.takeaway,
            brands: brand.serviceBrands,
          }),
          breadcrumbJsonLd(trail),
        )}
      />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <p className={`eyebrow ${styles.heroEyebrow}`}>{`${brand.name}-authorized ${kind} repair`}</p>
          <h1 className={`${styles.title} display`}>
            {brand.name} {kind} not working<span className="dot">?</span>
          </h1>
          <p className={styles.tldr}>{record.takeaway}</p>
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="#parts" variant="outline" size="lg">
              What we replace
              <Icon name="arrow" size={20} />
            </Button>
          </div>
          <dl className={styles.meta}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Calls a year</dt>
              <dd className={styles.metaValue}>{paceDisplay(record.pace, true)}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Parts</dt>
              <dd className={styles.metaValue}>Original (OEM)</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>What it costs</dt>
              <dd className={styles.metaValue}>Usually free if {brand.name} covers it</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="parts" className={`section ${styles.findings}`} aria-labelledby="parts-heading">
        <div className="container">
          <h2 id="parts-heading" className={`${styles.h2} display reveal`}>
            What we replace on {brand.name} {plural}
            <span className="dot">.</span>
          </h2>
          <ShareBars
            sample={record.repaired}
            rows={record.parts.map((part) => ({ label: part.name, share: showShares ? part.share : undefined }))}
          />
          <p className={styles.method}>
            From a sample of our {SAMPLE.year} {brand.name} {kind} repairs, counting the ones with a
            part we could identify.{" "}
            {showShares
              ? `Shares are rounded, and one ${brand.name} ${kind} repair can need more than one part, so they add up to more than 100%. Calls a year is projected from May to December ${SAMPLE.year}.`
              : `That sample is too small for shares, so the ${brand.name} ${kind} list shows order only.`}{" "}
            It shows what we fix on the {brand.name} {plural} people call us about, not how often
            {" "}{brand.name} {plural}{" "}fail; our brand mix follows the warranty work we&apos;re sent.
          </p>
        </div>
      </section>

      <section className={`section ${styles.related}`} aria-labelledby="doing-heading">
        <div className="container">
          <h2 id="doing-heading" className={`${styles.h2} display reveal`}>
            What&apos;s your {brand.name} {kind} doing<span className="dot">?</span>
          </h2>
          <ul className={styles.relatedList}>
            {symptoms.map((s) => (
              <li key={s.slug} className={styles.relatedItem}>
                <Link href={`/fix/${s.slug}`} className={styles.relatedLink}>
                  <span>{brandedLabel(brand, appliance, s)}</span>
                  <Icon name="arrow" size={16} className={styles.relatedArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="warranty" className={`section ${styles.detail}`}>
        <div className={`container ${styles.grid}`}>
          <div className={`${styles.card} reveal`}>
            <p className={styles.cardLabel}>{brand.name} {kind} still under warranty?</p>
            <p className={styles.cardNote}>
              {`${brand.name} decides whether the ${kind} is covered, so the claim starts with ${brand.name}, not with us. `}
              <Link href={`/brands/${brand.slug}#warranty`} className={styles.cardLink}>
                How to file it
              </Link>
              .
            </p>
          </div>
          <div className="reveal">
            {otherKinds.length > 0 && (
              <>
                <p className={styles.termsLabel}>More from this brand</p>
                <ul className={styles.brandList}>
                  {otherKinds.map((k) => (
                    <li key={k.slug} className={styles.brand}>
                      <Link href={`/brands/${brand.slug}/${k.slug}`} className={styles.cardLink}>
                        {k.plural.charAt(0).toUpperCase() + k.plural.slice(1)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {otherBrands.length > 0 && (
              <>
                <p className={styles.termsLabel}>
                  Besides {brand.name}, we&apos;re authorized for these {plural}
                </p>
                <ul className={styles.brandList}>
                  {otherBrands.map((b) => (
                    <li key={b.slug} className={styles.brand}>
                      <Link href={`/brands/${b.slug}/${appliance.slug}`} className={styles.cardLink}>
                        {b.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      <CTA photo={photoForBrand(brand.slug, appliance.slug)} item={appliance.slug} />
    </>
  );
}
