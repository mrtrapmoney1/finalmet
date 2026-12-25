import { SERVICES } from "@/lib/business";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { BrandsTicker } from "./BrandsTicker";
import styles from "./Brands.module.css";

// Every brand we service — breadth is the selling point, don't trim it.
const BRANDS = Array.from(new Set(SERVICES.flatMap((s) => s.brands)));

export function Brands() {
  return (
    <section className={`section ${styles.wrap}`} aria-labelledby="brands-heading">
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={`${styles.head} reveal`}>
          <h2 id="brands-heading" className={`${styles.title} display`}>
            The brands we&apos;re built for<span className="dot">.</span>
          </h2>
          <p className={styles.lede}>
            Factory authorization means direct access to original manufacturer
            parts and service documentation. We order parts through{" "}
            <Link href="/parts#marcone">Marcone</Link> and <Link href="/parts#encompass">Encompass</Link>.
          </p>
        </div>

      </div>
      <BrandsTicker brands={BRANDS} />
      <div className={`container ${styles.inner}`}>
        <Link href="/home-warranty#coverage-map" className={styles.coverage}>
          Which warranty goes with your brand?
          <Icon name="arrow" size={18} />
        </Link>
        <Link href="/partners" className={styles.coverage}>
          Who we work with
          <Icon name="arrow" size={18} />
        </Link>
      </div>
    </section>
  );
}
