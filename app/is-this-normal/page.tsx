import Link from "next/link";
import { NORMAL, type NormalQ } from "@/lib/normal";
import { symptomBySlug } from "@/lib/symptoms";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "Is this normal? Appliance behavior that often isn't a fault",
  description:
    "Long spin cycles, dishes that don't dry, a fridge that reads warm. What people call a repair shop about that often turns out to be normal, and how to tell when it isn't.",
  path: "/is-this-normal",
});

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "Repair guides", path: "/fix" },
  { name: "Is this normal?", path: "/is-this-normal" },
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Built from tickets where the technician found no fault or explained normal
 * behavior (see DECISIONS.md 2026-09-23). Every answer carries a "not normal
 * if" line so this page can never talk someone out of a real fault.
 * FAQPage markup is honest here: the page is visibly questions and answers.
 */
export default function IsThisNormalPage() {
  const groups = NORMAL.reduce<Record<string, NormalQ[]>>((acc, q) => {
    (acc[q.appliance] ??= []).push(q);
    return acc;
  }, {});
  const appliances = Object.keys(groups);

  return (
    <>
      <script
        {...jsonLdScript(
          // The "not normal if" caveat rides along in the markup too, so an
          // engine quoting the answer can't strip the part that protects people.
          faqJsonLd(
            NORMAL.map((q) => ({
              q: q.question,
              a: `${q.answer} Not normal if ${q.notNormalIf}`,
            })),
          ),
          breadcrumbJsonLd(trail),
        )}
      />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.title} display`}>
            Is this normal<span className="dot">?</span>
          </h1>
          <p className={styles.lede}>
            A lot of repair calls end with nothing broken. These are the ones we
            see again and again, and how to tell when it really is a problem.
          </p>
          <nav aria-label="Jump to appliance" className={styles.jump}>
            {appliances.map((a) => (
              <a key={a} href={`#${slugify(a)}`} className={styles.jumpLink}>
                {a}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {appliances.map((a) => (
        <section
          key={a}
          id={slugify(a)}
          className={`section ${styles.group}`}
          aria-labelledby={`h-${slugify(a)}`}
        >
          <div className="container">
            <h2 id={`h-${slugify(a)}`} className={`${styles.h2} display`}>
              {a}
              <span className="dot">.</span>
            </h2>
            <div className={styles.grid}>
              {groups[a]!.map((q) => {
                const related = q.symptom ? symptomBySlug(q.symptom) : undefined;
                return (
                  <article key={q.slug} id={q.slug} className={styles.card}>
                    <h3 className={styles.q}>{q.question}</h3>
                    <p className={styles.a}>{q.answer}</p>
                    {q.tryThis && (
                      <p className={styles.try}>
                        <strong>Try this:</strong> {q.tryThis}
                      </p>
                    )}
                    <p className={styles.notNormal}>
                      <strong>Not normal if:</strong> {q.notNormalIf}
                    </p>
                    {related && (
                      <Link href={`/fix/${related.slug}`} className={styles.more}>
                        Guide: {related.label}
                        <Icon name="arrow" size={16} />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
