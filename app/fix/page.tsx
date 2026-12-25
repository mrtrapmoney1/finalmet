import Link from "next/link";
import { SERVICES } from "@/lib/business";
import { symptomsByService } from "@/lib/symptoms";
import { fieldNoteFor } from "@/lib/field-notes";
import { SAMPLE, SAMPLE_PHRASE, paceDisplay } from "@/lib/shares";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Repair guides: what it usually is and what to check",
  description: `Plain answers for broken appliances, TVs, microwaves and audio gear, drawn from ${SAMPLE_PHRASE} at our Lincoln shop. What it usually is, what to check yourself, and when to stop.`,
  path: "/fix",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Repair guides", path: "/fix" },
];

/**
 * The resource's front page: every symptom, grouped by service. Symptoms with
 * a field note show their TL;DR right here so a visitor can often get the
 * answer without clicking at all.
 */
export default function RepairGuidesPage() {
  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Repair guides<span className="dot">.</span>
          </h1>
          <p className={styles.lede}>
            What it usually is, what to check yourself, and when to stop. Written
            from {SAMPLE_PHRASE}, at a shop on pace for{" "}
            {paceDisplay(SAMPLE.annualPace)} repairs a year.
          </p>
          <Link href="/is-this-normal" className={styles.normalLink}>
            Not sure it&apos;s broken? Is this normal?
            <Icon name="arrow" size={16} />
          </Link>
          <Link href="/blog" className={styles.normalLink}>
            Who pays, and what to try first: the blog
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      {SERVICES.map((service) => {
        const symptoms = symptomsByService(service.slug);
        if (symptoms.length === 0) return null;
        return (
          <section
            key={service.slug}
            className={`section ${styles.group}`}
            aria-labelledby={`group-${service.slug}`}
          >
            <div className="container">
              <h2 id={`group-${service.slug}`} className={`${styles.h2} display`}>
                {service.title}
                <span className="dot">.</span>
              </h2>
              <ul className={styles.list}>
                {symptoms.map((s) => {
                  const note = fieldNoteFor(s.slug);
                  return (
                    <li key={s.slug} className={styles.item}>
                      {/* The TL;DR sits outside the link so the link's
                          accessible name stays the short label. */}
                      <Link href={`/fix/${s.slug}`} className={styles.link}>
                        <span className={styles.label}>
                          {s.label}
                          <Icon name="arrow" size={16} className={styles.arrow} />
                        </span>
                      </Link>
                      {note && <p className={styles.tldr}>{note.tldr}</p>}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}
      <CTA photo="tools" />
    </>
  );
}
