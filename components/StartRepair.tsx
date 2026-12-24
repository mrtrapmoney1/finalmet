"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { track } from "@/lib/track";
import type { ShopHours } from "@/lib/shop-hours";
import { useShopOpen } from "@/lib/use-shop-open";
import { answerFor, PAYERS, REPAIR_ITEMS, requestEmail, type PayerSlug } from "@/lib/start-repair";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { OpenStatus } from "@/components/OpenStatus";
import styles from "./StartRepair.module.css";

interface StartRepairProps extends ShopHours {
  hours: string;
  phone: string;
  phoneHref: string;
  email: string;
  directionsUrl: string;
}

const never = () => () => {};

/** `?for=tv` preselects the item, so a page about TVs hands over a filled-in choice. */
const itemFromUrl = () => new URLSearchParams(window.location.search).get("for");

/**
 * Two questions, one answer, one button. Always answered: something is selected
 * from the first paint, so it works before hydration and without JS. During
 * shop hours the main button calls; when we're closed it writes the email.
 */
export function StartRepair({ hours, phone, phoneHref, email, directionsUrl, ...shop }: StartRepairProps) {
  const [picked, setPicked] = useState<string | null>(null);
  const [payer, setPayer] = useState<PayerSlug>("unsure");
  const linked = useSyncExternalStore(never, itemFromUrl, () => null);
  const open = useShopOpen(shop);

  const item = REPAIR_ITEMS.find((i) => i.slug === (picked ?? linked)) ?? REPAIR_ITEMS[0]!;
  const answer = answerFor(item, payer);
  const report = (method: string) => () => track("repair_request", { method, item: item.slug, payer });

  return (
    <div className={styles.grid}>
      <div className={styles.questions}>
        <Choice
          legend="What needs fixing?"
          name="repair-item"
          options={REPAIR_ITEMS}
          value={item.slug}
          onChange={setPicked}
        />
        <Choice
          legend="Who's paying?"
          name="repair-payer"
          options={PAYERS}
          value={payer}
          onChange={(slug) => setPayer(slug as PayerSlug)}
        />
      </div>

      <div className={styles.answer}>
        <div aria-live="polite">
          <p className={styles.item}>{item.label}</p>
          <p className={styles.headline}>{answer.headline}</p>
          <ul className={styles.points}>
            {answer.points.map((point) => (
              <li key={point}>
                <Icon name="check" size={18} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.actions} data-open={open}>
          <Button href={phoneHref} variant={open ? "accent" : "outline"} size="lg" className={styles.call} onClick={report("call")}>
            <Icon name="phone" size={20} />
            Call {phone}
          </Button>
          <Button
            href={requestEmail(email, item, payer)}
            variant={open ? "outline" : "accent"}
            size="lg"
            onClick={report("email")}
          >
            <Icon name="mail" size={20} />
            Email this request
          </Button>
        </div>
        <OpenStatus hours={hours} {...shop} className={styles.status} />
        <p className={styles.more}>
          {answer.inHome ? (
            <Link href="/service-area">Check your zip code</Link>
          ) : (
            <a href={directionsUrl}>Get directions</a>
          )}
          <Link href="/faq#what-does-a-diagnostic-cost">See the exact fees</Link>
        </p>
      </div>
    </div>
  );
}

interface ChoiceProps {
  legend: string;
  name: string;
  options: readonly { slug: string; label: string }[];
  value: string;
  onChange: (slug: string) => void;
}

/** One question. Native radios, so arrow keys and screen readers just work. */
function Choice({ legend, name, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset className={styles.choice}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((o) => (
          <label key={o.slug} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={o.slug}
              checked={o.slug === value}
              onChange={() => onChange(o.slug)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
