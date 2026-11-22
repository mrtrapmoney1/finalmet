import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import styles from "./WarrantyTeaser.module.css";

/* Situation Picker: a native radio group drives which panel shows via CSS
   sibling selectors alone, no client JS, no React state. Unselected panels
   fall back to `display: block` (all stacked, fully visible) the moment the
   stylesheet doesn't load, which is also the reduced-motion/no-JS shape. */
const SITUATIONS = [
  {
    id: "warranty",
    icon: "shield" as const,
    label: "I have a home warranty",
    body: "Open a claim with your provider (home warranty, extended plan, or Allstate SquareTrade), then ask for Metro TV & Appliances by name. We handle the paperwork on covered repairs.",
    href: "/home-warranty#first-steps",
    action: "See your first steps",
  },
  {
    id: "unsure",
    icon: "doc" as const,
    label: "Not sure what I have",
    body: "Some home-insurance policies quietly cover appliances, and manufacturers often let you check warranty status online. A two-minute look could cover the repair before you pay out of pocket.",
    href: "/home-warranty#first-steps",
    action: "Where to look first",
  },
  {
    id: "cod",
    icon: "wrench" as const,
    label: "Paying out of pocket",
    body: "No problem. We repair plenty of equipment without coverage, with original manufacturer parts and a written estimate before any work begins.",
    href: "/faq#what-does-a-diagnostic-cost",
    action: "See diagnostic pricing",
  },
];

export function WarrantyTeaser() {
  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="warranty-heading">
      <div className={`container ${styles.inner}`}>
        <div className={`${styles.copy} reveal`}>
          <h2 id="warranty-heading" className={`${styles.title} display`}>
            Got a warranty? Start here<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Parts pricing swings hard by brand, so repair bills are tough to
            predict. Carry a home warranty and we can help you put it to work. If
            you don&apos;t, we&apos;ll walk you through the options before any
            work begins.
          </p>
          <Button href="/home-warranty" variant="accent" size="lg">
            How warranty service works
            <Icon name="arrow" size={20} />
          </Button>
          <Figure
            name="kitchen"
            ratio={16 / 9}
            sizes="(min-width: 900px) 40vw, 100vw"
            caption="In-home appliance service across 200+ zip codes"
            className={`${styles.copyPhoto} reveal`}
          />
        </div>

        <div
          className={`${styles.picker} reveal`}
          role="radiogroup"
          aria-label="Which situation matches you?"
        >
          {SITUATIONS.map((s, i) => (
            <input
              key={s.id}
              type="radio"
              name="warranty-situation"
              id={`situation-${s.id}`}
              data-situation={s.id}
              className={styles.tabInput}
              defaultChecked={i === 0}
            />
          ))}
          {SITUATIONS.map((s) => (
            <label
              key={s.id}
              htmlFor={`situation-${s.id}`}
              data-situation={s.id}
              className={styles.tab}
            >
              <Icon name={s.icon} size={20} className={styles.tabIcon} />
              {s.label}
            </label>
          ))}
          {SITUATIONS.map((s) => (
            <div key={s.id} id={`panel-${s.id}`} className={`${styles.panel} ${styles[`panel_${s.id}`]}`}>
              <p className={styles.panelBody}>{s.body}</p>
              <Link href={s.href} className={styles.panelLink}>
                {s.action}
                <Icon name="arrow" size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
