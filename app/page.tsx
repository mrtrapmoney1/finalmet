import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ScrollStory } from "@/components/sections/ScrollStory";
import { Brands } from "@/components/sections/Brands";
import { WarrantyTeaser } from "@/components/sections/WarrantyTeaser";
import { CTA } from "@/components/sections/CTA";
import { SymptomIndex } from "@/components/SymptomIndex";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />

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
          </div>
          <SymptomIndex />
        </div>
      </section>

      <ServicesGrid />
      <ScrollStory
        panels={[
          {
            eyebrow: "How We Work",
            title: (
              <>
                We diagnose to the root cause<span className="dot">.</span>
              </>
            ),
            body: "No parts-cannon guessing. We find what actually failed, then put it in writing, with a real estimate, before we touch your repair.",
            points: [
              "Root-cause diagnosis, not a parts swap",
              "Written estimate before any work",
              "Diagnostic fee credited toward the repair",
            ],
          },
          {
            title: (
              <>
                Then we fix it with OEM parts<span className="dot">.</span>
              </>
            ),
            body: "Factory authorization means original manufacturer parts and service docs for the brands you own, so it's typically fixed right the first time.",
            points: [
              "Original manufacturer (OEM) parts only",
              "Factory-authorized for the brands we carry",
              "Backed by a repair warranty",
            ],
          },
        ]}
      />
      <Brands />
      <WarrantyTeaser />
      <CTA />
    </>
  );
}
