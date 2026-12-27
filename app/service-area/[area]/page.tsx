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
import { APPLIANCE_TYPES, BRANDS, joinList } from "@/lib/brands";
import { TownZips } from "@/components/content/TownZips";
import { ZipChecker } from "@/components/ZipChecker";
import { groupByTown } from "@/lib/zip-towns";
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
  return pageMeta({
    // "Southeast Nebraska, NE" would repeat the state.
    title: `Appliance repair in ${area.name.endsWith("Nebraska") ? area.name : `${area.name}, ${area.state}`}`,
    description: area.description,
    path: `/service-area/${area.slug}`,
  });
}

const RATE_LABEL = {
  "lincoln-omaha": "Lincoln/Omaha rate",
  extended: "Extended-area rate",
} as const;

export default async function AreaPage({ params }: Params) {
  const area = serviceAreaBySlug((await params).area);
  if (!area) notFound();

  const zips = zipsForArea(area);
  const places = SERVED_CITIES.filter((c) => area.cities.includes(c.name) && c.geo);
  const townCount = groupByTown(zips).length;
  /** The page already names its own city in the title. */
  const alsoIn = area.cities.filter((c) => c !== area.name);
  const isHome = area.slug === "lincoln";
  const miles = places[0]?.geo ? milesBetween(BUSINESS.geo, places[0].geo) : undefined;
  const others = SERVICE_AREA_PAGES.filter((a) => a.slug !== area.slug);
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
          <p className={`eyebrow ${styles.heroEyebrow}`}>In-home service in {area.state === "IA" ? "Iowa" : "Nebraska"}</p>
          <h1 className={`${styles.title} display`}>
            Appliance repair in {area.name}
            <span className="dot">.</span>
          </h1>
          <p className={styles.body}>{area.intro}</p>
          {alsoIn.length > 0 && (
            <p className={styles.akaRow}>
              <span className={styles.akaLabel}>Including</span>
              {alsoIn.map((c) => (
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
              <dd className={styles.metaValue}>{townCount} covered</dd>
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

      <section className={`section ${styles.findings}`} aria-labelledby="towns-heading">
        <div className={`container ${styles.findingsGrid}`}>
          <div>
            <h2 id="towns-heading" className={`${styles.h2} display reveal`}>
              Towns we come to<span className="dot">.</span>
            </h2>
            <ul className={`${styles.brandList} reveal`}>
              {area.towns.map((t) => (
                <li key={t} className={styles.brand}>
                  {t}
                </li>
              ))}
            </ul>
            <p className={styles.method}>
              These are some of the {townCount} towns we cover. Not on the list?{" "}
              <a href="#zips" className={styles.cardLink}>
                Check your zip code
              </a>
              .
            </p>
          </div>
          <div className={`${styles.notBroken} reveal`}>
            <h3 className={styles.h3}>What we fix in {area.name}</h3>
            <ul className={styles.brandList}>
              {APPLIANCE_TYPES.map((a) => (
                <li key={a.slug} className={styles.brand}>
                  <Link href={`/appliance/${a.slug}-repair`} className={styles.cardLink}>
                    {a.plural.charAt(0).toUpperCase() + a.plural.slice(1)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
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
            <p className={styles.cardLabel}>If you smell gas</p>
            <p className={styles.cardNote}>
              Get everyone outside right away. Don&apos;t touch a light switch or use a phone on the way out. From a safe
              distance, call 911.{" "}
              {area.gas ? (
                <>
                  In {area.gas.place}, also call{" "}
                  <a href={area.gas.href} className={styles.cardLink}>
                    {area.gas.company}
                  </a>{" "}
                  at{" "}
                  <a href={`tel:+1${area.gas.phone.replace(/\D/g, "")}`} className={`${styles.cardLink} ${styles.phone}`}>
                    {area.gas.phone}
                  </a>
                  {`. Stay out until ${area.gas.company} or emergency responders say it's safe, then call us about the appliance.`}
                </>
              ) : (
                "Stay out until the gas company or emergency responders say it's safe, then call us about the appliance."
              )}
            </p>
            <hr className={styles.cardDivider} />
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
              {area.name} is in {joinList(area.counties)}.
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
