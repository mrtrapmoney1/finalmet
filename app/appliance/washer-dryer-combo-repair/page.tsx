import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { BRANDS } from "@/lib/brands";
import { photoForAppliance } from "@/lib/photos";
import { productRecords } from "@/lib/product-records";
import { pageMeta } from "@/lib/seo";
import { brandServiceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { symptomBySlug } from "@/lib/symptoms";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import { ProductRecords } from "@/components/content/ProductRecords";
import styles from "@/components/content/GuidePage.module.css";
import spacing from "@/components/content/ProductRecords.module.css";

/* One-drum combos and stacked units. Parts come from lib/product-records.ts. Each numbered check is
   the named maker's, at the linked page (read 2026-12-26); the warnings before them are ours. */

const PATH = "/appliance/washer-dryer-combo-repair";
const DESCRIPTION = "In-home washer-dryer combo and stacked laundry repair from our Lincoln shop: what we replace, and what to check first.";

export const metadata = pageMeta({ title: "Washer-Dryer Combo Repair in Lincoln & Omaha, NE", description: DESCRIPTION, path: PATH });

const GE = "https://products.geappliances.com/appliance/gea-support-search-content?contentId=";
const LG = "https://www.lg.com/us/";
const SAMSUNG = "https://www.samsung.com/us/";

/** Complaints, most common first. A guide is linked only where its advice suits the machine. */
type Complaint = { label: string; guide?: string };
const COMBO: Complaint[] = [
  { label: "Won't start", guide: "washer-wont-start" },
  { label: "Not drying or not heating" },
  { label: "Noisy or shaking", guide: "washer-noisy" },
  { label: "Error code", guide: "appliance-error-code" },
  { label: "Won't spin", guide: "washer-not-spinning" },
  { label: "Won't drain", guide: "washer-not-draining" },
  { label: "Leaking", guide: "washer-leaking" },
];
const STACKED: Complaint[] = [
  { label: "Noisy or shaking", guide: "washer-noisy" },
  { label: "Won't start", guide: "washer-wont-start" },
  { label: "Won't spin", guide: "washer-not-spinning" },
  { label: "Leaking", guide: "washer-leaking" },
  { label: "Won't drain", guide: "washer-not-draining" },
  { label: "Dryer not heating", guide: "dryer-not-heating" },
  { label: "Error code", guide: "appliance-error-code" },
];

const CHECKS: { brand: string; text: string; source: string; href: string }[] = [
  {
    brand: "GE Profile UltraFast Combo",
    text: "It dries at low heat in a sealed drum, so clothes may not feel as dry or warm at first. Take the load out and shake each item.",
    source: "GE's combo questions",
    href: `${GE}000063781`,
  },
  {
    brand: "GE Profile UltraFast Combo",
    text: "Clean the mesh lint filter at least after every fifth dry cycle, and never run the machine without the filters in place.",
    source: "GE's filter cleaning steps",
    href: `${GE}000063794`,
  },
  {
    brand: "GE Profile UltraFast Combo",
    text: "For fault 18, the pump filter needs cleaning: follow the owner's manual. Also check that the drain hose isn't pushed too far down the standpipe.",
    source: "GE's fault codes",
    href: `${GE}000063878`,
  },
  {
    brand: "GE Profile UltraFast Combo",
    text: "If it won't start, check that the breaker hasn't tripped, that it has its own grounded 15 or 20 amp circuit, and that control lock is off. Then unplug it for 30 seconds. If it still won't run, call.",
    source: "GE's steps for a combo that won't start",
    href: `${GE}000063927`,
  },
  {
    brand: "Samsung Bespoke AI Laundry Combo",
    text: "Don't touch the heat exchanger with bare hands: it can burn you. Clean the lint filter after each dry cycle. Every two months, clean the drain filter: turn the machine off, unplug it and drain the water first.",
    source: "Samsung's cleaning guide",
    href: `${SAMSUNG}support/answer/ANS10003206/`,
  },
  {
    brand: "Samsung Bespoke AI Laundry Combo",
    text: "If it isn't drying, don't overload it, and make sure the drain hose, if you use one, is draining. On a vented model, run the Vent Blockage Test in Settings with the drum empty and door closed. If it shows a blockage, the vent needs cleaning: we'd stop drying until that's done.",
    source: "Samsung's drying checks",
    href: `${SAMSUNG}support/troubleshoot/TSG10006774/`,
  },
  {
    brand: "LG all-in-one washer-dryer",
    text: "If drying takes too long on a model that uses cold water to dry, open both taps fully, check the hoses aren't reversed, clean the inlet screens and drain filter as the owner's manual shows, and try drying about half a load.",
    source: "LG's long dry time help",
    href: `${LG}support/help-library/long-dry-time-washer-dryer-combo-unit--1337785583277`,
  },
];

function Complaints({ list }: { list: Complaint[] }) {
  return (
    <ul className={styles.relatedList}>
      {list.map((c) => (
        <li key={c.label} className={styles.relatedItem}>
          {c.guide && symptomBySlug(c.guide) ? (
            <Link href={`/fix/${c.guide}`} className={styles.relatedLink}>
              <span>{c.label}</span>
              <Icon name="arrow" size={16} className={styles.relatedArrow} />
            </Link>
          ) : (
            <a href="#checks" className={styles.relatedLink}>
              <span>{c.label}: see the checks below</span>
              <Icon name="arrow" size={16} className={styles.relatedArrow} />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function ComboRepairPage() {
  const laundry = BRANDS.filter((b) => ["ge-appliances", "lg", "samsung", "frigidaire-electrolux"].includes(b.slug));
  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Appliance Repair", path: "/appliance" },
    { name: "Washer-Dryer Combo Repair", path: PATH },
  ];

  return (
    <>
      <script
        {...jsonLdScript(
          brandServiceJsonLd({ name: "Washer-Dryer Combo Repair", description: DESCRIPTION, brands: laundry.flatMap((b) => b.serviceBrands) }),
          breadcrumbJsonLd(trail),
        )}
      />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Washer-dryer combo repair<span className="dot">.</span>
          </h1>
          <p className={styles.tldr}>
            A combo washes and dries in one drum, so the load stays put. A stacked washer-dryer has two drums,
            one above the other, as two machines or one tall cabinet. We repair both in your home, from our{" "}
            {BUSINESS.city} shop.
          </p>
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="#checks" variant="outline" size="lg">
              Checks first
              <Icon name="arrow" size={20} />
            </Button>
          </div>
          <dl className={styles.meta}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>How it works</dt>
              <dd className={styles.metaValue}>We come to you</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Parts</dt>
              <dd className={styles.metaValue}>Original (OEM)</dd>
            </div>
          </dl>
        </div>
      </section>

      <ProductRecords records={productRecords((r) => r.product === "washer-dryer-combo" && !r.brand)} linkCombo={false} />

      <section className={`section ${styles.related}`} aria-labelledby="combo-doing">
        <div className="container">
          <h2 id="combo-doing" className={`${styles.h2} display reveal`}>
            What your combo is doing<span className="dot">.</span>
          </h2>
          <Complaints list={COMBO} />
        </div>
      </section>

      <section id="checks" className={`section ${styles.checksSection}`} aria-labelledby="checks-heading">
        <div className="container">
          <div>
            <h2 id="checks-heading" className={`${styles.h2} display`}>
              Check these first<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              Check which combo you have. Not every one is ventless: LG&apos;s{" "}
              <a href={`${LG}press-release/lg-launches-new-washcombo-all-in-one-washerdryer-with-inverter-heatpump-technology-and-direct-drive-motor`} className={styles.cardLink}>
                WM6998HBA needs no vent
              </a>
              , while Samsung also sells{" "}
              <a href={`${SAMSUNG}business/home-appliances/all-in-one-washer-dryer-combo/electric/5-3-cu-ft-bespoke-ai-laundry-combo-vented-all-in-one-ultra-capacity-washer-and-electric-dryer-with-ai-home-in--brushed-black-wd90f53avbus/`} className={styles.cardLink}>
                a vented combo, the WD90F53AV
              </a>
              .
            </p>
            <div className={`${styles.stop} ${spacing.spaced}`} role="note">
              <p className={styles.stopLabel}>
                <Icon name="bolt" size={18} />
                Stop here if
              </p>
              <p className={styles.stopText}>
                You see smoke or flames: get everyone out and call 911 from outside. You smell gas: leave the home and
                call your gas utility or 911 from outside. Water is near an outlet or a cord: stay out of it, and switch off the breaker only if you can stay dry. You smell burning, or the
                breaker trips again: leave the machine off and call. Don&apos;t open the cabinet.
              </p>
            </div>
            <p className={styles.lede}>
              Before cleaning any filter or screen, unplug the machine, let hot water cool and put towels down. Shut
              both taps before removing a hose.
            </p>
            <ol className={styles.checks}>
              {CHECKS.map((c) => (
                <li key={c.text} className={styles.check}>
                  <span>
                    <strong>{c.brand}.</strong> {c.text}{" "}
                    <a href={c.href} className={styles.cardLink}>
                      {c.source}
                    </a>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ProductRecords records={productRecords((r) => r.product === "stacked-laundry" && !r.brand)} />

      <section className={`section ${styles.related}`} aria-labelledby="stacked-doing">
        <div className="container">
          <h2 id="stacked-doing" className={`${styles.h2} display reveal`}>
            What your stacked unit is doing<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Don&apos;t move a stacked unit yourself: it&apos;s heavy and can tip. Skip any step in these guides that
            means pulling the machine out.
          </p>
          <Complaints list={STACKED} />
        </div>
      </section>

      <section className={`section ${styles.detail}`}>
        <div className="container">
          <h2 className={`${styles.h2} display reveal`}>
            Combo and stacked brands we repair<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            We repair combos from GE, LG and Samsung, and stacked units from GE, LG, Frigidaire and Electrolux.
          </p>
          <ul className={`${styles.brandList} ${spacing.spaced}`}>
            {laundry.map((b) => (
              <li key={b.slug} className={styles.brand}>
                <Link href={`/brands/${b.slug}`} className={styles.cardLink}>
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.moreFoot}>
            <Link href="/appliance/washer-repair" className={styles.moreFootLink}>
              Washer repair
              <Icon name="arrow" size={16} />
            </Link>
            <Link href="/appliance/dryer-repair" className={styles.moreFootLink}>
              Dryer repair
              <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTA
        heading="Laundry stuck?"
        body="Call the shop with the model number and what it's doing. We'll book the visit."
        photo={photoForAppliance("washer")}
        item="washer"
      />
    </>
  );
}
