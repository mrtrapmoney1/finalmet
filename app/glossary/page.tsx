import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { GLOSSARY, GLOSSARY_CATEGORIES, glossaryByCategory } from "@/lib/glossary";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CTA } from "@/components/sections/CTA";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { ServiceLinks } from "@/components/ServiceLinks";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Repair Glossary",
  description:
    "Plain-English definitions for the terms on a repair estimate, OEM parts, diagnostic fee, board-level repair, T-Con, ESR, mica waveguide cover and more. Lincoln, NE.",
  path: "/glossary",
});

/**
 * DefinedTermSet JSON-LD — the schema.org type built for exactly this: a glossary
 * whose entries are individually addressable. Sits alongside the site-wide
 * LocalBusiness block in app/layout.tsx rather than replacing it.
 */
function glossaryJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: `${BUSINESS.name} Repair Glossary`,
    url: `${BUSINESS.url}/glossary`,
    hasDefinedTerm: GLOSSARY.map((g) => ({
      "@type": "DefinedTerm",
      "@id": `${BUSINESS.url}/glossary#${g.slug}`,
      name: g.term,
      description: g.body ? `${g.short} ${g.body}` : g.short,
      ...(g.aka?.length ? { alternateName: g.aka } : {}),
    })),
  };
}

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Glossary", path: "/glossary" },
];

export default function GlossaryPage() {
  return (
    <>
      <script {...jsonLdScript(glossaryJsonLd(), breadcrumbJsonLd(trail))} />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.heroTitle} display`}>
            What the words mean<span className="dot">.</span>
          </h1>
          <p className={styles.heroSub}>
            A repair estimate is full of terms nobody outside a service bench uses:
            T-Con, ESR, mica cover, OEM. None of it is meant to be impressive. This
            page says what each one actually means, in the words you would use
            yourself.
          </p>
          <div className={styles.heroActions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="/faq" variant="outline" size="lg">
              Read the FAQ
              <Icon name="arrow" size={20} />
            </Button>
          </div>
          <p className={styles.heroMeta}>
            {GLOSSARY.length} terms, {GLOSSARY_CATEGORIES.length} groups, nothing you need to memorize
          </p>
        </div>
      </section>

      {GLOSSARY_CATEGORIES.map((cat) => {
        const terms = glossaryByCategory(cat.id);
        if (!terms.length) return null;

        return (
          <section
            key={cat.id}
            className={`section ${styles.group}`}
            aria-labelledby={`g-${cat.id}`}
          >
            <div className="container">
              <div className={`${styles.groupHead} reveal`}>
                <h2 id={`g-${cat.id}`} className={`${styles.h2} display`}>
                  {cat.label}
                  <span className="dot">.</span>
                </h2>
                <p className={styles.lede}>{cat.blurb}</p>
              </div>

              <dl className={styles.list}>
                {terms.map((g) => (
                  <div key={g.slug} id={g.slug} className={styles.entry}>
                    <dt className={styles.termRow}>
                      <span className={styles.term}>{g.term}</span>
                      {g.aka?.length ? (
                        <span className={styles.akaWrap}>
                          <span className={styles.akaLabel}>also called</span>
                          {g.aka.map((a) => (
                            <span key={a} className={styles.aka}>
                              {a}
                            </span>
                          ))}
                        </span>
                      ) : null}
                    </dt>
                    <dd className={styles.def}>
                      <p className={styles.short}>{g.short}</p>
                      {g.body ? (
                        <p className={styles.body}>
                          {g.body}
                          {g.link ? (
                            <>
                              {" "}
                              <Link href={g.link.href}>{g.link.label}</Link>.
                            </>
                          ) : null}
                        </p>
                      ) : null}
                      {g.seeAlso?.length ? (
                        <p className={styles.seeAlso}>
                          <span className={styles.seeAlsoLabel}>See also</span>
                          {g.seeAlso.map((s) => {
                            const t = GLOSSARY.find((x) => x.slug === s);
                            if (!t) return null;
                            return (
                              <a key={s} href={`#${s}`} className={styles.seeAlsoLink}>
                                {t.term}
                              </a>
                            );
                          })}
                        </p>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        );
      })}

      <section className={`section ${styles.more}`} aria-labelledby="more-heading">
        <div className="container">
          <div className={`${styles.groupHead} reveal`}>
            <h2 id="more-heading" className={`${styles.h2} display`}>
              See these terms in context<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              Each service page lists the work that bench actually does, now with the
              vocabulary to read it.
            </p>
          </div>

          <ServiceLinks />
        </div>
      </section>

      <CTA
        heading="Still not sure what you're reading?"
        body="Call the shop and describe what it's doing. We'll tell you what it means in plain terms before anything is scheduled."
        photo="circuit-board"
      />
    </>
  );
}
