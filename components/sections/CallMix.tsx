import Link from "next/link";
import { applianceBySlug } from "@/lib/brands";
import { serviceAreaBySlug } from "@/lib/service-area";
import { mixDisplay, SAMPLE_PHRASE } from "@/lib/shares";
import { Icon } from "@/components/ui/Icon";
import { Pictogram } from "@/components/ui/Pictogram";
import styles from "./CallMix.module.css";

/* One pictogram = 5% of an area's in-home calls, so every panel holds 20.
   The numbers are the area records in lib/service-area.ts, rounded together by
   mixDisplay() exactly as the area pages show them.
   TO ADD AN AREA: add its slug here. It needs a record listing its appliances;
   whatever the record leaves out becomes "Everything else". */
const AREAS = ["lincoln", "omaha"] as const;
const UNIT = 5;

const PANELS = AREAS.map((slug) => {
  const area = serviceAreaBySlug(slug);
  if (!area) throw new Error(`CallMix: no service area "${slug}"`);
  const { byAppliance, visits } = area.record;
  const labelled = byAppliance.map((r) => ({
    label: applianceBySlug(r.appliance)!.plural,
    share: r.share,
  }));
  const rows = mixDisplay(labelled, visits).map((row, i) => ({
    ...row,
    appliance: byAppliance[i]?.appliance,
    count: Math.round(row.shown.width / UNIT),
  }));
  return { slug, name: area.name, rows };
});

/** Pictogram chart: what the in-home calls are for, one panel per area. */
export function CallMix() {
  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="callmix-heading">
      <div className="container">
        <div className={`${styles.head} reveal`}>
          <h2 id="callmix-heading" className={`${styles.h2} display`}>
            What breaks around here<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Refrigerators lead in Lincoln. In Omaha, dishwashers and washers
            nearly catch them.
          </p>
        </div>

        <div className={styles.panels}>
          {PANELS.map((panel) => (
            <div key={panel.slug} className={`${styles.panel} reveal`}>
              <h3 className={styles.area}>
                <Link href={`/service-area/${panel.slug}`} className={styles.areaLink}>
                  {panel.name}
                  <Icon name="arrow" size={20} />
                </Link>
              </h3>
              <ul className={styles.rows}>
                {panel.rows.map((row) => (
                  <li key={row.label} className={styles.row} data-lead={row.appliance === "refrigerator"}>
                    <span className={styles.icons} aria-hidden="true">
                      {Array.from({ length: row.count }, (_, i) =>
                        row.appliance ? (
                          <Pictogram key={i} name={row.appliance} className={styles.icon} />
                        ) : (
                          <Icon key={i} name="wrench" className={styles.icon} />
                        ),
                      )}
                    </span>
                    <span className={styles.words}>
                      {row.appliance ? (
                        <Link href={`/appliance/${row.appliance}-repair`} className={styles.name}>
                          {row.label}
                        </Link>
                      ) : (
                        <span className={styles.other}>{row.label}</span>
                      )}{" "}
                      <span className={styles.value}>{row.shown.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className={styles.source}>
          Each picture is about {UNIT}% of in-home calls, rounded, from {SAMPLE_PHRASE}. It
          shows what people call us about, not which machines fail most.
        </p>
      </div>
    </section>
  );
}
