import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import styles from "@/components/content/Content.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Metro TV & Appliances collects, uses, and protects the information you share when you contact us or request service, and the choices you have.",
  alternates: { canonical: `${BUSINESS.url}/privacy-policy` },
  robots: { index: false, follow: true },
};

const UPDATED = "December 24, 2026";

export default function PrivacyPage() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className={`container ${styles.inner} ${styles.legal}`}>
        <p className="eyebrow">Privacy Policy</p>
        <h1 className={`${styles.title} display`}>
          Your information, handled with care<span className="dot">.</span>
        </h1>
        <p className={styles.lede}>
          This policy explains what information {BUSINESS.name} collects, on this website
          and when you ask us for a repair, and how we use it. Last updated {UPDATED}.
        </p>

        <div className={styles.prose}>
          <h2>In short</h2>
          <ul>
            <li>We don&apos;t sell your personal information, and we don&apos;t use it for targeted advertising.</li>
            <li>This site has no accounts, no contact form and no online payments.</li>
            <li>We use Google Analytics to see how the site is used. You can turn it off.</li>
            <li>Call or email us to see, correct or delete what we hold about you.</li>
          </ul>

          <h2>Information you give us</h2>
          <p>
            When you call, email, message or visit us, we receive what you choose to share.
            For a repair, that is usually:
          </p>
          <ul>
            <li>your name, phone number, email and service address;</li>
            <li>the make, model, serial number and problem, and proof of purchase if there is a claim;</li>
            <li>warranty or service plan details, such as a claim number;</li>
            <li>a record of the diagnosis, the estimate, the parts used and the payment.</li>
          </ul>
          <p>
            For warranty and plan repairs, the manufacturer or plan company may send us these
            details when it assigns the job to us.
          </p>

          <h2>Information the site collects</h2>
          <p>
            <strong>Google Analytics.</strong> We use Google Analytics 4 to understand how people find
            and use this site. It sets cookies in your browser and records the pages you view, how you
            arrived, your device and browser type, and your approximate location. It also
            records when you tap a phone, email or directions link, and what you type into the
            &quot;What&apos;s it doing?&quot; problem search (up to 60 characters, with numbers removed).
            Please don&apos;t type personal details there. If you use &quot;Start my repair&quot;, it records
            the options you picked, not your name or contact details. The repair helper in the corner
            gives automatic answers. It records which problem and options you chose. What you type there
            stays in your browser unless you choose to email it to us. We have turned off Google&apos;s advertising
            features, and we look at this information in aggregate to improve the site.
          </p>
          <p>
            Google explains what it does with this data in{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              How Google uses information from sites or apps that use our services
            </a>
            .
          </p>
          <p>
            <strong>Approximate location.</strong> Our hosting provider estimates a visitor&apos;s city
            and zip code from their IP address. On the home page we check that estimate once to show
            whether we offer in-home service where you are. We don&apos;t store it or combine it with
            anything else, and the page works the same without it.
          </p>
          <p>
            <strong>Server records.</strong> Like most websites, our hosting provider, Vercel, handles
            technical details of each visit, such as the IP address, the page requested and the time, to
            deliver the site and keep it secure.
          </p>
          <p>
            <strong>Theme choice.</strong> Your light or dark setting is saved in your own browser. It is
            not sent to us.
          </p>

          <h2>How we use it</h2>
          <p>
            We use the details you share to answer you, schedule and perform the repair, order parts,
            process a warranty or plan claim, take payment, stand behind our work afterward, and keep the
            business and tax records we are required to keep.
          </p>

          <h2>Who we share it with</h2>
          <p>We share only what each one needs:</p>
          <ul>
            <li>the manufacturer, warranty provider or service plan company, for a claim under its coverage;</li>
            <li>parts suppliers, when a part is ordered for your equipment;</li>
            <li>companies that provide services to us, such as website hosting, analytics, email and payment processing;</li>
            <li>public authorities, where the law requires it;</li>
            <li>a new owner, if the business is ever sold, under the same commitments.</li>
          </ul>
          <p>
            We don&apos;t sell personal information, including sensitive information, and we don&apos;t share
            it for targeted advertising. For that reason the site does not respond differently to browser
            &quot;Do Not Track&quot; signals.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep repair records for as long as we need them to support the repair, handle warranty
            claims, and meet tax and legal requirements. Google Analytics deletes visit-level data
            on the schedule set in our account.
          </p>

          <h2>Security</h2>
          <p>
            We take reasonable steps to protect the information we hold, and this site uses an encrypted
            connection. No system is completely secure, so please don&apos;t email card numbers
            or passwords to us.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us for a copy of the information we hold about you, or ask us to correct or delete
            it, wherever you live. Call{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> or email{" "}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>. We may ask you to confirm who you are,
            and we aim to answer within 45 days. We may have to keep some records, for example for tax or
            an open claim, and we will tell you if so.
          </p>
          <p>
            To stop Google Analytics, block cookies in your browser settings or install the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out add-on
            </a>
            . The site works the same without it.
          </p>

          <h2>Children</h2>
          <p>
            This site is for people arranging repairs. It is not directed to children under 13, and
            we don&apos;t knowingly collect information from them.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Our pages link to manufacturers, plan companies, Google Maps and others. Their own privacy
            policies apply once you follow a link.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change how we handle information, we will update this page and the date at the top.
          </p>

          <h2>Contact</h2>
          <p>
            {BUSINESS.name}, {BUSINESS.address}. Phone{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>, email{" "}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>. Hours: {BUSINESS.hours}.
          </p>
        </div>
      </div>
    </section>
  );
}
