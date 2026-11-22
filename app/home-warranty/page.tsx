import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { pageMeta } from "@/lib/seo";
import { faqJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/schema";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Figure } from "@/components/ui/Figure";
import { CTA } from "@/components/sections/CTA";
import type { ImageName } from "@/lib/images";
import { cssVars } from "@/lib/css-vars";
import styles from "./page.module.css";

const SEG_PHOTO: Record<string, ImageName> = {
  Appliances: "washer",
  "TVs & screens": "tv-living",
  "Audio gear": "stereo-receiver",
  "Commercial microwaves": "kitchen",
};

export const metadata = pageMeta({
  title: "Home Warranty Appliance Repair",
  description:
    "Your appliance, TV, audio or microwave repair may already be covered. We're factory-authorized in Lincoln, NE: check your warranty, then ask for us by name.",
  path: "/home-warranty",
});

/* Each segment click-through lands on the matching service detail page — the card
   already advertised itself as interactive (hover lift + accent border) before it
   linked anywhere. `action` names the destination so the link reads on its own in a
   screen reader's link list, where "Appliances" alone would not. */
const SEGMENTS = [
  {
    tag: "Homeowners",
    title: "Appliances",
    line: "Washer, dryer, fridge or range down at home.",
    covers: ["Home warranties", "Manufacturer warranty"],
    href: "/appliance",
    action: "Appliance repair",
  },
  {
    tag: "Homes & businesses",
    title: "TVs & screens",
    line: "The set in the den, or a wall of screens at the bar.",
    covers: ["Extended plans", "Allstate SquareTrade"],
    href: "/tv",
    action: "TV repair",
  },
  {
    tag: "Collectors",
    title: "Audio gear",
    line: "A receiver, amp or turntable gone quiet.",
    covers: ["Manufacturer warranty", "Extended coverage"],
    href: "/audio",
    action: "Audio repair",
  },
  {
    tag: "Restaurants",
    title: "Commercial microwaves",
    line: "The workhorse your kitchen runs on.",
    covers: ["Manufacturer warranty", "Service agreements"],
    href: "/commercial",
    /* "Microwave repair", not "Commercial microwave repair": the longer label wraps
       to two lines in the card and strands the arrow. The card's tag (Restaurants)
       and title already carry "commercial", and this keeps all four actions parallel. */
    action: "Microwave repair",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Start at the brand",
    body: "Most manufacturers let you check warranty status and file a claim right on their website. Look up your unit's brand first.",
  },
  {
    n: "02",
    title: "Call your warranty or plan",
    body: "Home warranty, extended plan, or Allstate SquareTrade, in our opinion one of the best out there. Open a claim, then ask for Metro TV & Appliances by name.",
  },
  {
    n: "03",
    title: "Check your home insurance",
    body: "Some policies quietly cover appliances. A two-minute look could cover the whole repair before you ever pay out of pocket.",
  },
];

/* What a provider asks for on the first call. Locations are written with
   softeners ("usually", "often") per standards/voice-tone-standard.md: tag
   placement varies by model and company-facts.md doesn't record it, so this
   points people to the right places without asserting a fact we don't own. */
const PREP = [
  {
    icon: "chip" as const,
    label: "Model number",
    body: "Usually on a tag inside the door frame, behind a drawer, or on the back panel. This is the one they'll ask for first.",
  },
  {
    icon: "doc" as const,
    label: "Serial number",
    body: "Almost always on the same tag. It's how they date the unit and check what it shipped with.",
  },
  {
    icon: "clock" as const,
    label: "Roughly when you bought it",
    body: "A receipt helps but often isn't required. Even the month and the retailer is usually enough to get started.",
  },
  {
    icon: "wrench" as const,
    label: "What it's actually doing",
    body: "In plain words: \"won't spin\", \"warm at the top\", \"trips the breaker\". You don't need the technical term.",
  },
];

/* The three questions that change the answer. Each is sourced: sealed-system
   and goodwill terms are authored in lib/glossary.ts; the dispatch question
   comes from the SquareTrade flow in standards/company-facts.md, where the
   customer must call us to trigger dispatch because the provider doesn't
   reliably notify us. That last one isn't stated anywhere else on the site. */
const ASK = [
  {
    q: "“Is this a sealed-system failure?”",
    a: "Worth asking on any fridge or freezer that isn't cooling. Many brands cover the sealed system, the compressor and refrigeration circuit, for years longer than the rest of the unit, so a failure that looks out of warranty sometimes isn't.",
    href: "/glossary#sealed-system",
    label: "What a sealed system is",
  },
  {
    q: "“Is there any goodwill coverage on this unit?”",
    a: "Manufacturers sometimes pay for part or all of a repair after the warranty has run out, most often on a newer unit with an expensive failure. It's discretionary and never guaranteed, but you lose nothing by asking.",
    href: "/glossary#goodwill-coverage",
    label: "What goodwill coverage means",
  },
  {
    q: "“Who dispatches the technician, and can I request Metro TV?”",
    a: "This is the one that stalls repairs. On some extended plans the provider ships parts straight to you and waits for you to arrange the install, and we may not be told a claim exists at all. If your plan works that way, call us once your claim is open and we'll pick it up from there.",
    href: null,
    label: null,
  },
];

const FAQ = [
  {
    q: "How do I know if I'm covered?",
    a: "Start with whoever sold you the coverage: the manufacturer, your home-warranty or extended-plan provider, or your home insurer. Each sets its own terms, so a quick call or website check is the fastest way to know.",
  },
  {
    q: "Will it cover the whole repair?",
    a: "That depends on your plan's terms, deductible and limits, which are set by your provider, not by us. We always give you a written estimate up front so nothing about cost is a surprise.",
  },
  {
    q: "What if I'm not covered?",
    a: "No problem. We repair plenty of equipment without coverage, with original manufacturer parts and a written estimate before any work begins.",
  },
];

export default function HomeWarrantyPage() {
  return (
    <>
      {/* FAQPage is legitimate here: these exact questions and answers are
          rendered below as <details> the visitor can open and read. */}
      <script
        {...jsonLdScript(
          faqJsonLd(FAQ),
          breadcrumbJsonLd([
            { name: "Home", path: "" },
            { name: "Home Warranty", path: "/home-warranty" },
          ]),
        )}
      />
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <p className={`eyebrow ${styles.heroEyebrow}`}>You may already be covered</p>
          <h1 className={`${styles.heroTitle} display`}>
            Your repair may already be covered<span className="dot">.</span>
          </h1>
          <p className={styles.heroSub}>
            A dead dishwasher at home. A wall of dark TVs at the bar. A receiver gone
            silent. A kitchen without its microwave. Different gear, same good news: a
            warranty, plan, or manufacturer coverage may already pay for the fix.
            Before you pay out of pocket, it&apos;s worth a look.
          </p>
          <div className={styles.heroActions}>
            <Button href="#first-steps" variant="accent" size="lg">
              See your first steps
              <Icon name="arrow" size={20} />
            </Button>
            <Button href={BUSINESS.phoneHref} variant="outline" size="lg">
              <Icon name="phone" size={20} />
              {BUSINESS.phone}
            </Button>
          </div>
          <p className={styles.heroMeta}>
            Factory-authorized, OEM parts only, Nebraska since {BUSINESS.founded}
          </p>
        </div>
      </section>

      <section className={`section ${styles.segments}`} aria-labelledby="seg-heading">
        <div className="container">
          <div className={`${styles.head} reveal`}>
            <p className="eyebrow">Whatever you&apos;re bringing us</p>
            <h2 id="seg-heading" className={`${styles.h2} display`}>
              Odds are, something already covers it<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              Four kinds of customer, one habit worth keeping: check what&apos;s
              covering your equipment before the repair comes out of your pocket.
            </p>
          </div>
          <ul className={styles.segGrid}>
            {SEGMENTS.map((seg, i) => (
              <li
                key={seg.title}
                className={`${styles.segCard} reveal`}
                style={cssVars({ "--reveal-delay": `${i * 60}ms` })}
              >
                <Figure
                  name={SEG_PHOTO[seg.title] ?? "repair-hands"}
                  ratio={16 / 9}
                  framed={false}
                  sizes="(min-width: 760px) 24vw, 90vw"
                  className={styles.segPhoto}
                />
                <p className={styles.segTag}>{seg.tag}</p>
                <h3 className={styles.segTitle}>{seg.title}</h3>
                <p className={styles.segLine}>{seg.line}</p>
                <p className={styles.segCoversLabel}>Often covered by</p>
                <ul className={styles.pills}>
                  {seg.covers.map((c) => (
                    <li key={c} className={styles.pill}>
                      {c}
                    </li>
                  ))}
                </ul>
                <Link href={seg.href} className={styles.segLink}>
                  {seg.action}
                  <Icon name="arrow" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="first-steps"
        className={`section ${styles.steps}`}
        aria-labelledby="steps-heading"
      >
        <div className="container">
          <div className={`${styles.head} reveal`}>
            <p className="eyebrow">Your first steps</p>
            <h2 id="steps-heading" className={`${styles.h2} display`}>
              How to get it fixed<span className="dot">.</span>
            </h2>
            <p className={styles.lede}>
              The fastest path starts with your coverage, not with us. Here&apos;s
              where to look, in order.
            </p>
          </div>
          <ol className={styles.stepGrid}>
            {STEPS.map((step, i) => (
              <li
                key={step.n}
                className={`${styles.step} reveal`}
                style={cssVars({ "--reveal-delay": `${i * 60}ms` })}
              >
                <span className={styles.stepNum} aria-hidden="true">{step.n}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
              </li>
            ))}
          </ol>

          {/* The practical layer under the three steps: what a provider asks
              for, and what to ask them back. Deliberately here rather than on a
              route of its own — #first-steps is already the inbound anchor from
              WarrantyTeaser, and a second coverage page would compete with this
              one for the same intent (the overlap Phase 4 removed). */}
          <div className={`${styles.prep} reveal`}>
            <h3 className={styles.prepTitle}>Before you call, have this in hand</h3>
            <p className={styles.prepLede}>
              Every provider asks for the same four things. Gathering them first
              usually turns three phone calls into one.
            </p>
            <ul className={styles.prepGrid}>
              {PREP.map((item, i) => (
                <li
                  key={item.label}
                  className={`${styles.prepItem} reveal`}
                  style={cssVars({ "--reveal-delay": `${i * 60}ms` })}
                >
                  <span className={styles.prepIcon} aria-hidden="true">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <div>
                    <p className={styles.prepLabel}>{item.label}</p>
                    <p className={styles.prepBody}>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.ask} reveal`}>
            <h3 className={styles.prepTitle}>Three questions worth asking</h3>
            <p className={styles.prepLede}>
              Coverage is the provider&apos;s call, not ours. These are the
              questions that most often change their answer.
            </p>
            <ul className={styles.askList}>
              {ASK.map((item) => (
                <li key={item.q} className={styles.askItem}>
                  <p className={styles.askQ}>{item.q}</p>
                  <p className={styles.askA}>{item.a}</p>
                  {item.href && item.label && (
                    <Link href={item.href} className={styles.askLink}>
                      {item.label}
                      <Icon name="arrow" size={16} />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.split} reveal`}>
            <p className={styles.splitText}>
              <strong>Covered?</strong> Request Metro TV &amp; Appliances and call us to
              schedule. We&apos;ll take it from there with original manufacturer parts.
            </p>
            <p className={styles.splitText}>
              <strong>Paying out of pocket?</strong> See what a repair runs.{" "}
              {/* /cod was cut in Phase 4; its exact pricing lives on the FAQ's
                  diagnostic-cost answer, which FaqHashOpener expands on arrival. */}
              <Link href="/faq#what-does-a-diagnostic-cost" className={styles.splitLink}>
                See diagnostic pricing
                <Icon name="arrow" size={16} />
              </Link>
            </p>
          </div>

          <div className={styles.disclaimer}>
            <p className={styles.disclaimerLabel}>Provider terms</p>
            <p className={styles.disclaimerBody}>
              Coverage, deductibles and approvals are determined by your provider and the
              terms of your plan. Metro TV &amp; Appliances performs the repair work; we
              don&apos;t set or guarantee your plan&apos;s coverage.
            </p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.faq}`} aria-labelledby="faq-heading">
        <div className={`container ${styles.faqInner}`}>
          <h2 id="faq-heading" className={`${styles.h2} display`}>
            Quick questions<span className="dot">.</span>
          </h2>
          <div className={styles.faqList}>
            {FAQ.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqQ}>
                  {item.q}
                  <Icon name="arrow" size={18} className={styles.faqChevron} />
                </summary>
                <p className={styles.faqA}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA
        heading="Not sure where you stand?"
        body="Call the shop, tell us what's broken and we'll help you figure out the fastest way to get it covered and fixed."
        photo="tv-couch"
      />
    </>
  );
}
