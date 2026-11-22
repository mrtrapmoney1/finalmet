import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import { Icon } from "@/components/ui/Icon";
import styles from "@/components/content/Content.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Metro TV & Appliances collects, uses, and protects the information you share when you contact us or request service, and the choices you have.",
  alternates: { canonical: `${BUSINESS.url}/privacy-policy` },
  robots: { index: false, follow: true },
};

const UPDATED = "October 4, 2026";

export default function PrivacyPage() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className={`container ${styles.inner} ${styles.legal}`}>
        <p className="eyebrow">Privacy Policy</p>
        <h1 className={`${styles.title} display`}>
          Your information, handled with care<span className="dot">.</span>
        </h1>
        <p className={styles.lede}>
          This policy explains what information {BUSINESS.name} collects when you use
          this website and how we use it. Last updated {UPDATED}.
        </p>

        <div className={styles.notice}>
          <Icon name="shield" size={20} />
          <span>
            This is a provisional policy describing how the site works today and is
            pending final review. It is not legal advice. For questions, call{" "}
            {BUSINESS.phone}.
          </span>
        </div>

        <div className={styles.prose}>
          <h2>Information we collect</h2>
          <p>
            This site has no user accounts, no contact form, and processes no
            payments online. We only receive your contact details when you choose
            to reach us yourself, by calling the shop, emailing us directly, or
            visiting in person. The site does record basic usage data through
            Google Analytics, described below.
          </p>

          <h2>How we use your information</h2>
          <p>
            We use the details you share solely to respond to your request, schedule
            and perform repair service, and follow up about your equipment. We do not
            sell your information.
          </p>

          <h2>Approximate location</h2>
          <p>
            Our hosting provider estimates a visitor&apos;s city and zip code from
            their IP address. On the home page we check that estimate once
            to show whether we offer in-home service where you are. We
            don&apos;t store it, log it or combine it with anything else, and the page
            works the same without it.
          </p>

          <h2>Cookies & analytics</h2>
          <p>
            We use Google Analytics 4 to understand how people find and use this
            site. It sets cookies in your browser and records things like the pages
            you view, how you arrived, your device and browser type, and your
            approximate location (city level). It also records when you tap a phone,
            email or directions link, and the first words you type into the
            &quot;What&apos;s it doing?&quot; problem search, so we can see which
            repair questions people have. We use this information only in
            aggregate to improve the site; it does not tell us who you are.
          </p>
          <p>
            Google processes this data under its own{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              privacy policy
            </a>
            . You can block Google Analytics with your browser&apos;s cookie
            settings or the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out add-on
            </a>
            . Your light/dark theme preference is stored locally in your browser
            and is not sent to us.
          </p>

          <h2>Sharing</h2>
          <p>
            We share information only as needed to perform a repair, for example with
            a manufacturer or a warranty provider when processing an authorized or
            covered claim, or where required by law.
          </p>

          <h2>Your choices</h2>
          <p>
            You can contact us at any time to ask what information we hold from your
            inquiries or to request that we delete it. Reach us at {BUSINESS.phone} or{" "}
            {BUSINESS.email}.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy as our practices evolve. Material changes will
            be reflected by the &quot;last updated&quot; date above.
          </p>

          <h2>Contact</h2>
          <p>
            {BUSINESS.name}, {BUSINESS.address}. Phone {BUSINESS.phone}, email{" "}
            {BUSINESS.email}.
          </p>
        </div>
      </div>
    </section>
  );
}
