import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import { SYMPTOMS } from "@/lib/symptoms";
import { fieldNoteFor } from "@/lib/field-notes";
import { APPLIANCE_TYPES, BRANDS, appliancePagesFor, symptomsFor, joinList, type ApplianceType } from "@/lib/brands";
import { SERVICE_AREA_PAGES } from "@/lib/service-area";
import { IN_HOME_MIX } from "@/lib/in-home-mix";
import { SOURCE_PHRASE } from "@/lib/shares";
import { photoForAppliance } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { brandServiceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { FromTheBlog } from "@/components/content/FromTheBlog";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import { ProductRecords } from "@/components/content/ProductRecords";
import { productRecords, tierOf, type ProductKey } from "@/lib/product-records";
import { ShareBars } from "@/components/content/ShareBars";
import styles from "@/components/content/GuidePage.module.css";

/* One page per appliance type ("refrigerator repair", "dryer repair lincoln
   ne"): the searches with the most impressions and no page that names them.
   Everything on it is read from lib/ (symptoms, field notes, brands, area
   records), so each page differs by its own data, never by a swapped word. */

export const dynamicParams = false;

const SUFFIX = "-repair";
/** Products without a page of their own that belong on an appliance page. */
const ALSO: Partial<Record<ApplianceType["slug"], ProductKey[]>> = { range: ["wall-oven", "cooktop"], refrigerator: ["freezer"] };
/** Search descriptions, one per machine: what it's doing, in the words people use. */
const DESCRIPTION: Record<ApplianceType["slug"], string> = {
  washer: "In-home washer repair in Lincoln, Omaha and 200+ zip codes. Won't spin, won't drain, leaking or banging: common causes, and what to check before you book.",
  dryer: "In-home dryer repair in Lincoln, Omaha and 200+ zip codes. No heat, won't start, squealing or thumping: common causes, and what to check before you book.",
  refrigerator: "In-home refrigerator repair in Lincoln, Omaha and 200+ zip codes. Not cooling, leaking, noisy or no ice: common causes, and what to check before you book.",
  dishwasher: "In-home dishwasher repair in Lincoln, Omaha and 200+ zip codes. Won't drain, won't start, leaking or not cleaning: common causes, and what to check first.",
  range: "In-home range and oven repair in Lincoln, Omaha and 200+ zip codes. Burner or oven won't heat: common causes, and what to check before you book.",
};
/** Ranges are searched as "oven repair" as often as "range repair". */
const NAME: Partial<Record<ApplianceType["slug"], string>> = { range: "Range & Oven" };
const nameOf = (a: ApplianceType) => NAME[a.slug] ?? a.label;

const bySlug = (param: string) =>
  param.endsWith(SUFFIX) ? APPLIANCE_TYPES.find((a) => `${a.slug}${SUFFIX}` === param) : undefined;

export function generateStaticParams() {
  return APPLIANCE_TYPES.map((a) => ({ type: `${a.slug}${SUFFIX}` }));
}

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const appliance = bySlug((await params).type);
  if (!appliance) return {};
  return pageMeta({
    title: `${nameOf(appliance)} Repair in Lincoln & Omaha, NE`,
    description: DESCRIPTION[appliance.slug],
    path: `/appliance/${appliance.slug}${SUFFIX}`,
  });
}

