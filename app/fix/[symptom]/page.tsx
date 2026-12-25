import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS, SERVICES, deliveryShort } from "@/lib/business";
import { SYMPTOMS, symptomBySlug, symptomsByService, type Symptom } from "@/lib/symptoms";
import { APPLIANCE_TYPES } from "@/lib/brands";
import { glossaryBySlug } from "@/lib/glossary";
import { FIELD_NOTES, fieldNoteFor } from "@/lib/field-notes";
import { termLinker } from "@/lib/autolink";
import { SAMPLE, SAMPLE_PHRASE, paceDisplay } from "@/lib/shares";
import { pageMeta } from "@/lib/seo";
import { serviceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { OpenHelper } from "@/components/helper/OpenHelper";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA, ctaBodyFor } from "@/components/sections/CTA";
import { FromTheBlog } from "@/components/content/FromTheBlog";
import { LinkedText } from "@/components/content/LinkedText";
import { ShareBars } from "@/components/content/ShareBars";
import type { ImageName } from "@/lib/images";
import styles from "@/components/content/GuidePage.module.css";

const CTA_PHOTO_BY_SERVICE: Record<string, ImageName> = {
  appliance: "kitchen",
  tv: "tv-couch",
  commercial: "restaurant-kitchen",
  audio: "bookshelf-speakers",
};

