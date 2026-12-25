import Link from "next/link";
import { SERVICES, deliveryLabel, type ServiceSlug } from "@/lib/business";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import type { ImageName } from "@/lib/images";
import styles from "./ServicesGrid.module.css";

/* Two-ink prints made from photos (our own vans, licensed stock for the rest).
   Keyed by service, so a new service without a print fails the build. */
const PRINT: Record<ServiceSlug, ImageName> = {
  appliance: "print-vans",
  tv: "print-tv",
  commercial: "print-kitchen",
  audio: "print-receiver",
};

/** The four services, each introduced by the customer who calls about it. */
export function ServicesGrid() {
  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="services-heading">
      <div className="container">
        <div className={`${styles.head} reveal`}>
          <h2 id="services-heading" className={`${styles.title} display`}>
            Who calls us<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Four kinds of customer. We go to the house for appliances;
            everything else is repaired at the shop.
          </p>
        </div>

        <ul className={styles.grid}>
          {SERVICES.map((s) => (
            <li key={s.slug} className={`${styles.cell} reveal`}>
              <Link href={`/${s.slug}`} className={styles.card}>
                <Figure
                  name={PRINT[s.slug]}
                  ratio={16 / 10}
                  overlay={false}
                  framed={false}
                  sizes="(min-width: 800px) 42rem, 100vw"
                  className={styles.photo}
                />
                <div className={styles.body}>
                  <p className={styles.who}>{s.caller.who}</p>
                  <p className={styles.line}>{s.caller.line}</p>
                  <div className={styles.foot}>
                    <h3 className={styles.service}>
                      {s.title}
                      <Icon name="arrow" size={18} />
                    </h3>
                    <span className={styles.delivery}>{deliveryLabel(s)}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