export default async function ApplianceTypePage({ params }: { params: Promise<{ type: string }> }) {
  const appliance = bySlug((await params).type);
  if (!appliance) notFound();

  const name = nameOf(appliance);
  const lower = name.toLowerCase();
  /** The single machine, for "your dryer" phrasing ("range", not "range & oven"). */
  const item = appliance.label.toLowerCase();
  const sentence = name.charAt(0) + lower.slice(1);
  const symptoms = symptomsFor(appliance, SYMPTOMS).filter((s) => s.slug !== "appliance-error-code");
  const problems = symptoms.map((s) => ({
    slug: s.slug,
    label: s.label,
    causes: (fieldNoteFor(s.slug)?.causes ?? []).slice(0, 3).map((c) => c.name),
  }));
  const notBroken = symptoms.flatMap((s) => fieldNoteFor(s.slug)?.notBroken ?? []).slice(0, 4);
  const brands = BRANDS.filter((b) => b.appliances.includes(appliance.slug)).map((b) => ({
    name: b.name,
    href: appliancePagesFor(b).includes(appliance.slug) ? `/brands/${b.slug}/${appliance.slug}` : `/brands/${b.slug}`,
  }));
  const share = IN_HOME_MIX.byAppliance.find((r) => r.appliance === appliance.slug);
  const also = productRecords((r) => !r.brand && (ALSO[appliance.slug]?.includes(r.product) ?? false));
  /** Products with parts worth listing get a section. A bare name is one line under the problems. */
  const alsoListed = also.some((r) => tierOf(r) !== 3);

  const path = `/appliance/${appliance.slug}${SUFFIX}`;
  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Appliance Repair", path: "/appliance" },
    { name: `${name} Repair`, path },
  ];

  return (
    <>
      <script
        {...jsonLdScript(
          brandServiceJsonLd({
            name: `${name} Repair`,
            description: `In-home ${appliance.plural} repair from ${BUSINESS.city}, NE.`,
            brands: BRANDS.filter((b) => b.appliances.includes(appliance.slug)).flatMap((b) => b.serviceBrands),
          }),
          breadcrumbJsonLd(trail),
        )}
      />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            {name} repair<span className="dot">.</span>
          </h1>
          <p className={styles.tldr}>
            We come to you: in-home repair for {appliance.plural} across Lincoln, Omaha and 200+ zip codes in Nebraska
            and western Iowa. Find what your {item} is doing below, with common causes and what to check before you book.
          </p>
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="#problems" variant="outline" size="lg">
              What&apos;s it doing?
              <Icon name="arrow" size={20} />
            </Button>
          </div>
          <dl className={styles.meta}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>How it works</dt>
              <dd className={styles.metaValue}>We come to you</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>What it costs</dt>
              <dd className={styles.metaValue}>
                <Link href="/home-warranty" className={`${styles.cardLink} tap`}>
                  Usually free if covered
                </Link>
              </dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Parts</dt>
              <dd className={styles.metaValue}>Original (OEM)</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="problems" className={`section ${styles.findings}`} aria-labelledby="problems-heading">
        <div className="container">
          <h2 id="problems-heading" className={`${styles.h2} display reveal`}>
            What your {item} is doing<span className="dot">.</span>
          </h2>
          <ul className={styles.relatedList}>
            {problems.map((p) => (
              <li key={p.slug} className={`${styles.relatedItem} reveal`}>
                <Link href={`/fix/${p.slug}`} className={styles.relatedLink}>
                  <span>
                    <strong>{p.label}</strong>
                    <br />
                    <span className={styles.cardNote}>Common causes: {p.causes.join(" · ")}</span>
                  </span>
                  <span className={styles.relatedArrow} aria-hidden="true">
                    <Icon name="arrow" size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.method}>
            Showing an error code instead?{" "}
            <Link href="/fix/appliance-error-code" className={styles.cardLink}>
              What a {item} error code usually means
            </Link>
            .
          </p>
          {!alsoListed && <ProductRecords records={also} compact />}
        </div>
      </section>

      {alsoListed && <ProductRecords records={also} />}

      {notBroken.length > 0 && (
        <section className={`section ${styles.checksSection}`} aria-labelledby="fine-heading">
          <div className="container">
            <div className={`${styles.notBroken} reveal`}>
              <h2 id="fine-heading" className={styles.h3}>
                {sentence} calls that didn&apos;t need a new part
              </h2>
              <ul className={styles.notBrokenList}>
                {notBroken.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className={`section ${styles.detail}`}>
        <div className={`container ${styles.grid}`}>
          <div className="reveal">
            <h2 className={`${styles.h2} display`}>
              Authorized {lower} brands<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              We&apos;re an authorized servicer for {joinList(brands.map((b) => b.name))}{" "}
              {appliance.plural}, and we source OEM parts for other makes.
            </p>
            <ul className={styles.brandList}>
              {brands.map((b) => (
                <li key={b.name} className={styles.brand}>
                  <Link href={b.href} className={styles.cardLink}>
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className={styles.moreFoot}>
              <Link href="/is-this-normal" className={styles.moreFootLink}>
                Is this normal?
                <Icon name="arrow" size={16} />
              </Link>
              <FromTheBlog path={`/appliance/${appliance.slug}-repair`} />
              {(appliance.slug === "washer" || appliance.slug === "dryer") && (
                <Link href="/appliance/washer-dryer-combo-repair" className={styles.moreFootLink}>
                  Washer-dryer combo repair
                  <Icon name="arrow" size={16} />
                </Link>
              )}
            </div>
          </div>
          <div className={`${styles.card} reveal`}>
            {share && (
              <>
                <p className={styles.cardLabel}>Share of our in-home calls</p>
                <ShareBars
                  sample={IN_HOME_MIX.visits}
                  rows={[{ label: appliance.plural.charAt(0).toUpperCase() + appliance.plural.slice(1), share: share.share }]}
                />
                <p className={styles.cardNote}>
                  {`In-home calls for ${appliance.plural}, all areas together. Rounded, from ${SOURCE_PHRASE}.`}
                </p>
                <hr className={styles.cardDivider} />
              </>
            )}
            <p className={styles.cardLabel}>Where we come to you</p>
            <ul className={styles.brandLinks}>
              {SERVICE_AREA_PAGES.map((a) => (
                <li key={a.slug}>
                  <Link href={`/service-area/${a.slug}`} className={styles.cardLink}>
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTA
        heading={`${name} down?`}
        body={`Call the shop with the ${item}'s make and what it's doing. We'll book the visit.`}
        photo={photoForAppliance(appliance.slug)}
        item={appliance.slug}
      />
    </>
  );
}
