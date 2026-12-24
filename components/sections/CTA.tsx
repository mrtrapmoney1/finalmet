import { BUSINESS, type Service } from "@/lib/business";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { OpenStatus } from "@/components/OpenStatus";
import type { ImageName } from "@/lib/images";
import styles from "./CTA.module.css";

const DEFAULT_BODY =
  "Call or email the shop and we'll work out the next step with you: an in-home appointment or a shop drop-off.";

/** The next step for one service. TV and audio are never in-home. */
export function ctaBodyFor(service: Pick<Service, "delivery" | "pickup">): string {
  if (service.delivery === "in-home") {
    return "Call or email the shop and we'll set up an in-home visit.";
  }
  return service.pickup
    ? "Call or email the shop, then drop it off, or ask us about pickup."
    : "Call or email the shop, then bring it in. Drop-off needs no appointment during open hours.";
}

interface CTAProps {
  heading?: string;
  body?: string;
  /** Photo beside the call-to-action. Defaults to the repair bench. */
  photo?: ImageName;
  /** `REPAIR_ITEMS` slug this page is about; preselected in StartRepair on /contact. */
  item?: string;
}

export function CTA({
  heading = "Something acting up? Let's take a look.",
  body = DEFAULT_BODY,
  photo = "workbench",
  item,
}: CTAProps) {
  return (
    <section className={styles.cta}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={`${styles.text} reveal`}>
          <h2 className={`${styles.heading} display`}>{heading}</h2>
          <p className={styles.body}>{body}</p>
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href={`/contact${item ? `?for=${item}` : ""}#start`} variant="outline" size="lg">
              Start my repair
            </Button>
          </div>
          <OpenStatus
            hours={BUSINESS.hours}
            days={BUSINESS.openingHours.days}
            opens={BUSINESS.openingHours.opens}
            closes={BUSINESS.openingHours.closes}
            holidays={BUSINESS.holidays}
            className={styles.hours}
          />
        </div>
        <Figure
          name={photo}
          overlay={false}
          ratio={4 / 3}
          sizes="(min-width: 900px) 38vw, 100vw"
          className={`${styles.photo} reveal`}
        />
      </div>
    </section>
  );
}
