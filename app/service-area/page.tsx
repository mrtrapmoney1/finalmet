import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { pageMeta } from "@/lib/seo";
import {
  ZIP_REGIONS,
  COVERED_ZIP_COUNT,
  SERVED_CITIES,
  SERVED_COUNTIES,
  SERVICE_AREA_PAGES,
} from "@/lib/service-area";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { CTA } from "@/components/sections/CTA";
import { ZipChecker } from "@/components/ZipChecker";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Service Area",
  description:
    "In-home appliance repair across 200+ zip codes in Nebraska & western Iowa: Lincoln, Omaha, Grand Island, Council Bluffs. See every city and zip we reach.",
  path: "/service-area",
});

export default function ServiceAreaPage() {
  return (
    <>
      <section className={styles.head}>
        <div className={`container ${styles.headInner}`}>
          <p className={`eyebrow ${styles.eyebrow}`}>Service Area</p>
          <h1 className={`${styles.title} display`}>
            200+ zip codes across Nebraska &amp; western Iowa
            <span className="dot">.</span>
          </h1>
          <p className={styles.sub}>
            In-home appliance service reaches {SERVED_CITIES.length} named cities and the
            communities around them. TV, audio and commercial microwave repair is
            drop-off at our Lincoln shop, available no matter where you are.
          </p>

          <ZipChecker className={styles.zipChecker} />

          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact us
            </Button>
          </div>
          <Figure
            name="kitchen"
            ratio={21 / 9}
            sizes="100vw"
            caption="In-home appliance service across Nebraska & western Iowa"
            className={styles.headPhoto}
          />
        </div>
      </section>

      {/* Cities and their zip codes live together in one list, not two
          disconnected sections — a name with no zips under it, and a wall of
          zips with no name over it, both made a customer do extra work to
          connect the dots. Collapsed behind native <details> (no JS needed
          to expand, every zip stays crawlable) so the page shows one line
          per city, not 221 zips, until someone asks for theirs. ZipChecker
          above already answers "is my exact zip covered" instantly for
          anyone who doesn't want to browse at all. */}
      <section className={`section ${styles.regions}`}>
        <div className="container">
          <h2 className={styles.h2}>Cities &amp; their zip codes</h2>
          <p className={styles.regionsLead}>
            {COVERED_ZIP_COUNT} zip codes across {ZIP_REGIONS.length}{" "}
            cities and areas in Nebraska &amp; western Iowa. Tap yours to see every zip in it.
          </p>
          <div className={styles.regionList}>
            {ZIP_REGIONS.map((region, i) => (
              <details key={region.name} className={styles.region} open={i === 0}>
                <summary className={styles.regionSummary}>
                  <span className={styles.regionName}>
                    {region.name} <span className={styles.regionState}>{region.state}</span>
                  </span>
                  <span className={styles.regionMeta}>
                    <span className={styles.regionCount}>{region.zips.length}</span>
                    <span className={styles.regionIndicator} aria-hidden="true" />
                  </span>
                </summary>
                <div className={styles.zipGrid}>
                  {region.zips.map((zip) => (
                    <span key={zip} className={styles.zip}>
                      {zip}
                    </span>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <p className={styles.countiesNote}>
            Also covers {SERVED_COUNTIES.map((c) => c.name).join(", ")}.
          </p>
          <p className={styles.countiesNote}>
            Local pages:{" "}
            {SERVICE_AREA_PAGES.map((a, i) => (
              <span key={a.slug}>
                <Link href={`/service-area/${a.slug}`}>{a.name}</Link>
                {i < SERVICE_AREA_PAGES.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <CTA photo="repair-hands" />
    </>
  );
}
