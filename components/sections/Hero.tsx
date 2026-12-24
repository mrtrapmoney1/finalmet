import { BUSINESS, SERVICES } from "@/lib/business";
import { triageBrandHints } from "@/lib/brands";
import { FIELD_NOTES } from "@/lib/field-notes";
import { symptomCandidates } from "@/lib/symptoms";
import { Button } from "@/components/ui/Button";
import { Figure } from "@/components/ui/Figure";
import { Icon } from "@/components/ui/Icon";
import { Triage } from "@/components/Triage";
import { HeroLocal } from "./HeroLocal";
import styles from "./Hero.module.css";

const CANDIDATES = symptomCandidates();

const BRAND_HINTS = triageBrandHints(SERVICES.find((s) => s.slug === "tv")!.brands);

const TLDRS = Object.fromEntries(
  Object.entries(FIELD_NOTES).map(([slug, n]) => [slug, n.tldr]),
);

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            In {BUSINESS.city} since {BUSINESS.founded}
          </p>
          <h1 className={`display ${styles.headline}`}>
            Appliance &amp; TV repair in {BUSINESS.city}
            <span className="dot">.</span>
          </h1>
          {/* No `reveal` above the fold: under html.js it hides content until
              hydration, which made this paragraph the LCP element at 5.6s on
              Lighthouse's mobile profile. The hero paints with the HTML. */}
          <p className={styles.sub}>
            We come to you for home appliances. TVs, audio and commercial
            microwaves get fixed on the bench at our shop.
          </p>
          <div className={styles.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              Call {BUSINESS.phone}
            </Button>
            <Button href="#start" variant="outline" size="lg">
              Start my repair
            </Button>
          </div>

          <div className={styles.triage}>
            <Triage
              candidates={CANDIDATES}
              tldrs={TLDRS}
              brandHints={BRAND_HINTS.hints}
              applianceOf={BRAND_HINTS.applianceOf}
            />
          </div>
          <HeroLocal />
        </div>

        <Figure
          name="storefront-cutout"
          cutout
          priority
          sizes="(min-width: 960px) 35rem, 92vw"
          className={styles.building}
        />
      </div>
    </section>
  );
}
