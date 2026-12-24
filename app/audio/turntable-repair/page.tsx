import Link from "next/link";
import { BUSINESS, SERVICES } from "@/lib/business";
import { symptomBySlug } from "@/lib/symptoms";
import { fieldNoteFor } from "@/lib/field-notes";
import { pageMeta } from "@/lib/seo";
import { businessRef, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import styles from "@/components/content/GuidePage.module.css";

/* The page for "record player repair" / "turntable repair" searches, which
   Search Console shows with hundreds of impressions and no page of ours that
   names them. Every fact comes from the audio service in lib/business.ts or
   from the turntable and phono field notes (cause names are read from there,
   never retyped), so nothing here is invented. */

const PATH = "/audio/turntable-repair";
const TITLE = "Turntable & Record Player Repair";

export const metadata = pageMeta({
  title: `${TITLE}, Lincoln NE`,
  description:
    "Turntable and record player repair at our Lincoln, NE shop: belts and idler wheels, speed, tonearm and cueing, phono hum and preamps, VTA and azimuth alignment. Walk-in drop-off.",
  path: PATH,
});

/** The turntable-side guides, in the order a record player usually fails. */
const GUIDES = ["turntable-wont-spin", "turntable-speed", "turntable-skipping", "phono-hum"] as const;

const PROBLEMS = GUIDES.map((slug) => {
  const symptom = symptomBySlug(slug);
  const note = fieldNoteFor(slug);
  if (!symptom || !note) throw new Error(`turntable-repair: no symptom or field note for "${slug}"`);
  return { slug, label: symptom.label, causes: note.causes.slice(0, 3).map((c) => c.name) };
});

const audio = SERVICES.find((s) => s.slug === "audio");
if (!audio) throw new Error("turntable-repair: no audio service in lib/business.ts");

/* The bench work, in plain words. Each line maps to an audio capability or a
   repair recorded in the turntable/phono field notes. */
const WORK = [
  { name: "Drive", text: "New belts, idler wheels and tires; the motor and drive mechanism cleaned and relubricated." },
  { name: "Speed", text: "Speed recalibrated on belt- and idler-drive tables, so records play at the right speed." },
  { name: "Tonearm", text: "Cueing and set-down mechanisms repaired; VTA and azimuth aligned to the cartridge." },
  { name: "Phono stage", text: "RIAA phono preamp service, with ESR testing of the capacitors behind most hum." },
] as const;

/* Owner-safe checks, condensed from the four field notes' own `checks`. */
const QUICK_CHECKS = [
  "Belt seated on the motor pulley and the platter, not stretched or slipped off.",
  "Speed selector set for the record, and the tonearm fully in its rest.",
  "Ground wire on the receiver or preamp's ground post, and the table in the phono input.",
  "The turntable sitting level, and the stylus clean and not worn.",
] as const;

export default function TurntableRepairPage() {
  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: audio!.title, path: "/audio" },
    { name: TITLE, path: PATH },
  ];

  return (
    <>
      <script
        {...jsonLdScript(
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: TITLE,
            serviceType: "Turntable repair",
            description: metadata.description,
            provider: businessRef(),
            areaServed: { "@type": "City", name: BUSINESS.city },
            serviceOutput: "Shop drop-off repair",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${TITLE} work`,
              itemListElement: WORK.map((w) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: `${w.name}: ${w.text}` },
              })),
            },
          },
          breadcrumbJsonLd(trail),
        )}
      />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Turntable &amp; record player repair<span className="dot">.</span>
          </h1>
          <p className={styles.tldr}>
            Turntables are bench work at our {BUSINESS.city} shop: belts and idler
            wheels, speed, tonearms and cueing, and the phono stage behind them.
            Audio is our deepest specialty, and record players are a regular part
            of it.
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
              <dd className={styles.metaValue}>Walk-in drop-off</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>What it costs</dt>
              <dd className={styles.metaValue}>
                <Link href="/faq#what-does-a-diagnostic-cost" className={styles.cardLink}>
                  Depends on coverage
                </Link>
              </dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Turnaround</dt>
              <dd className={styles.metaValue}>Typically 1–3 months</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="problems" className={`section ${styles.findings}`} aria-labelledby="problems-heading">
        <div className="container">
          <h2 id="problems-heading" className={`${styles.h2} display reveal`}>
            What it&apos;s doing<span className="dot">.</span>
          </h2>
          <p className={`${styles.lede} reveal`}>
            The four record player problems we see most, and what our repair
            records usually trace them to. Each guide has the checks to try first.
          </p>
          <ul className={styles.relatedList}>
            {PROBLEMS.map((p) => (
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
        </div>
      </section>

      <section className={`section ${styles.checksSection}`} aria-labelledby="work-heading">
        <div className={`container ${styles.checksGrid}`}>
          <div className="reveal">
            <h2 id="work-heading" className={`${styles.h2} display`}>
              On the bench<span className="dot">.</span>
            </h2>
            <ul className={styles.checks}>
              {WORK.map((w) => (
                <li key={w.name} className={styles.check}>
                  <span>
                    <strong>{w.name}.</strong> {w.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${styles.stop} reveal`} role="note">
            <p className={styles.stopLabel}>
              <Icon name="bolt" size={18} />
              Before you bring it in
            </p>
            <ul className={styles.notBrokenList}>
              {QUICK_CHECKS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`section ${styles.detail}`}>
        <div className={`container ${styles.grid}`}>
          <div className="reveal">
            <h2 className={`${styles.h2} display`}>
              Bringing it in<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              Walk in during shop hours ({BUSINESS.hours}), no appointment needed,
              at {BUSINESS.street}, {BUSINESS.city}. You get a written
              estimate before any work starts. Bring the receiver or phono preamp
              too if the problem is hum or no sound, since the fault can sit in
              either one.
            </p>
            <p className={styles.termsLabel}>Authorized audio brands</p>
            <ul className={styles.brandList}>
              {audio!.brands.map((b) => (
                <li key={b} className={styles.brand}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${styles.card} reveal`}>
            <p className={styles.cardLabel}>More audio repair</p>
            <p className={styles.cardNote}>
              Receivers, amplifiers and the rest of the stereo:{" "}
              <Link href="/audio" className={styles.cardLink}>
                audio equipment repair
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTA
        heading="Record player acting up?"
        body="Call the shop and tell us the make and what it's doing. Walk-in drop-off, no appointment."
        photo="bookshelf-speakers"
        item="audio"
      />
    </>
  );
}
