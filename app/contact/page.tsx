import { BUSINESS, START_REPAIR } from "@/lib/business";
import { pageMeta } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { StartRepair } from "@/components/StartRepair";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Contact Our Lincoln Repair Shop",
  description:
    `Call ${BUSINESS.phone} or email Metro TV & Appliances in Lincoln, NE. Walk in with a TV, audio gear or commercial microwave (we can pick up commercial units); call to schedule in-home appliance repair.`,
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
            Two questions. One call<span className="dot">.</span>
          </h1>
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
                    <Icon name={item.icon} size={20} />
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

            {/* Closed evenings and weekends, which is exactly when an appliance
                tends to fail. Saying something useful in that window costs a
                paragraph and beats a visitor bouncing off a "closed" line. */}
            <aside className={styles.afterHours}>
              <p className={styles.afterHoursTitle}>
                <Icon name="clock" size={18} />
                Broken after hours?
              </p>
              <p className={styles.afterHoursBody}>
                We open weekdays at {displayTime(BUSINESS.openingHours.opens)}. In the meantime: if an appliance is leaking and there&apos;s water near the plug, switch it off at the breaker first, then close its water valve. If something smells hot or burnt, unplug it if you can do that safely, and leave it off. If you see smoke or flames, or a carbon monoxide alarm sounds, get out and call 911. If you smell gas, leave the house first, then call 911 or the gas company. Don&apos;t
                run a failing unit &quot;one more cycle&quot; to test it: that can turn a small repair into a larger one.
              </p>
              <p className={styles.afterHoursBody}>
                Email us whenever you like, or call when we open, and we&apos;ll
                pick it up from there.
              </p>
            </aside>
          </div>
          <Figure
            name="storefront"
            ratio={16 / 9}
            overlay={false}
            sizes="(min-width: 900px) 44vw, 100vw"
            caption={`${BUSINESS.street}, ${BUSINESS.city}`}
          />

        </div>
      </section>
    </>
  );
}
