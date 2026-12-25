import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { MSA, SUPPLIERS, SUPPLIER_DISCLAIMER } from "@/lib/partners";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Figure } from "@/components/ui/Figure";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import guide from "@/components/content/GuidePage.module.css";
import styles from "@/components/content/Partners.module.css";

export const metadata = pageMeta({
  title: "OEM appliance and TV parts: where ours come from",
  description:
    "We order original manufacturer (OEM) parts through Marcone and Encompass, and we belong to the Marcone Servicers Association (MSA). How a part gets to your repair.",
  path: "/parts",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Parts and suppliers", path: "/parts" },
];

const STEPS = [
  "Send us the model and serial number. Two machines that look the same can take different parts, and the numbers on the tag settle it.",
  "We test before we order, so the part follows from what failed. If no warranty or plan applies, there's a diagnostic fee. It counts toward the repair, and normally still applies if you decide not to go ahead.",
  "You get the part and the labor in a written estimate, and you decide. Stock changes, so ask for the expected arrival date then.",
  "The part comes in, we fit it, and we check the machine before we call it done.",
];

export default function PartsPage() {
  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={guide.hero}>
        <div className={`container ${guide.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${guide.title} display`}>
            Where our parts come from<span className="dot">.</span>
          </h1>
          <p className={guide.body}>
            We order{" "}
            <Link href="/glossary#oem-parts" className={styles.textLink}>
              original manufacturer (OEM) parts
            </Link>{" "}
            through two national suppliers, Marcone and Encompass, and we belong to the {MSA.name} ({MSA.short}).
          </p>
          <div className={guide.actions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="#how" variant="outline" size="lg">
              How it works
            </Button>
          </div>
        </div>
      </section>

      <div className={`section ${guide.findings}`}>
        <div className="container">
          {SUPPLIERS.map((s) => (
            <section key={s.id} id={s.id} className={styles.supplier} aria-labelledby={`${s.id}-heading`}>
              <Figure name={s.photo} alt="" overlay={false} ratio={4 / 3} sizes="(min-width: 900px) 40vw, 100vw" />
              <div>
                <h2 id={`${s.id}-heading`} className={`${styles.supplierName} display`}>
                  {s.name}
                  <span className="dot">.</span>
                </h2>
                <p className={styles.role}>{s.role}</p>
                <p className={styles.supplierBody}>{s.body}</p>
                <a href={s.source.href} className={`${styles.textLink} ${styles.alone}`} rel="noopener noreferrer">
                  {s.source.label}
                </a>
                {s.id === "marcone" && (
                  <div id="msa" className={styles.member}>
                    <h3 className={styles.memberName}>
                      We&apos;re a member of the {MSA.name} ({MSA.short})
                    </h3>
                    <p>
                      It&apos;s a trade group for independent repair companies, backed by Marcone, with about 2,700 members. They
                      get{" "}
                      <a href={MSA.benefitsUrl} className={styles.textLink} rel="noopener noreferrer">
                        training, a hotline and a technical document library
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>
            </section>
          ))}
          <p className={guide.method}>{SUPPLIER_DISCLAIMER} The photos are stock photos, not their buildings or ours.</p>
        </div>
      </div>

      <section id="how" className={`section ${guide.checksSection}`} aria-labelledby="how-heading">
        <div className={`container ${guide.checksGrid}`}>
          <div>
            <h2 id="how-heading" className={`${guide.h2} display reveal`}>
              From the tag to the repair<span className="dot">.</span>
            </h2>
            <ol className={guide.checks}>
              {STEPS.map((step) => (
                <li key={step} className={guide.check}>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className={`${guide.card} reveal`}>
            <p className={guide.cardLabel}>Covered by a plan?</p>
            <p className={guide.cardNote}>
              The manufacturer or plan may supply the part instead. Allstate (SquareTrade) can ship it straight to your
              door. When the box arrives, call us to set the visit, because we may not get word that it came.
            </p>
            <hr className={guide.cardDivider} />
            <p className={guide.cardLabel}>Part no longer made?</p>
            <p className={guide.cardNote}>
              It happens with older audio gear. A matching belt, capacitor or transistor can sometimes do the
              job. Ask what will go in before you approve it.
            </p>
            <hr className={guide.cardDivider} />
            <p className={guide.cardLabel}>Only need the part?</p>
            <p className={guide.cardNote}>We don&apos;t sell parts on this site. Call the shop and ask.</p>
          </div>
        </div>
        <div className={`container ${guide.moreFoot}`}>
          <Link href="/partners" className={guide.moreFootLink}>
            Who we work with
            <Icon name="arrow" size={16} />
          </Link>
          <Link href="/fix" className={guide.moreFootLink}>
            Find out what may have failed
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <CTA photo="repair-hands" heading="Have the model number? That's a head start." />
    </>
  );
}
