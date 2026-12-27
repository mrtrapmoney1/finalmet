import { BUSINESS, START_REPAIR } from "@/lib/business";
import { pageMeta } from "@/lib/seo";
import { URGENT } from "@/lib/urgent";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { StartRepair } from "@/components/StartRepair";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Contact our Lincoln repair shop",
  description:
    `Call ${BUSINESS.phone} or email Metro TV & Appliances in Lincoln, NE. Appliance repair comes to you. TVs, audio and commercial microwaves come to the shop.`,
  path: "/contact",
});

/** "07:30" → "7:30 AM", so the after-hours note follows BUSINESS.openingHours. */
function displayTime(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

const INFO = [
  { icon: "phone" as const, label: "Phone", value: BUSINESS.phone, href: BUSINESS.phoneHref },
  { icon: "mail" as const, label: "Email", value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
  { icon: "printer" as const, label: "Fax", value: BUSINESS.fax },
  { icon: "pin" as const, label: "Address", value: BUSINESS.address, href: BUSINESS.directionsUrl },
  { icon: "clock" as const, label: "Hours", value: BUSINESS.hours },
];

export default function ContactPage() {
  return (
    <>
      {/* No contact form (removed at the owner's request, 2026-09-22). The two
          questions write the email instead, and nothing is sent to the site. */}
      <section id="start" className={`section ${styles.start}`}>
        <div className="container">
          <h1 className={`${styles.title} display`}>
            Contact our Lincoln repair shop<span className="dot">.</span>
          </h1>
          <p className={styles.lede}>Two questions, then call or email us. Tell us what broke and who is paying, and we&apos;ll say what to do next.</p>
          <StartRepair {...START_REPAIR} />
        </div>
      </section>

      <section className={`section ${styles.wrap}`} aria-labelledby="reach-heading">
        <div className={`container ${styles.grid}`}>
          <div className={styles.intro}>
            <h2 id="reach-heading" className={styles.reachTitle}>Reach the shop directly</h2>

            <ul className={styles.info}>
              {INFO.map((item) => (
                <li key={item.label} className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <Icon name={item.icon} size={24} />
                  </span>
                  <div>
                    <p className={styles.infoLabel}>{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className={styles.infoValue}>
                        {item.value}
                      </a>
                    ) : (
                      <p className={styles.infoValue}>{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.mapLinks}>
              <a href={BUSINESS.directionsUrl} className={styles.directions}>
                Get directions
                <Icon name="arrow" size={18} />
              </a>
            </div>

            <Figure
              name="storefront"
              ratio={16 / 9}
              overlay={false}
              sizes="(min-width: 900px) 44vw, 100vw"
              caption={`${BUSINESS.street}, ${BUSINESS.city}`}
            />
          </div>
          {/* Closed evenings and weekends, which is exactly when an appliance tends to fail. */}
          <section className={styles.afterHours} aria-labelledby="urgent-heading">
            <h3 id="urgent-heading" className={styles.afterHoursTitle}>
              If it can&apos;t wait until we open
            </h3>
            <dl className={styles.urgent}>
              {URGENT.map((u) => (
                <div key={u.sign}>
                  <dt>{u.sign}</dt>
                  <dd>{u.action}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.afterHoursBody}>
              Once everyone is safe, email us at any hour. We open weekdays at{" "}
              {displayTime(BUSINESS.openingHours.opens)}.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
