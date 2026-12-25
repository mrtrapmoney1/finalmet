import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS, SERVICES } from "@/lib/business";
import {
  SERVICE_AREA_PAGES,
  SERVED_CITIES,
  serviceAreaBySlug,
  zipsForArea,
  milesBetween,
} from "@/lib/service-area";
import { APPLIANCE_TYPES, BRANDS, joinList, type ApplianceSlug } from "@/lib/brands";
import { SAMPLE, mixDisplay, paceDisplay } from "@/lib/shares";
import { TownZips } from "@/components/content/TownZips";
import { ZipChecker } from "@/components/ZipChecker";
import { groupByTown } from "@/lib/zip-towns";
import { ShareBars } from "@/components/content/ShareBars";
import { photoForArea } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { localServiceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import styles from "@/components/content/GuidePage.module.css";

type Params = { params: Promise<{ area: string }> };

/** Authorized appliance brands: named on the page and in its Service markup. */
const APPLIANCE_BRANDS = SERVICES.find((s) => s.slug === "appliance")!.brands;

export function generateStaticParams() {
  return SERVICE_AREA_PAGES.map((a) => ({ area: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const area = serviceAreaBySlug((await params).area);
  if (!area) return {};
  const where = joinList(area.record.towns.slice(0, 4));
  return pageMeta({
    // "Southeast Nebraska, NE" would repeat the state.
    title: `Appliance repair in ${area.name.endsWith("Nebraska") ? area.name : `${area.name}, ${area.state}`}`,
    description: `In-home appliance repair in ${where}, ${zipsForArea(area).length} zip codes. Projected at ${paceDisplay(area.record.pace)} home visits a year, most often for ${joinList(area.record.byAppliance.slice(0, 2).map((r) => applianceName(r.appliance).toLowerCase()))}. Authorized for Samsung, LG, GE Appliances and more.`,
    path: `/service-area/${area.slug}`,
  });
}

const RATE_LABEL = {
  "lincoln-omaha": "Lincoln/Omaha rate",
  extended: "Extended-area rate",
} as const;

/** "refrigerator" -> "Refrigerators", for the visit-count rows. */
function applianceName(slug: ApplianceSlug): string {
  const plural = APPLIANCE_TYPES.find((a) => a.slug === slug)!.plural;
  return plural.charAt(0).toUpperCase() + plural.slice(1);
}

export default async function AreaPage({ params }: Params) {
  const area = serviceAreaBySlug((await params).area);
  if (!area) notFound();

  const zips = zipsForArea(area);
  const places = SERVED_CITIES.filter((c) => area.cities.includes(c.name) && c.geo);
  const isHome = area.slug === "lincoln";
  const miles = places[0]?.geo ? milesBetween(BUSINESS.geo, places[0].geo) : undefined;
  const others = SERVICE_AREA_PAGES.filter((a) => a.slug !== area.slug);
  const { record } = area;
  const article = /^[AEIOU]/.test(area.name) ? "an" : "a";
  const Article = article === "an" ? "An" : "A";

  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Service Area", path: "/service-area" },
    { name: area.name, path: `/service-area/${area.slug}` },
  ];

  return (
    <>
      <script {...jsonLdScript(localServiceJsonLd(area, APPLIANCE_BRANDS), breadcrumbJsonLd(trail))} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <p className={`eyebrow ${styles.heroEyebrow}`}>In-home appliance repair</p>
          <h1 className={`${styles.title} display`}>
            Appliance repair in {area.name}
            <span className="dot">.</span>
          </h1>
          <p className={styles.body}>{area.intro}</p>
          {area.cities.length > 1 && (
            <p className={styles.akaRow}>
              <span className={styles.akaLabel}>Including</span>
              {area.cities.map((c) => (
                <span key={c} className={styles.aka}>
                  {c}
                </span>
              ))}
            </p>
          )}
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="#zips" variant="outline" size="lg">
              Check my zip
            </Button>
          </div>
          <dl className={styles.meta}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Towns</dt>
              <dd className={styles.metaValue}>{groupByTown(zips).length} covered</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Home visits a year</dt>
              <dd className={styles.metaValue}>{paceDisplay(record.pace, true)}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>In-home visit</dt>
              <dd className={styles.metaValue}>
                {area.rate ? RATE_LABEL[area.rate] : "Rate confirmed when you book"}
              </dd>
            </div>
            {!isHome && miles !== undefined && (
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>From our shop</dt>
                <dd className={styles.metaValue}>About {miles} miles</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <section className={`section ${styles.findings}`} aria-labelledby="record-heading">
        <div className={`container ${styles.findingsGrid}`}>
          <div>
            <h2 id="record-heading" className={`${styles.h2} display reveal`}>
              What {area.name} calls us about
              <span className="dot">.</span>
            </h2>
            <p className={`${styles.lede} reveal`}>{record.mix}</p>
            <ShareBars
              sample={record.visits}
              rows={mixDisplay(
                record.byAppliance.map((row) => ({ label: applianceName(row.appliance), share: row.share })),
                record.visits,
              )}
            />
          </div>
          <div className={`${styles.notBroken} reveal`}>
            <h3 className={styles.h3}>Towns we visit most around {area.name}</h3>
            <p className={styles.notBrokenLede}>Most visited first.</p>
            <ul className={styles.brandList}>
              {record.towns.map((t) => (
                <li key={t} className={styles.brand}>
                  {t}
                </li>
              ))}
            </ul>
            {record.pattern && <p className={styles.method}>{record.pattern}</p>}
          </div>
        </div>
        <div className="container">
          <p className={styles.method}>
            From a sample of our {SAMPLE.year} in-home visits to {area.name}-area zip codes,
            drop-offs left out. Shares are rounded; visits a year is projected from May to
            December {SAMPLE.year}. &ldquo;Everything else&rdquo; groups appliances with fewer than 20{" "}
            {area.name} visits, microwaves, and tickets with no appliance type recorded. For what usually breaks on each appliance, see the{" "}
            <Link href="/fix" className={styles.cardLink}>
              repair guides
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={`section ${styles.detail}`}>
        <div className={`container ${styles.grid}`}>
          <div className={`${styles.card} reveal`}>
            <p className={styles.cardLabel}>Diagnostic fee around {area.name}</p>
            <p className={styles.cardNote}>
              {area.rate === "lincoln-omaha" &&
                `Most ${area.name} visits fall under the Lincoln/Omaha diagnostic fee; for the farthest towns on the list, we confirm the tier when you book. `}
              {area.rate === "extended" &&
                `${area.name} is outside the Lincoln/Omaha metro, so visits here typically fall under the extended-area diagnostic fee; we confirm the tier when you book. `}
              {!area.rate && `We confirm the ${area.name} diagnostic fee tier, Lincoln/Omaha or extended area, when you book. `}
              Under a warranty or plan, the diagnostic fee is typically covered, though a plan may charge
              its own service fee. Otherwise it counts toward the repair if you go ahead.{" "}
              <Link href="/faq#what-does-a-diagnostic-cost" className={styles.cardLink}>
                The exact figures
              </Link>
              .
            </p>
            <hr className={styles.cardDivider} />
            <p className={styles.cardLabel}>Warranty work in {area.name}</p>
            <p className={styles.cardNote}>
              {`${Article} ${area.name} warranty claim for ${joinList(APPLIANCE_BRANDS)} (our `}
              <Link href="/brands" className={styles.cardLink}>
                authorized brands
              </Link>
              ) can be sent to us by the manufacturer. For any other brand, {article} {area.name} repair
              uses original manufacturer parts.
            </p>
            <ul className={styles.brandLinks}>
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link href={`/brands/${b.slug}`} className={styles.cardLink}>
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${styles.card} reveal`}>
            <p className={styles.cardLabel}>A TV, receiver or commercial microwave from {area.name}?</p>
            <p className={styles.cardNote}>
              {isHome
                ? "Those are bench repairs, so bring them to the shop during "
                : `Those are bench repairs done in Lincoln${miles !== undefined ? `, about ${miles} miles from ${area.name}` : ""}, so they don't come out on ${article} ${area.name} visit. Bring them in during `}
              {BUSINESS.hoursShort}.{" "}
              <a href={BUSINESS.directionsUrl} className={styles.cardLink}>
                Get directions
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="zips" className={`section ${styles.related}`} aria-labelledby="zips-heading">
        <div className="container">
          <h2 id="zips-heading" className={`${styles.h2} display reveal`}>
            Do we come to you<span className="dot">?</span>
          </h2>
          <ZipChecker />
          <details className={styles.allTowns}>
            <summary>Every town we cover around {area.name}</summary>
            <TownZips zips={zips} />
          </details>
          {area.counties.length > 0 && (
            <p className={styles.method}>
              {area.name} counties: {joinList(area.counties)}.
            </p>
          )}
          <div className={styles.moreFoot}>
            {others.map((o) => (
              <Link key={o.slug} href={`/service-area/${o.slug}`} className={styles.moreFootLink}>
                {o.name}
                <Icon name="arrow" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA photo={photoForArea(area.slug)} />
    </>
  );
}
