import Link from "next/link";
import { applianceBySlug } from "@/lib/brands";
import { IN_HOME_MIX } from "@/lib/in-home-mix";
import { mixDisplay, SOURCE_PHRASE } from "@/lib/shares";
import { Icon } from "@/components/ui/Icon";
import { Pictogram } from "@/components/ui/Pictogram";
import styles from "./CallMix.module.css";

/* One pictogram = 5% of all our in-home calls, so the chart holds about 20.
   One chart for the whole service area, never one per city (owner rule, 2026-12-26). */
const UNIT = 5;

const ROWS = mixDisplay(
  IN_HOME_MIX.byAppliance.map((r) => ({ label: applianceBySlug(r.appliance)!.plural, share: r.share })),
  IN_HOME_MIX.visits,
).map((row, i) => ({
  ...row,
  appliance: IN_HOME_MIX.byAppliance[i]?.appliance,
  count: Math.round(row.shown.width / UNIT),
}));

/** Pictogram chart: what our in-home calls are for. */
export function CallMix() {
  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="callmix-heading">
      <div className={`container ${styles.layout}`}>
        <div className={`${styles.head} reveal`}>
          <h2 id="callmix-heading" className={`${styles.h2} display`}>
            What people call us about<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Refrigerators and washers are more than half of our in-home calls. Pick yours to see common causes and
            what to check first.
          </p>
          <p className={styles.source}>
            Each picture is about {UNIT}% of in-home calls, rounded from {SOURCE_PHRASE}. It shows what people call us
            about, not which machines fail most.
          </p>
        </div>

        <ul className={`${styles.rows} reveal`}>
          {ROWS.map((row) => (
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
    </section>
  );
}
