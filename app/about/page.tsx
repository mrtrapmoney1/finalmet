import Link from "next/link";
import { BUSINESS, TRUST_BADGES } from "@/lib/business";
import { MSA } from "@/lib/partners";
import { pageMeta } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { CertificateWall } from "@/components/sections/CertificateWall";
import { CTA } from "@/components/sections/CTA";
import { ServiceLinks } from "@/components/ServiceLinks";
import { cssVars } from "@/lib/css-vars";
import styles from "./page.module.css";

export const metadata = pageMeta({
  title: "About Us",
  description: `Factory-authorized appliance, TV, audio and commercial microwave repair in Lincoln, NE since ${BUSINESS.founded}. Root-cause diagnosis, OEM parts, and a written estimate before any work.`,
  path: "/about",
});

/* Grounded in standards/company-facts.md — no invented history, staff, or
   claims beyond what's documented there. No team bios or testimonials:
   company-facts.md is explicit that both are placeholder content in the
   reference repos and must come from the owner, not be invented. */
const PRINCIPLES = [
  {
    icon: "chip" as const,
    title: "Root-cause diagnosis",
    body: "We find what actually failed before we talk about parts. Fault codes and testing come first, not a guess.",
  },
  {
    icon: "doc" as const,
    title: "Written estimate, every time",
    body: "You see the cost in writing before any repair starts. Nothing moves forward without your approval.",
  },
  {
    icon: "shield" as const,
    title: "Original parts first",
    body: "We repair appliances and commercial microwaves with original manufacturer (OEM) parts, and we work from the service documentation for your model. For a TV or audio gear, ask what will go in.",
  },
  {
    icon: "wrench" as const,
    title: "Tested down to the board",
    body: "TVs, audio and commercial microwaves are tested at the board before we quote. Sometimes one component is enough. Sometimes the board or panel has to be replaced, and the estimate says so.",
  },
];

const trail: Crumb[] = [
  { name: "Home", path: "" },
  { name: "About us", path: "/about" },
];

export default function AboutPage() {
  return (
    <>
      <script {...jsonLdScript(breadcrumbJsonLd(trail))} />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <Breadcrumbs trail={trail} />
          <h1 className={`${styles.heroTitle} display`}>
            Lincoln&apos;s repair shop since {BUSINESS.founded}
            <span className="dot">.</span>
          </h1>
          <p className={styles.heroSub}>
            Metro TV &amp; Appliances was founded in {BUSINESS.founded} by Mr.
            Fiedler. {BUSINESS.yearsInService} years later, we diagnose
            to the real cause, put the estimate in writing, and never start a repair without your approval.
          </p>
          <div className={styles.heroActions}>
            <Button href={BUSINESS.phoneHref} variant="accent" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
            <Button href="/contact#start" variant="outline" size="lg">
              Start my repair
            </Button>
          </div>
          <ul className={styles.heroCreds} aria-label="Credentials">
            {TRUST_BADGES.map((b) => (
              <li key={b.label} className={styles.heroCred}>
                {"href" in b && b.href ? (
                  <a href={b.href} className={styles.heroCredLink}>
                    {b.label}
                  </a>
                ) : (
                  b.label
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.principles}`} aria-labelledby="principles-heading">
        <div className="container">
          <div className={`${styles.head} reveal`}>
            <p className="eyebrow">How we work</p>
            <h2 id="principles-heading" className={`${styles.h2} display`}>
              Four rules that don&apos;t change<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              Whether it&apos;s a washer at your house or a microwave in a
              restaurant kitchen, every repair runs on the same standard.
            </p>
          </div>

          <ul className={styles.principleGrid}>
            {PRINCIPLES.map((p, i) => (
              <li
                key={p.title}
                className={`${styles.principleCard} reveal`}
                style={cssVars({ "--reveal-delay": `${i * 70}ms` })}
              >
                <span className={styles.principleIcon} aria-hidden="true">
                  <Icon name={p.icon} size={22} />
                </span>
                <h3 className={styles.principleTitle}>{p.title}</h3>
                <p className={styles.principleBody}>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.story}`} aria-labelledby="story-heading">
        <div className={`container ${styles.storyGrid}`}>
          <div className="reveal">
            <p className="eyebrow">Since {BUSINESS.founded}</p>
            <h2 id="story-heading" className={`${styles.h2} display`}>
              A Lincoln repair bench, not a call center
              <span className="dot">.</span>
            </h2>
            <p className={styles.storyBody}>
              Metro TV &amp; Appliances is factory-authorized across 13+
              brands and holds a BBB Accredited Business A+ rating. We&apos;re
              a Samsung Established Authorized Service Center, which means we
              get original parts and the service documentation written for
              your exact model instead of working from a generic guide.
            </p>
            <p className={styles.storyBody}>
              Parts come through <Link href="/parts#marcone">Marcone</Link> and{" "}
              <Link href="/parts#encompass">Encompass</Link>, and we&apos;re a member of the{" "}
              <Link href="/parts#msa">
                {MSA.name} ({MSA.short})
              </Link>
              .
            </p>
            <p className={styles.storyBody}>
              Appliance repair happens at your home, across 200+ zip codes in
              Nebraska and western Iowa. TV, audio and commercial microwave repair is bench work done at our Lincoln shop, since it needs instruments that don&apos;t travel.
            </p>
            <Button href="/service-area" variant="ghost" className={styles.storyLink}>
              Check if we reach you
              <Icon name="arrow" size={18} />
            </Button>
          </div>
          <Figure
            name="storefront"
            ratio={16 / 9}
            overlay={false}
            sizes="(min-width: 900px) 40vw, 100vw"
            caption={`${BUSINESS.street}, ${BUSINESS.city}`}
            className={`${styles.storyPhoto} reveal`}
          />
        </div>
      </section>

      <CertificateWall />

      <section className={`section ${styles.services}`} aria-labelledby="services-heading">
        <div className="container">
          <div className={`${styles.head} reveal`}>
            <h2 id="services-heading" className={`${styles.h2} display`}>
              What we repair<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              Four specialties, each with brands we&apos;re factory-authorized to service.
            </p>
          </div>
          <ServiceLinks />
        </div>
      </section>

      <CTA
        heading="Got something that stopped working?"
        body={`Call ${BUSINESS.phone} or email the shop. We'll figure out the next step with you.`}
        photo="repair-hands"
      />
    </>
  );
}
