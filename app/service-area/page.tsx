import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import {
  ZIP_REGIONS,
  SERVED_COUNTIES,
  SERVICE_AREA_PAGES,
} from "@/lib/service-area";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { CTA } from "@/components/sections/CTA";
import { groupByTown } from "@/lib/zip-towns";
import { ZipChecker } from "@/components/ZipChecker";
import { TownZips } from "@/components/content/TownZips";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Appliance Repair Service Area: Nebraska & Iowa",
  description:
    "In-home appliance repair across 200+ zip codes in Nebraska & western Iowa: Lincoln, Omaha, Grand Island, Council Bluffs. See every city and zip we reach.",
  path: "/service-area",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Service area", path: "/service-area" },
];

const townCount = (n: number) => `${n} ${n === 1 ? "town" : "towns"}`;

export default function ServiceAreaPage() {
  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={styles.head}>
        <div className={`container ${styles.headInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Do we come to you<span className="dot">?</span>
          </h1>
          <p className={styles.sub}>
            Appliance repair at home in Lincoln, Omaha, Council Bluffs, Grand Island and the
            towns around them. TVs, audio and commercial microwaves come to our Lincoln shop.
          </p>

          <ZipChecker className={styles.zipChecker} />

          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="/contact#start" variant="outline" size="lg">
              Start my repair
            </Button>
          </div>
          <Figure
            name="kitchen"
            ratio={21 / 9}
            sizes="(min-width: 768px) 45rem, 100vw"
            caption="In-home appliance service across Nebraska & western Iowa"
            className={styles.headPhoto}
          />
        </div>
      </section>

      {/* People get one question and one answer (ZipChecker above). The full town and zip list
          stays in the HTML for search engines and no-JS visitors, every area closed by default:
          the owner called the open wall of zips "a poor customer experience" (2026-12-24). */}
      <section className={`section ${styles.regions}`}>
        <div className="container">
          <h2 className={styles.h2}>Every town we cover</h2>
          <p className={styles.regionsLead}>Tap an area to see its towns.</p>
          <div className={styles.regionList}>
            {ZIP_REGIONS.map((region) => (
              <details key={region.name} className={styles.region}>
                <summary className={styles.regionSummary}>
                  <span className={styles.regionName}>
                    {region.name} <span className={styles.regionState}>{region.state}</span>
                  </span>
                  <span className={styles.regionMeta}>
                    <span className={styles.regionCount}>{townCount(groupByTown(region.zips).length)}</span>
                    <span className={styles.regionIndicator} aria-hidden="true" />
                  </span>
                </summary>
                <div className={styles.zipGrid}>
                  <TownZips zips={region.zips} />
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
