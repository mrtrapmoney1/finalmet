import { BUSINESS } from "@/lib/business";
import { pageMeta } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { Button } from "@/components/ui/Button";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Contact & Schedule Service",
  description:
    `Call ${BUSINESS.phone} or email Metro TV & Appliances in Lincoln, NE. Walk in with a TV, audio gear or commercial microwave (we can pick up commercial units); book in-home appliance repair.`,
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
    <section className={`section ${styles.wrap}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <p className="eyebrow">Get In Touch</p>
          <h1 className={`${styles.title} display`}>
            Let&apos;s get it moving<span className="dot">.</span>
          </h1>
          <p className={styles.lede}>
            Call during shop hours, email us any time, or walk in (no
            appointment needed for TV, audio and commercial microwave service).
            In-home appliance repair is scheduled by phone.
          </p>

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
            {/* mapUrl is the Google Business Profile listing, not the directions
                deep link: it's where the reviews live. Distinct destination, so
                it gets its own link rather than sharing the directions one. */}
            <a href={BUSINESS.mapUrl} className={styles.directions}>
              Read our Google reviews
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
              We open weekdays at {displayTime(BUSINESS.openingHours.opens)}. In the meantime: if an appliance is
              leaking, shut off its water supply valve and unplug it. If
              something smells hot or burnt, unplug it and leave it off. Don&apos;t
              run a failing unit &quot;one more cycle&quot; to test it: that
              usually turns a small repair into a larger one.
            </p>
            <p className={styles.afterHoursBody}>
              Email us whenever you like, or call when we open, and we&apos;ll
              pick it up from there.
            </p>
          </aside>

          <Figure
            name="workbench"
            alt="The Metro TV service bench."
            ratio={4 / 3}
            sizes="(min-width: 900px) 44vw, 100vw"
            caption="Factory-authorized service since 1947"
            className={styles.introPhoto}
          />
        </div>

        {/* The contact form was removed at the owner's request (2026-09-22).
            This column keeps a clear conversion target rather than leaving the
            page a single long text column: phone first, email second, and the
            walk-in path stated plainly for the drop-off categories. */}
        <div className={styles.reachCard}>
          <h2 className={styles.reachTitle}>The fastest way to reach us</h2>
          <p className={styles.reachSub}>
            We answer the phone during shop hours. Tell us the brand and what
            it&apos;s doing, and we&apos;ll sort out the next step with you.
          </p>

          <div className={styles.reachActions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href={`mailto:${BUSINESS.email}`} variant="outline" size="lg">
              <Icon name="mail" size={20} />
              Email the shop
            </Button>
          </div>

          <p className={styles.reachHours}>{BUSINESS.hours}</p>

          <div className={styles.reachNote}>
            <p className={styles.reachNoteTitle}>Bringing something in?</p>
            <p className={styles.reachNoteBody}>
              TV, audio and commercial microwave repairs are walk-in drop-offs,
              no appointment needed during shop hours. Commercial microwaves can
              also be picked up from your location. In-home appliance repair is
              scheduled, so give us a call and we&apos;ll set a window.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
