import Link from "next/link";
import { PRODUCTS, productBrandName, tierOf, type ProductRecord } from "@/lib/product-records";
import { joinList } from "@/lib/brands";
import { SOURCE_PHRASE } from "@/lib/shares";
import { ShareBars } from "@/components/content/ShareBars";
import guide from "@/components/content/GuidePage.module.css";
import styles from "./ProductRecords.module.css";

const COMBO_PATH = "/appliance/washer-dryer-combo-repair";

const phrase = (r: ProductRecord) => {
  const brand = r.brand ? `${productBrandName(r.product, r.brand)} ` : "";
  const info = PRODUCTS[r.product];
  // "Amana Commercial microwaves", not "Amana Commercial commercial microwaves".
  const named = (kind: string) => `${brand}${brand.endsWith("Commercial ") ? kind.replace(/^commercial /, "") : kind}`;
  return { plural: named(info.plural), singular: named(info.singular) };
};

/**
 * Sections for rows of lib/product-records.ts. Tier 1 rows show rounded shares, tier 2 rows list
 * the parts in order, tier 3 rows are named in one sentence. Server-only.
 *
 * `compact` drops the section and the big headings, for a record or two that belong inside another
 * section: one sentence never fills a screen of its own.
 */
export function ProductRecords({
  records,
  linkCombo = true,
  compact = false,
}: {
  records: ProductRecord[];
  linkCombo?: boolean;
  compact?: boolean;
}) {
  const listed = records.filter((r) => tierOf(r) !== 3);
  const named = records.filter((r) => tierOf(r) === 3);
  if (records.length === 0) return null;
  const brand = records[0]?.brand;
  const sameBrand = brand && records.every((r) => r.brand === brand) ? `${productBrandName(records[0]!.product, brand)} ` : "";

  const Heading = compact ? "h3" : "h2";
  const body = (
    <>
        {listed.map((r) => {
          const { plural, singular } = phrase(r);
          const measured = tierOf(r) === 1;
          // Order-only rows read as a sentence: a bare list of part names repeats from page to page.
          const causes = r.parts.map((p) => (/^[A-Z]-/.test(p.name) ? p.name : p.name.charAt(0).toLowerCase() + p.name.slice(1))).join("; ");
          return (
            <div key={`${r.product}-${r.brand ?? "all"}`}>
              <Heading className={compact ? guide.h3 : `${guide.h2} display reveal`}>
                {measured ? `What we replace on ${plural}` : `Common ${singular} repairs`}
                {!compact && <span className="dot">.</span>}
              </Heading>
              {measured ? (
                <ShareBars sample={r.band} rows={r.parts.map((p) => ({ label: p.name, share: p.share }))} />
              ) : (
                <p className={`${guide.lede} reveal`}>
                  Parts we commonly replace on {plural}: {causes}.
                </p>
              )}
              <p className={guide.method}>
                From {SOURCE_PHRASE} of {singular} work.
                {measured &&
                  ` Percentages are rounded, and one ${singular} repair can need several parts. They show what we find on machines people call us about, not failure rates.`}
              </p>
              {linkCombo && r.product === "washer-dryer-combo" && (
                <div className={guide.moreFoot}>
                  <Link href={COMBO_PATH} className={guide.moreFootLink}>
                    Checks to try first on {singular === "washer-dryer combo" ? "a combo" : `${singular}s`}
                  </Link>
                </div>
              )}
            </div>
          );
        })}
        {named.length > 0 && (
          <p className={`${guide.lede} reveal`}>
            We also repair {sameBrand}
            {joinList(named.map((r) => (sameBrand ? PRODUCTS[r.product].plural : phrase(r).plural)))}.
          </p>
        )}
    </>
  );

  if (compact) return <div className={styles.compact}>{body}</div>;
  return (
    <section className={`section ${guide.findings}`}>
      <div className={`container ${styles.list}`}>{body}</div>
    </section>
  );
}
