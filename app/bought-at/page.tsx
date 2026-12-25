import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { RETAILERS, RETAILER_DISCLAIMER } from "@/lib/retailers";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FromTheBlog } from "@/components/content/FromTheBlog";
import { CTA } from "@/components/sections/CTA";
import styles from "@/components/content/GuidePage.module.css";

export const metadata = pageMeta({
  title: "Bought it at a big store? Who handles the repair",
  description:
    "Home Depot, Costco, Nebraska Furniture Mart, Menards, Lowe's, Best Buy or Ferguson Home: who to call when an appliance breaks, manufacturer warranty first, then the store's protection plan.",
  path: "/bought-at",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Where you bought it", path: "/bought-at" },
];

/** The order a claim usually goes in. Same for every store. */
const ORDER = [
  "The manufacturer's warranty comes first, usually for the first year. The brand decides who repairs it, and for the brands we're authorized for, that can be us.",
  "After that, a store protection plan picks up. The company that runs the plan approves the claim and assigns the repair shop.",
  "A home warranty is a separate contract from the store's plan. File it with the home warranty company.",
  "No coverage at all? Call us directly. The diagnostic fee is applied toward the repair if you go ahead.",
];

export default function BoughtAtPage() {
  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Bought it at a big store<span className="dot">?</span>
          </h1>
          <p className={styles.body}>
            The store sold it, but it usually isn&apos;t the one that fixes it. Here&apos;s
            who handles the repair, store by store.
          </p>
          <div className={styles.actions}>
            <Button href="#order" variant="accent" size="lg">
              Who to call first
              <Icon name="arrow" size={20} />
            </Button>
            <Button href={BUSINESS.phoneHref} variant="outline" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
          </div>
        </div>
      </section>

      <section id="order" className={`section ${styles.checksSection}`} aria-labelledby="order-heading">
        <div className="container">
          <h2 id="order-heading" className={`${styles.h2} display reveal`}>
            Who to call, in order<span className="dot">.</span>
          </h2>
          <ol className={styles.checks}>
            {ORDER.map((o) => (
              <li key={o} className={styles.check}>
                {o}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`section ${styles.findings}`} aria-labelledby="stores-heading">
        <div className="container">
          <h2 id="stores-heading" className={`${styles.h2} display reveal`}>
            Pick the store<span className="dot">.</span>
          </h2>
          <ol className={styles.causes}>
            {RETAILERS.map((r) => (
              <li key={r.slug} className={`${styles.cause} reveal`}>
                <div className={styles.causeHead}>
                  <Link href={`/bought-at/${r.slug}`} className={`${styles.causeName} ${styles.termLink}`}>
                    {r.name}
                  </Link>
                  {r.partner && (
                    <span className={styles.causeShare}>
                      {r.planName ? "Provider we repair for" : "Often a provider we repair for"}
                    </span>
                  )}
                </div>
                <p className={styles.causeNote}>{r.summary}</p>
              </li>
            ))}
          </ol>
          <p className={styles.method}>{RETAILER_DISCLAIMER}</p>
          <div className={styles.moreFoot}>
            <Link href="/brands" className={styles.moreFootLink}>
              Brands we&apos;re authorized for
              <Icon name="arrow" size={16} />
            </Link>
            <Link href="/home-warranty" className={styles.moreFootLink}>
              Home warranty claims
              <Icon name="arrow" size={16} />
            </Link>
            <FromTheBlog path="/bought-at" />
          </div>
        </div>
      </section>

      <CTA photo="kitchen-set" />
    </>
  );
}
