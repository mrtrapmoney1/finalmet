import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import { RETAILERS, RETAILER_DISCLAIMER, retailerBySlug } from "@/lib/retailers";
import { photoForRetailer } from "@/lib/photos";
import { SAMPLE, mixDisplay } from "@/lib/shares";
import { ShareBars } from "@/components/content/ShareBars";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { FromTheBlog } from "@/components/content/FromTheBlog";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import { WarrantySteps } from "@/components/content/WarrantySteps";
import styles from "@/components/content/GuidePage.module.css";

type Params = { params: Promise<{ retailer: string }> };

export function generateStaticParams() {
  return RETAILERS.map((r) => ({ retailer: r.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const r = retailerBySlug((await params).retailer);
  if (!r) return {};
  return pageMeta({
    title: `Bought at ${r.name}? Appliance repair, Lincoln NE`,
    description: `${r.summary} How the claim works, and when Metro TV & Appliances can do the repair in Lincoln, Omaha and 200+ zip codes.`,
    path: `/bought-at/${r.slug}`,
  });
}

export default async function RetailerPage({ params }: Params) {
  const r = retailerBySlug((await params).retailer);
  if (!r) notFound();

  const trail: Crumb[] = [
    { name: "Home", path: "" },
    { name: "Where you bought it", path: "/bought-at" },
    { name: r.name, path: `/bought-at/${r.slug}` },
  ];
  const others = RETAILERS.filter((o) => o.slug !== r.slug);

  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Bought it at {r.name}
            <span className="dot">?</span>
          </h1>
          <p className={styles.body}>{r.summary}</p>
          {r.note && <p className={styles.source}>{r.note}</p>}
          <div className={styles.actions}>
            <Button href="#claim" variant="accent" size="lg">
              How the claim works
              <Icon name="arrow" size={20} />
            </Button>
            <Button href={BUSINESS.phoneHref} variant="outline" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
          </div>
        </div>
      </section>

      <WarrantySteps
        id="claim"
        subject={r.planName ? `your ${r.planName}` : r.partner ? `your ${r.name} plan` : "the manufacturer"}
        heading={r.planName ? `${r.planName} claims` : `Claims on a ${r.name} purchase`}
        summary={r.claimLede}
        steps={r.steps}
        contacts={r.contacts}
        sources={r.sources}
        checked={r.checked}
      />

      {r.record && (
        <section className={`section ${styles.findings}`} aria-labelledby="record-heading">
          <div className="container">
            <h2 id="record-heading" className={`${styles.h2} display reveal`}>
              What we fix from {r.name}
              <span className="dot">.</span>
            </h2>
            <p className={`${styles.lede} reveal`}>{r.record.line}</p>
            {r.record.byAppliance.length > 0 && (
              <ShareBars
                sample={r.record.tickets}
                rows={mixDisplay(r.record.byAppliance, r.record.tickets)}
              />
            )}
            <p className={styles.method}>
              From a sample of our {SAMPLE.year} repair tickets that name {r.name} as where the item
              was bought. Most tickets leave that field blank, so this shows the mix, not how many
              appliances from {r.name} we fix. Appliances with too few tickets to rank aren&apos;t listed.
            </p>
          </div>
        </section>
      )}

      <section className={`section ${styles.related}`} aria-labelledby="brands-heading">
        <div className="container">
          <h2 id="brands-heading" className={`${styles.h2} display reveal`}>
            Bought a brand we&apos;re authorized for at {r.name}<span className="dot">?</span>
          </h2>
          <p className={`${styles.lede} reveal`}>
            {`Where you bought it doesn't change the brand's warranty. If the appliance you bought at ${r.name} is from a brand we're authorized for, its manufacturer can send the warranty repair to us. `}
            <Link href="/brands" className={styles.cardLink}>
              Which brands
            </Link>
            .
          </p>
          <p className={styles.method}>{RETAILER_DISCLAIMER}</p>
          <div className={styles.moreFoot}>
            {others.map((o) => (
              <Link key={o.slug} href={`/bought-at/${o.slug}`} className={styles.moreFootLink}>
                {o.name}
                <Icon name="arrow" size={16} />
              </Link>
            ))}
            <FromTheBlog path={`/bought-at/${r.slug}`} />
          </div>
        </div>
      </section>

      <CTA photo={photoForRetailer(r.slug)} />
    </>
  );
}
