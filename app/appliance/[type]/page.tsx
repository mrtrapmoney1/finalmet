import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import { SYMPTOMS } from "@/lib/symptoms";
import { fieldNoteFor } from "@/lib/field-notes";
import { APPLIANCE_TYPES, BRANDS, appliancePagesFor, symptomsFor, joinList, type ApplianceType } from "@/lib/brands";
import { SERVICE_AREA_PAGES } from "@/lib/service-area";
import { SAMPLE, shareDisplay } from "@/lib/shares";
import { photoForAppliance } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { brandServiceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { FromTheBlog } from "@/components/content/FromTheBlog";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import { ShareBars } from "@/components/content/ShareBars";
import styles from "@/components/content/GuidePage.module.css";

/* One page per appliance type ("refrigerator repair", "dryer repair lincoln
   ne"): the searches with the most impressions and no page that names them.
   Everything on it is read from lib/ (symptoms, field notes, brands, area
   records), so each page differs by its own data, never by a swapped word. */

export const dynamicParams = false;

const SUFFIX = "-repair";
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
  const guides = symptomsFor(appliance, SYMPTOMS).filter((s) => s.slug !== "appliance-error-code");
  return pageMeta({
    title: `${nameOf(appliance)} Repair in Lincoln & Omaha, NE`,
    description: `In-home repair for ${appliance.plural} across Lincoln, Omaha and 200+ zip codes. ${guides
      .slice(0, 3)
      .map((s) => s.label)
      .join(", ")}: what it usually is, and what to check first.`,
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
  const areaRows = SERVICE_AREA_PAGES.flatMap((a) => {
    const row = a.record.byAppliance.find((r) => r.appliance === appliance.slug);
    return row ? [{ label: a.name, shown: shareDisplay(row.share, a.record.visits) }] : [];
  });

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
            We come to you: in-home repair for {appliance.plural} from our {BUSINESS.city} shop
            across Lincoln, Omaha and 200+ zip codes in Nebraska and western Iowa. The{" "}
            {lower} problems below come with what our {SAMPLE.year} repair records usually
            traced them to, and what to check before booking.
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
                    <span className={styles.cardNote}>Usually: {p.causes.join(" · ")}</span>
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
        </div>
      </section>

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
            </div>
          </div>
          {areaRows.length > 0 && (
            <div className={`${styles.card} reveal`}>
              <p className={styles.cardLabel}>
                {sentence} share of our in-home visits, {SAMPLE.year}
              </p>
              <ShareBars sample={SAMPLE.tickets} rows={areaRows} />
              <p className={styles.cardNote}>
                <Link href="/service-area" className={`${styles.cardLink} tap`}>
                  Check your zip code
                </Link>
              </p>
            </div>
          )}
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
