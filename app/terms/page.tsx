import Link from "next/link";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";
import styles from "@/components/content/Content.module.css";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use governing the Metro TV & Appliances website: acceptable use, intellectual property, third-party links, disclaimers, and limitations of liability.",
  alternates: { canonical: `${BUSINESS.url}/terms` },
  robots: { index: false, follow: true },
};

const UPDATED = "December 25, 2026";

export default function TermsPage() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className={`container ${styles.inner} ${styles.legal}`}>
        <p className="eyebrow">Terms of Use</p>
        <h1 className={`${styles.title} display`}>
          The fine print, kept simple<span className="dot">.</span>
        </h1>
        <p className={styles.lede}>
          These terms govern your use of this website. Last updated {UPDATED}.
        </p>

        <div className={styles.prose}>
          <h2>Using this site</h2>
          <p>
            This site describes {BUSINESS.name} and our repair services. By using it, you agree to these
            terms. Please don&apos;t misuse it: don&apos;t try to break into it, overload it, copy it in bulk
            for another business, or use it for anything unlawful.
          </p>
          <p>
            We aim to keep the site accurate, but details such as fees, hours, service area and
            availability can change. If something matters to your decision, call us to confirm it.
          </p>

          <h2>Repairs and estimates</h2>
          <p>
            Contacting us through this site does not create a service contract. A repair begins only after a
            diagnosis and a written estimate that you approve. Diagnostic fees listed on this site are
            current when published and depend on the equipment and where you are; we confirm yours
            when you book.
          </p>
          <p>
            This site does not sell products or take payments.
          </p>

          <h2>Repair warranty</h2>
          <p>
            Repairs you pay for yourself carry a 30-day parts-and-labor warranty, as described when we
            do the work. For manufacturer warranty or service plan repairs, the manufacturer
            or plan company decides what is covered and for how long. We don&apos;t sell warranties or
            service plans.
          </p>

          <h2>Repair guides and safety</h2>
          <p>
            Our repair guides are general information, not instructions for your exact
            model. Appliances and TVs can hold dangerous voltage even when unplugged, and some use gas.
            Follow the manufacturer&apos;s manual, and stop and call a professional if you are unsure. If
            you smell gas, leave the building and call your gas utility or 911.
          </p>

          <h2>Brands and other companies</h2>
          <p>
            Brand, retailer and plan company names belong to their owners. We use them to describe the
            equipment we repair and the coverage customers ask about. Unless a page says we are authorized by a
            company, its name here does not mean that it sponsors or endorses us.
          </p>
          <p>
            Links to other sites are there for convenience. We don&apos;t control those sites and are not
            responsible for their content.
          </p>

          <h2>Our content</h2>
          <p>
            The text, design, logo and photos on this site belong to {BUSINESS.name} or are used with
            permission. You are welcome to link to any page and to print pages for your own use.
          </p>
          <p>
            We use AI tools to help draft our blog posts, and check the facts against the pages they link to.
          </p>

          <h2>Disclaimer and liability</h2>
          <p>
            This site is provided &quot;as is&quot; for information. To the extent the law allows, we
            are not liable for losses that come from using, or being unable to use, the site itself.
            Nothing in these terms limits the warranty on a repair we perform, or any right you
            have as a consumer that cannot be waived.
          </p>

          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of the State of Nebraska. If one part cannot be enforced,
            the rest still applies.
          </p>

          <h2>Privacy and changes</h2>
          <p>
            Our <Link href="/privacy-policy">privacy policy</Link> explains how we handle information. We may
            update these terms; the date at the top shows the latest version.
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