export function generateStaticParams() {
  // A field note keyed to a slug that doesn't exist would silently never
  // render. Fail the build instead, same as an unknown image name.
  const orphan = Object.keys(FIELD_NOTES).filter((k) => !symptomBySlug(k));
  if (orphan.length) throw new Error(`lib/field-notes.ts has notes for unknown symptoms: ${orphan.join(", ")}`);
  return SYMPTOMS.map((s) => ({ symptom: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ symptom: string }>;
}): Promise<Metadata> {
  const { symptom: slug } = await params;
  const symptom = symptomBySlug(slug);
  if (!symptom) return {};

  const service = SERVICES.find((s) => s.slug === symptom.service)!;
  const note = fieldNoteFor(symptom.slug);
  if (note) {
    return pageMeta({
      title: `${symptom.label}? Causes & checks, Lincoln NE`,
      description: note.tldr,
      path: `/fix/${symptom.slug}`,
    });
  }
  return pageMeta({
    title: symptom.label,
    description: `${symptom.checks} ${
      service.delivery === "in-home"
        ? "In-home service across 200+ zip codes."
        : service.pickup
          ? "Drop off at our Lincoln shop, or we can pick it up."
          : "Drop off at our Lincoln shop."
    }`,
    path: `/fix/${symptom.slug}`,
  });
}

/** Guides that link up to /audio/turntable-repair. */
const TURNTABLE_GUIDES = new Set(["turntable-wont-spin", "turntable-speed", "turntable-skipping", "phono-hum"]);

/** Max sibling guides linked from a guide. /fix lists every guide in full. */
const RELATED_LIMIT = 3;

/**
 * Sibling guides worth linking: the same appliance's other problems, or (TV,
 * audio, commercial) the guides listed next to this one. Never the whole
 * service list, which made every guide in a service end with the same block.
 */
function relatedGuides(symptom: Symptom): { related: Symptom[]; relatedHeading: string } {
  const service = SERVICES.find((s) => s.slug === symptom.service)!;
  const siblings = symptomsByService(symptom.service);
  const appliance = APPLIANCE_TYPES.find(
    (a) => a.symptoms.includes(symptom.slug) && symptom.slug !== "appliance-error-code",
  );
  if (appliance) {
    const related = siblings
      .filter((s) => s.slug !== symptom.slug && appliance.symptoms.includes(s.slug))
      .slice(0, RELATED_LIMIT);
    return { related, relatedHeading: `More ${appliance.label.toLowerCase()} problems` };
  }
  const i = siblings.findIndex((s) => s.slug === symptom.slug);
  const around = [...siblings.slice(i + 1), ...siblings.slice(0, i)];
  return {
    related: around.slice(0, RELATED_LIMIT),
    relatedHeading: `More ${service.title} guides`,
  };
}

/**
 * One page per lib/symptoms.ts entry — the SEO + intent play (redesign plan
 * Phase 3). Each page answers the same three things Triage's answer card
 * does, as a real crawlable URL: do we fix it, how it's delivered, what
 * looking at it costs. No dollar figure — same rule as everywhere else a
 * visitor's coverage isn't known yet (see CLAUDE.md's Content rules).
 */
export default async function SymptomPage({
  params,
}: {
  params: Promise<{ symptom: string }>;
}) {
  const { symptom: slug } = await params;
  const symptom = symptomBySlug(slug);
  if (!symptom) notFound();

  const service = SERVICES.find((s) => s.slug === symptom.service)!;
  const inHome = service.delivery === "in-home";
  const isAudio = symptom.service === "audio";
  const note = fieldNoteFor(symptom.slug);

  const glossaryTerms = (symptom.glossary ?? [])
    .map((s) => glossaryBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const { related, relatedHeading } = relatedGuides(symptom);
  const applianceHub =
    symptom.slug === "appliance-error-code"
      ? undefined
      : APPLIANCE_TYPES.find((a) => a.symptoms.includes(symptom.slug));
  const label = symptom.label.charAt(0).toLowerCase() + symptom.label.slice(1);

  // Terms are linked in reading order: the causes first, then the rest.
  const link = termLinker(symptom.service);
  const linked = (text: string) => <LinkedText>{link(text)}</LinkedText>;
  const causeRows = (note?.causes ?? []).map((c) => ({ label: c.name, share: c.share, note: linked(c.note) }));
  const notBroken = (note?.notBroken ?? []).map((text) => ({ text, linked: linked(text) }));

  // One trail drives the visible <Breadcrumbs> and the JSON-LD both.
  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: service.title, path: `/${service.slug}` },
    { name: symptom.label, path: `/fix/${symptom.slug}` },
  ];

  return (
    <>
      {/* Marked up as the Service this symptom belongs to. Deliberately NOT
          FAQPage: the page isn't rendered as questions and answers, and marking
          up Q&A the visitor can't see is the "written for AI" pattern Google's
          guidance warns against. canonical:false — /appliance owns the Service
          @id, not 14 symptom pages. */}
      <script
        {...jsonLdScript(
          serviceJsonLd(service, { canonical: false }),
          breadcrumbJsonLd(trail),
        )}
      />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            {symptom.label}
            <span className="dot">.</span>
          </h1>
          {note ? (
            <>
              <p className={styles.tldr}>{note.tldr}</p>
              <p className={styles.source}>
                {note.pace
                  ? `From a sample of our Lincoln shop’s ${SAMPLE.year} records. We see ${paceDisplay(note.pace)} “${label}” calls a year.`
                  : `Written from our technicians’ notes on “${label}” repairs.`}
              </p>
              <div className={styles.actions}>
                <Button href="#checks" variant="accent" size="lg">
                  Checks first
                  <Icon name="arrow" size={20} />
                </Button>
                <Button href={BUSINESS.phoneHref} variant="outline" size="lg">
                  <Icon name="phone" size={20} />
                  Call {BUSINESS.phone}
                </Button>
              </div>
            </>
          ) : (
            <>
            <p className={styles.body}>{symptom.checks}</p>

            {symptom.aka.length > 0 && (
              <p className={styles.akaRow}>
                <span className={styles.akaLabel}>Also described as</span>
                {symptom.aka.map((a) => (
                  <span key={a} className={styles.aka}>
                    {a}
                  </span>
                ))}
              </p>
            )}

            <div className={styles.actions}>
              <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
                <Icon name="phone" size={20} />
                {BUSINESS.phone}
              </Button>
              <Button href={`/${service.slug}`} variant="outline" size="lg">
                {service.title}
                <Icon name="arrow" size={20} />
              </Button>
            </div>

            <dl className={styles.meta}>
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>How it works</dt>
                <dd className={styles.metaValue}>
                  {deliveryShort(service)}
                </dd>
              </div>
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>What it costs</dt>
                <dd className={styles.metaValue}>Usually free if covered</dd>
              </div>
              {isAudio && (
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Turnaround</dt>
                  <dd className={styles.metaValue}>1–3 months</dd>
                </div>
              )}
            </dl>

            </>
          )}
        </div>
      </section>

      {note && (
        <>
          <section
            id="checks"
            className={`section ${styles.checksSection}`}
            aria-labelledby="checks-heading"
          >
            <div className={`container ${styles.checksGrid}`}>
              <div className="reveal">
                <h2 id="checks-heading" className={`${styles.h2} display`}>
                  Check these first<span className="dot">.</span>
                </h2>
                <ol className={styles.checks}>
                  {note.checks.map((c) => (
                    <li key={c} className={styles.check}>
                      {c}
                    </li>
                  ))}
                </ol>
                <OpenHelper>Walk me through it</OpenHelper>
              </div>
              <div className={`${styles.stop} reveal`} role="note">
                <p className={styles.stopLabel}>
                  <Icon name="bolt" size={18} />
                  Stop here if
                </p>
                <p className={styles.stopText}>{note.stop}</p>
              </div>
            </div>
          </section>

          <section
            className={`section ${styles.findings}`}
            aria-labelledby="findings-heading"
          >
            <div className="container">
              <h2 id="findings-heading" className={`${styles.h2} display reveal`}>
                What it usually is<span className="dot">.</span>
              </h2>
              <p className={`${styles.lede} reveal`}>
                {note.repaired
                  ? `When “${label}” repairs needed parts in our ${SAMPLE.year} sample, this is what they involved, most common first. One repair often needs more than one part, so the shares add up to more than 100%.`
                  : `We see “${label}” less often, too few repairs to put numbers on. These are the causes our technicians' notes point to.`}
              </p>

              <div className={styles.findingsGrid}>
                <ShareBars
                  sample={note.repaired ?? 0}
                  rows={causeRows}
                />

                {note.notBroken.length > 0 && (
                <div className={`${styles.notBroken} reveal`}>
                  <h3 className={styles.h3}>Sometimes it isn&apos;t broken</h3>
                  <p className={styles.notBrokenLede}>
                    {`What our technicians have also found on “${label}” calls, besides a failed part:`}
                  </p>
                  <ul className={styles.notBrokenList}>
                    {notBroken.map((n) => (
                      <li key={n.text}>{n.linked}</li>
                    ))}
                  </ul>
                  <Link href="/is-this-normal" className={styles.termLink}>
                    What else is normal?
                  </Link>
                </div>
                )}
              </div>

              <p className={styles.method}>
                About these numbers: they come from {SAMPLE_PHRASE}, mostly
                warranty and service-plan work across the brands we&apos;re
                authorized for. Shares count the repairs where we could
                identify the part replaced, and are rounded; yearly figures are
                projected from May to December {SAMPLE.year}. They show what we
                find on machines people call us about. They aren&apos;t a
                national failure rate or a ranking of brands, and your machine
                may be different.
              </p>
            </div>
          </section>
        </>
      )}

      <section className={`section ${styles.detail}`}>
        <div className={`container ${styles.grid}`}>
          <div className="reveal">
            {note ? (
              <>
                <h2 className={`${styles.h2} display`}>
                  Still stuck<span className="dot">?</span>
                </h2>
                <p className={styles.lede}>
                  {`If the checks didn't sort out “${label}”, tell us what you already tried when you call; it saves time ${inHome ? "on the visit" : "at the bench"}. `}
                  <a href={BUSINESS.phoneHref} className={styles.cardLink}>
                    {BUSINESS.phone}
                  </a>
                </p>
              </>
            ) : (
              <>
                <p className="eyebrow">What we&apos;d look at</p>
                <h2 className={`${styles.h2} display`}>
                  How we diagnose it<span className="dot">.</span>
                </h2>
                <p className={styles.lede}>{symptom.checks}</p>
              </>
            )}

            {glossaryTerms.length > 0 && (
              <>
                <p className={styles.termsLabel}>Terms you might hear</p>
                <ul className={styles.brandList}>
                  {glossaryTerms.map((t) => (
                    <li key={t.slug} className={styles.brand}>
                      <Link href={`/glossary#${t.slug}`} className={styles.cardLink}>
                        {t.term}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Not <aside>, see the same landmark note in ServiceDetail.tsx:
              axe flags a nested complementary landmark inside <main>. */}
          <div className={`${styles.card} reveal`}>
            <p className={styles.cardLabel}>Diagnostic fee</p>
            <p className={styles.cardNote}>
              {`Calling about “${label}”? Under a warranty or plan it's typically free to you, though a plan may charge its own service fee. Otherwise it's applied toward the repair if you go ahead. `}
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
              {service.brands.map((b) => (
                <li key={b} className={styles.brand}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section
          className={`section ${styles.related}`}
          aria-labelledby="related-heading"
        >
          <div className="container">
            <div className={`${styles.relatedHead} reveal`}>
              <h2 id="related-heading" className={`${styles.h2} display`}>
                {relatedHeading}
                <span className="dot">.</span>
              </h2>
            </div>

            <ul className={styles.relatedList}>
              {related.map((s) => (
                <li key={s.slug} className={styles.relatedItem}>
                  <Link href={`/fix/${s.slug}`} className={styles.relatedLink}>
                    <span>{s.label}</span>
                    <Icon name="arrow" size={16} className={styles.relatedArrow} />
                  </Link>
                </li>
              ))}
            </ul>

            <div className={styles.moreFoot}>
              <Link href="/fix" className={styles.moreFootLink}>
                All repair guides
                <Icon name="arrow" size={16} />
              </Link>
              <Link href={`/${service.slug}`} className={styles.moreFootLink}>
                Service details
                <Icon name="arrow" size={16} />
              </Link>
              {applianceHub && (
                <Link href={`/appliance/${applianceHub.slug}-repair`} className={styles.moreFootLink}>
                  {applianceHub.label} repair
                  <Icon name="arrow" size={16} />
                </Link>
              )}
              {TURNTABLE_GUIDES.has(symptom.slug) && (
                <Link href="/audio/turntable-repair" className={styles.moreFootLink}>
                  Turntable repair
                  <Icon name="arrow" size={16} />
                </Link>
              )}
              <FromTheBlog path={`/fix/${symptom.slug}`} />
            </div>
          </div>
        </section>
      )}

      <CTA body={ctaBodyFor(service)} photo={CTA_PHOTO_BY_SERVICE[service.slug] ?? "workbench"} item={applianceHub?.slug ?? service.slug} />
    </>
  );
}
