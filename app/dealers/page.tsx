import Link from "next/link";
import { BUSINESS, SERVICES, type ServiceSlug } from "@/lib/business";
import { joinList } from "@/lib/brands";
import { pageMeta } from "@/lib/seo";
import { brandServiceJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Figure } from "@/components/ui/Figure";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import guide from "@/components/content/GuidePage.module.css";
import styles from "@/components/content/Partners.module.css";

const NAME = "Appliance service for dealers and property managers";
const DESCRIPTION =
  "Appliance, TV and commercial microwave repair for appliance dealers, landlords, property managers, bars and restaurants in Nebraska and western Iowa.";

/** For the markup, which describes the in-home service only: TVs are never repaired in the home. */
const IN_HOME =
  "In-home appliance repair for appliance dealers, landlords and property managers in Nebraska and western Iowa.";

export const metadata = pageMeta({ title: NAME, description: DESCRIPTION, path: "/dealers" });

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Dealers and property managers", path: "/dealers" },
];

const brandsOf = (slug: ServiceSlug) => SERVICES.find((s) => s.slug === slug)!.brands;

/** What to put in the first message. Also the body of the prefilled email. */
const SEND = [
  { label: "Brand, model and serial number", why: "for each machine, copied from its tag" },
  { label: "What it is doing", why: "and any code on the display" },
  { label: "The address, and who will open the door", why: "with a phone number" },
  { label: "The purchase date, and any plan on it", why: "so a covered repair starts with the right company" },
  { label: "Who approves the estimate", why: "because no repair starts until that person says yes" },
];

const EMAIL = `mailto:${BUSINESS.email}?subject=${encodeURIComponent("Service request: dealer or property")}&body=${encodeURIComponent(
  SEND.map((s) => `${s.label}: `).join("\n"),
)}`;

export default function DealersPage() {
  return (
    <>
      <script
        {...jsonLdScript(
          brandServiceJsonLd({ name: NAME, description: IN_HOME, brands: brandsOf("appliance") }),
          breadcrumbJsonLd(trail),
        )}
      />
      <section className={guide.hero}>
        <div className={`container ${guide.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${guide.title} display`}>
            You sell it or rent it out. We fix it<span className="dot">.</span>
          </h1>
          <p className={guide.body}>
            No service department? We repair appliances where they stand, across 200+ zip codes in Nebraska and western
            Iowa, and put the estimate in writing before any repair starts.
          </p>
          <div className={guide.actions}>
            <Button href={EMAIL} variant="accent" size="lg">
              <Icon name="mail" size={20} />
              Email a request
            </Button>
            <Button href={BUSINESS.phoneHref} variant="outline" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
          </div>
        </div>
      </section>

      <div className={`section ${guide.findings}`}>
        <div className="container">
          <section id="dealers" className={styles.row} aria-labelledby="dealers-heading">
            <h2 id="dealers-heading" className={`${styles.rowTitle} display`}>
              Appliance dealers
            </h2>
            <div className={styles.rowBody}>
              <p>
                We&apos;re authorized for {joinList(brandsOf("appliance"))}. A machine still under its maker&apos;s
                warranty starts with the maker, so have your customer{" "}
                <Link href="/brands" className={styles.textLink}>
                  open the claim with the brand
                </Link>{" "}
                and ask whether they can request us.
              </p>
              <p>
                Out of warranty? We can usually repair other brands too, with{" "}
                <Link href="/parts" className={styles.textLink}>
                  original manufacturer parts
                </Link>
                , paid by you or by your customer. If a brand not on that list is still under warranty, start with that
                brand. A repair it didn&apos;t approve may not be covered.
              </p>
            </div>
          </section>

          <section id="property" className={styles.row} aria-labelledby="property-heading">
            <h2 id="property-heading" className={`${styles.rowTitle} display`}>
              Landlords and property managers
            </h2>
            <div className={styles.rowBody}>
              <p>
                Tell us who can open the unit and who approves the cost. They don&apos;t have to be the same person. The
                written estimate goes to the one who approves the cost.
              </p>
              <p>
                Check the purchase date before you pay. A{" "}
                <Link href="/home-warranty" className={styles.textLink}>
                  manufacturer warranty or home warranty
                </Link>{" "}
                may apply. Coverage can shrink outside a single-family home.{" "}
                <a
                  href="https://www.fisherpaykel.com/us/help-and-support/warranty-information/"
                  className={styles.textLink}
                  rel="noopener noreferrer"
                >
                  Fisher &amp; Paykel&apos;s warranty
                </a>{" "}
                becomes shorter and pays for parts only, so read the terms first.
              </p>
              <Figure name="apartments" alt="" overlay={false} ratio={16 / 9} sizes="(min-width: 900px) 44rem, 100vw" />
            </div>
          </section>

          <section id="screens" className={styles.row} aria-labelledby="screens-heading">
            <h2 id="screens-heading" className={`${styles.rowTitle} display`}>
              Bars, gyms and restaurants
            </h2>
            <div className={styles.rowBody}>
              <p>
                <Link href="/tv" className={styles.textLink}>
                  TVs
                </Link>{" "}
                come to our Lincoln shop, because the testing is bench work.{" "}
                <Link href="/commercial" className={styles.textLink}>
                  Commercial microwaves
                </Link>{" "}
                from {joinList(brandsOf("commercial"))} can be dropped off, or ask about pickup.
              </p>
              <Figure name="sports-bar" alt="" overlay={false} ratio={16 / 9} sizes="(min-width: 900px) 44rem, 100vw" />
            </div>
          </section>
        </div>
      </div>

      <section id="send" className={`section ${guide.checksSection}`} aria-labelledby="send-heading">
        <div className={`container ${guide.checksGrid}`}>
          <div>
            <h2 id="send-heading" className={`${guide.h2} display reveal`}>
              What to send us<span className="dot">.</span>
            </h2>
            <ol className={guide.checks}>
              {SEND.map((s) => (
                <li key={s.label} className={guide.check}>
                  {`${s.label}, ${s.why}.`}
                </li>
              ))}
            </ol>
          </div>
          <div className={`${guide.card} reveal`}>
            <p className={guide.cardLabel}>Good to know</p>
            <p className={guide.cardNote}>
              We don&apos;t sell warranties or service plans. Ask about scheduling when you call.
            </p>
            <hr className={guide.cardDivider} />
            <p className={guide.cardLabel}>What it costs</p>
            <p className={guide.cardNote}>
              It depends on coverage. The diagnostic is typically free if a warranty applies, though a plan may charge
              its own fee. Otherwise our fee counts toward the repair, and normally still applies if you decide not to
              go ahead.{" "}
              <Link href="/faq#what-does-a-diagnostic-cost" className={guide.cardLink}>
                See diagnostic fees
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CTA
        photo="apartment-kitchen"
        heading="One machine, or a building full?"
        body="Call or email the shop and we'll work out the next step with you."
      />
    </>
  );
}
