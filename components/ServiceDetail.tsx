import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS, SERVICES, deliveryLabel, deliveryShort } from "@/lib/business";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA, ctaBodyFor } from "@/components/sections/CTA";
import { DiagnosticSlider } from "@/components/DiagnosticSlider";
import { ServiceLinks } from "@/components/ServiceLinks";
import { serviceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { FromTheBlog } from "@/components/content/FromTheBlog";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import type { ImageName } from "@/lib/images";
import { APPLIANCE_TYPES, BRANDS } from "@/lib/brands";
import { SYMPTOMS, symptomsByService } from "@/lib/symptoms";
import { guideHeading } from "@/lib/guide-text";
import { termLinker } from "@/lib/autolink";
import { LinkedText } from "@/components/content/LinkedText";
import { Pictogram } from "@/components/ui/Pictogram";
import { TV_BRANDS } from "@/lib/tv-brands";
import { ProductRecords } from "@/components/content/ProductRecords";
import { PRODUCTS, productRecords } from "@/lib/product-records";
import guide from "@/components/content/GuidePage.module.css";
import styles from "./ServiceDetail.module.css";

const PHOTO_BY_SLUG: Record<string, ImageName> = {
  appliance: "washer",
  tv: "tv-living",
  commercial: "commercial-kitchen",
  audio: "stereo-receiver",
};

const CTA_PHOTO_BY_SLUG: Record<string, ImageName> = {
  appliance: "kitchen-set",
  tv: "sports-bar",
  commercial: "restaurant-kitchen",
  audio: "bookshelf-speakers",
};

/** Page headings: the service and the place, the way people search for it. */
const HEADING: Record<string, string> = {
  appliance: "Appliance repair in Lincoln & Omaha",
  tv: "TV repair in Lincoln",
  commercial: "Commercial microwave repair in Lincoln",
  audio: "Audio equipment repair in Lincoln",
};

/** TV and audio: not every part is an original, so the page says to ask (FAQ #do-you-use-original-manufacturer-parts). */
const PARTS_LINE: Record<string, string> = {
  tv: "Ask what parts will go in before you approve the estimate.",
  audio: "Ask what will go in. On older gear some originals are no longer made, so a matching part may be used.",
};

/** Guides listed under each appliance. The appliance's own page lists them all. */
const GUIDES_PER_APPLIANCE = 4;

/** "Fault-code diagnostics" -> "fault-code diagnostics" inside a sentence. "ECM", "T-Con" and "BJT" keep their capitals. */
const plainCap = (cap: string) => (/^[A-Z][a-z]/.test(cap) ? cap.charAt(0).toLowerCase() + cap.slice(1) : cap);

/** Where a brand name leads: its TV page, its appliance page, or nowhere when it has neither. */
function brandHref(serviceSlug: string, name: string): string | undefined {
  if (serviceSlug === "tv") {
    const tv = TV_BRANDS.find((t) => t.name === name);
    return tv && `/tv/${tv.slug}`;
  }
  if (serviceSlug === "appliance") {
    const brand = BRANDS.find((b) => b.serviceBrands.includes(name));
    return brand && `/brands/${brand.slug}`;
  }
  return undefined;
}

/** What breaks, appliance by appliance, each problem linked to its guide. */
function AppliancesWeFix() {
  return (
    <ul className={styles.machines}>
      {APPLIANCE_TYPES.map((a) => (
        <li key={a.slug} className={`${styles.machine} reveal`}>
          <h3 className={styles.machineName}>
            <Pictogram name={a.slug} className={styles.machineIcon} />
            <Link href={`/appliance/${a.slug}-repair`} className={styles.machineLink}>
              {a.slug === "range" ? "Range and oven repair" : `${a.label} repair`}
            </Link>
          </h3>
          <ul className={styles.problems}>
            {a.symptoms
              .filter((slug) => slug !== "appliance-error-code")
              .slice(0, GUIDES_PER_APPLIANCE)
              .map((slug) => (
                <li key={slug}>
                  <Link href={`/fix/${slug}`} className={styles.problem}>
                    {guideHeading(SYMPTOMS.find((s) => s.slug === slug)!)}
                  </Link>
                </li>
              ))}
          </ul>
        </li>
      ))}
      <li className={`${styles.machine} reveal`}>
        <h3 className={styles.machineName}>
          <Pictogram name="washer" className={styles.machineIcon} />
          <Link href="/appliance/washer-dryer-combo-repair" className={styles.machineLink}>
            Washer-dryer combo repair
          </Link>
        </h3>
        <p className={styles.machineNote}>
          All-in-one machines that wash and dry in one drum, and stacked pairs. Don&apos;t move a stacked pair
          yourself: it can tip.
        </p>
      </li>
    </ul>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const inHome = service.delivery === "in-home";
  const isAudio = service.slug === "audio";
  const isTV = service.slug === "tv";
  const link = termLinker(service.slug);
  const records = service.slug === "appliance" ? [] : productRecords(
    // A TV brand with its own page shows its list there.
    (r) => PRODUCTS[r.product].service === service.slug && !(isTV && TV_BRANDS.some((t) => t.slug === r.brand)),
  );

  // One trail feeds both the visible <Breadcrumbs> and the JSON-LD, so the two
  // can't drift. Closes audit §4h.
  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/${service.slug}` },
  ];

  return (
    <>
      <script {...jsonLdScript(serviceJsonLd(service), breadcrumbJsonLd(trail))} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
          <Breadcrumbs trail={trail} />
          <p className={`eyebrow ${styles.heroEyebrow}`}>
            {deliveryLabel(service)}
          </p>
          <h1 className={`${styles.title} display`}>
            {HEADING[service.slug] ?? service.title}<span className="dot">.</span>
          </h1>
          <p className={styles.tagline}>{service.tagline}</p>
          <p className={styles.body}>{service.description}</p>
          <div className={styles.actions}>
            {/* There is no online booking: the button names what it does. */}
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              Call {BUSINESS.phone}
            </Button>
            {inHome ? (
              <Button href={`mailto:${BUSINESS.email}`} variant="outline" size="lg">
                <Icon name="mail" size={20} />
                Email the shop
              </Button>
            ) : (
              <Button href={BUSINESS.directionsUrl} variant="outline" size="lg">
                <Icon name="pin" size={20} />
                Get directions
              </Button>
            )}
          </div>

          <dl className={styles.meta}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Delivery</dt>
              <dd className={styles.metaValue}>
                {deliveryShort(service)}
              </dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Diagnostic</dt>
              <dd className={styles.metaValue}>Usually free if covered</dd>
            </div>
            {!isTV && (
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>{isAudio ? "Turnaround" : "Parts"}</dt>
                <dd className={styles.metaValue}>{isAudio ? "1–3 months" : "Original (OEM)"}</dd>
              </div>
            )}
            {isTV && (
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>Serves</dt>
                <dd className={styles.metaValue}>{service.audience}</dd>
              </div>
            )}
          </dl>
          </div>
          {/* No `reveal`: above the fold, so it must paint with the HTML. */}
          <div className={styles.heroMedia}>
            <DiagnosticSlider
              name={PHOTO_BY_SLUG[service.slug] ?? "repair-hands"}
              label={service.title}
              priority
            />
          </div>
        </div>
      </section>

      <section className={`section ${styles.specs}`}>
        <div className="container">
          <div className={`${styles.specsHead} reveal`}>
            <h2 className={`${styles.h2} display`}>
              What we fix<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              Pick what yours is doing. Each guide has common causes, what you can safely check, and when to stop and
              call.
            </p>
          </div>

          {service.slug === "appliance" ? (
            <AppliancesWeFix />
          ) : (
            <ul className={guide.relatedList}>
              {symptomsByService(service.slug).map((s) => (
                <li key={s.slug} className={`${guide.relatedItem} reveal`}>
                  <Link href={`/fix/${s.slug}`} className={guide.relatedLink}>
                    {guideHeading(s)}
                    <span className={guide.relatedArrow} aria-hidden="true">
                      <Icon name="arrow" size={18} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {service.slug === "appliance" && (
            <p className={styles.codeLine}>
              Any machine showing a code?{" "}
              <Link href="/fix/appliance-error-code" className={styles.cardLink}>
                What an error code usually means
              </Link>
              .
            </p>
          )}

          <p className={guide.method}>
            We find the cause before we order parts. That work includes{" "}
            {service.capabilities.map((cap, i) => (
              <span key={cap}>
                {i > 0 && (i === service.capabilities.length - 1 ? " and " : ", ")}
                <LinkedText>{link(plainCap(cap))}</LinkedText>
              </span>
            ))}
            .
          </p>
          {isTV && <ProductRecords records={records} compact />}
        </div>
      </section>

      {!isTV && <ProductRecords records={records} />}

      <section className={`section ${styles.detail}`}>
        <div className={`container ${styles.grid}`}>
          <div className="reveal">
            <p className="eyebrow">How it works</p>
            <h2 className={`${styles.h2} display`}>
              What to expect<span className="dot">.</span>
            </h2>
            <ul className={styles.points}>
              <li className={styles.point}>
                <Icon name="check" size={22} />
                <span>
                  {inHome
                    ? "We schedule a convenient time window and come to you."
                    : service.pickup
                      ? "Walk in during shop hours, no appointment needed to drop off. Can't bring it in? Call and we can pick it up from your location."
                      : "Walk in during shop hours, no appointment needed to drop off."}
                </span>
              </li>
              <li className={styles.point}>
                <Icon name="check" size={22} />
                <span>
                  Root-cause diagnosis, then a written estimate before any work
                  begins.
                </span>
              </li>
              <li className={styles.point}>
                <Icon name="check" size={22} />
                <span>{PARTS_LINE[service.slug] ?? "Repairs completed with original manufacturer parts."}</span>
              </li>
              {isAudio && (
                <li className={styles.point}>
                  <Icon name="clock" size={22} />
                  <span>
                    Audio is our deepest specialty and stays in high demand,
                    so turnaround typically runs 1–3 months.
                  </span>
                </li>
              )}
              {isAudio && (
                <li className={styles.point}>
                  <Icon name="arrow" size={22} />
                  <span>
                    Record player acting up?{" "}
                    <Link href="/audio/turntable-repair" className={styles.cardLink}>
                      Turntable &amp; record player repair
                    </Link>
                  </span>
                </li>
              )}
            </ul>
          </div>

          {/* Not <aside>: axe's landmark-complementary-is-top-level flags a
              complementary landmark nested inside <main> (app/layout.tsx renders
              every route inside <main id="main">), this card is part of the
              page's own content flow, not a page-level sidebar, so it shouldn't
              claim a nested landmark role. */}
          <div className={`${styles.card} reveal`}>
            <p className={styles.cardLabel}>Diagnostic fee</p>
            <p className={styles.cardNote}>
              Covered by a warranty or plan? It&apos;s typically free, though a plan may charge its own service fee. Otherwise it&apos;s applied toward your repair if you go ahead.{" "}
              <Link href="/home-warranty" className={styles.cardLink}>
                Check your coverage
              </Link>
              {" "}or{" "}
              <Link href="/faq#what-does-a-diagnostic-cost" className={styles.cardLink}>
                see exact pricing
              </Link>
              .
            </p>
            <hr className={styles.cardDivider} />
            <p className={styles.cardLabel}>Authorized brands</p>
            <ul className={styles.brandList}>
              {service.brands.map((b) => {
                const href = brandHref(service.slug, b);
                return (
                  <li key={b} className={styles.brand}>
                    {href ? (
                      <Link href={href} className={styles.cardLink}>
                        {b}
                      </Link>
                    ) : (
                      b
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {isTV && (
        <section className={`section ${styles.b2b}`} aria-labelledby="tv-business-heading">
          <div className={`container ${styles.grid}`}>
            <div className="reveal">
              <p className="eyebrow">For Bars, Restaurants &amp; Gyms</p>
              <h2 id="tv-business-heading" className={`${styles.h2} display`}>
                Running screens all day is a different job<span className="dot">.</span>
              </h2>
              <p className={styles.lede}>
                A homeowner replacing one living-room TV and a bar running a dozen
                screens through last call aren&apos;t the same repair. A dark screen on a game night costs you more than it costs them. Bring it to the shop, and we diagnose it before you decide.
              </p>
              <ul className={styles.points}>
                <li className={styles.point}>
                  <Icon name="tv" size={22} />
                  <span>
                    From the lobby TV to every screen behind the bar, one shop,
                    one number to call.
                  </span>
                </li>
                <li className={styles.point}>
                  <Icon name="clock" size={22} />
                  <span>
                    A diagnosis and a written estimate first, so you can compare the repair with a new screen before you approve it. The diagnostic fee goes toward the repair if you go ahead, and normally still applies if you don&apos;t.
                  </span>
                </li>
                <li className={styles.point}>
                  <Icon name="shield" size={22} />
                  <span>
                    Screens left on one channel or menu all day can get burn-in. Changing what&apos;s on them helps.
                  </span>
                </li>
              </ul>
            </div>

            <div className={`${styles.card} reveal`}>
              <p className={styles.cardLabel}>For your business</p>
              <p className={styles.cardNote}>
                Tell us how many screens you have, and the make and model of the one that&apos;s down. We&apos;ll tell you what we need to look at it.
              </p>
              <hr className={styles.cardDivider} />
              <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
                <Icon name="phone" size={20} />
                {BUSINESS.phone}
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Closes the dead-end: before this, the only way off a service detail page
          was /contact or the phone number. Lateral links to the other three
          specialties, plus the two routes up, the /services hub and the coverage
          check most visitors should make before paying out of pocket. */}
      <section className={`section ${styles.more}`} aria-labelledby="more-heading">
        <div className="container">
          <div className={`${styles.moreHead} reveal`}>
            <h2 id="more-heading" className={`${styles.h2} display`}>
              We fix more than this<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              One shop, four specialties. If something else at home or in a business kitchen has stopped working, ask
              us about that too.
            </p>
          </div>

          <ServiceLinks exclude={service.slug} />

          <div className={styles.moreFoot}>
            <Link href="/services" className={styles.moreFootLink}>
              All repair services
              <Icon name="arrow" size={16} />
            </Link>
            <Link href="/home-warranty" className={styles.moreFootLink}>
              Check if it&apos;s already covered
              <Icon name="arrow" size={16} />
            </Link>
            <Link href="/dealers" className={styles.moreFootLink}>
              Dealers, landlords and businesses
              <Icon name="arrow" size={16} />
            </Link>
            <FromTheBlog path={`/${service.slug}`} />
          </div>
        </div>
      </section>

      <CTA body={ctaBodyFor(service)} photo={CTA_PHOTO_BY_SLUG[service.slug] ?? "workbench"} item={service.slug} />
    </>
  );
}
