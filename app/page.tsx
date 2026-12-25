import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { StartRepairSection } from "@/components/sections/StartRepairSection";
import { Stats } from "@/components/sections/Stats";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CallMix } from "@/components/sections/CallMix";
import { RootCause } from "@/components/sections/RootCause";
import { Brands } from "@/components/sections/Brands";
import { WarrantyTeaser } from "@/components/sections/WarrantyTeaser";
import { CTA } from "@/components/sections/CTA";
import { WasntBroken } from "@/components/sections/WasntBroken";
import { SymptomIndex } from "@/components/SymptomIndex";
import { FIELD_NOTES } from "@/lib/field-notes";
import { jsonLdScript, webSiteJsonLd } from "@/lib/schema";
import { symptomBySlug } from "@/lib/symptoms";
import styles from "./page.module.css";

/* The guides with the most calls a year behind them (2025 sample). */
const TOP_GUIDES = Object.entries(FIELD_NOTES)
  .filter(([, n]) => n.pace)
  .sort(([, a], [, b]) => (b.pace ?? 0) - (a.pace ?? 0))
  .slice(0, 5)
  .map(([slug]) => symptomBySlug(slug))
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

export default function HomePage() {
  return (
    <>
      <script {...jsonLdScript(webSiteJsonLd())} />
      <Hero />
      <Stats />
      <StartRepairSection />

      {/* The searchable list, server-rendered. The hero's search box filters
          this vocabulary; with no JS it stays a complete, crawlable index of
          everything we're asked to fix. */}
      <section className={`section ${styles.problems}`} aria-labelledby="problems-heading">
        <div className="container">
          <div className={styles.problemsHead}>
            <h2 id="problems-heading" className={`${styles.h2} display`}>
              Look up your problem<span className="dot">.</span>
            </h2>
            <p className={styles.problemsLede}>
              Each guide gives the short answer, the checks you can safely do
              yourself, and the point where it&apos;s time for a technician.
            </p>
            <p id="most-asked" className={styles.mostAsked}>Most asked</p>
            <ul className={styles.topGuides} aria-labelledby="most-asked">
              {TOP_GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/fix/${g.slug}`} className={styles.topGuide}>
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <SymptomIndex />
        </div>
      </section>

      <CallMix />
      <ServicesGrid />
      <RootCause />
      <WasntBroken />
      <Brands />
      <WarrantyTeaser />
      <CTA />
    </>
  );
}
