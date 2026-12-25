import Image from "next/image";
import Link from "next/link";
import { CERTIFICATES, type Certificate } from "@/lib/certificates";
import { cssVars } from "@/lib/css-vars";
import { img } from "@/lib/images";
import { Icon } from "@/components/ui/Icon";
import styles from "./CertificateWall.module.css";

const FRAME: Record<Certificate["frame"], string | undefined> = {
  black: styles.black,
  red: styles.red,
  gilt: styles.gilt,
};

const viewerId = (c: Certificate) => `view-${c.photo}`;

/**
 * The shop's framed certificates as a wall you walk along sideways.
 *
 * No JavaScript: the wall is a scroller, the turn of each frame and the light on its
 * glass follow the scroll position in CSS, and a certificate opens in a native popover
 * (Escape or a tap outside closes it). The large pictures load only when one is opened.
 */
export function CertificateWall() {
  const wall = img("certificate-wall");
  return (
    <section id="certificates" className={`section ${styles.wall}`} aria-labelledby="certificates-heading">
      <div className={`container ${styles.head}`}>
        <h2 id="certificates-heading" className={`${styles.title} display`}>
          Walk along our wall<span className="dot">.</span>
        </h2>
        <p className={styles.lede}>
          Training, awards and a warranty appointment from the brands, starting in 1987. Scroll sideways, and open any
          one to read it.
        </p>
      </div>

      <div className={styles.rail} role="region" aria-label="Framed certificates, scrolls sideways" tabIndex={0}>
        <ul className={styles.hang}>
          {CERTIFICATES.map((c) => {
            const photo = img(c.photo);
            return (
              <li
                key={c.photo}
                className={`${styles.spot} ${c.large ? styles.large : ""}`}
                style={cssVars({ "--ratio": (photo.width / photo.height).toFixed(4) })}
              >
                <button type="button" className={`${styles.frame} ${FRAME[c.frame]}`} popoverTarget={viewerId(c)}>
                  <span className={styles.glass}>
                    <Image
                      className={styles.paper}
                      src={photo.src}
                      alt={`Open: ${photo.alt}`}
                      width={photo.width}
                      height={photo.height}
                      sizes={c.large ? "(min-width: 900px) 480px, 220px" : "(min-width: 900px) 260px, 130px"}
                      placeholder="blur"
                      blurDataURL={photo.blurDataURL}
                    />
                  </span>
                </button>
                <p className={styles.label}>
                  {c.year && <strong className={styles.year}>{c.year}</strong>} {c.title}
                </p>
              </li>
            );
          })}
          <li
            className={`${styles.spot} ${styles.large} ${styles.end}`}
            style={cssVars({ "--ratio": (wall.width / wall.height).toFixed(4) })}
          >
            <Image
              className={styles.photo}
              src={wall.src}
              alt={wall.alt}
              width={wall.width}
              height={wall.height}
              sizes="(min-width: 900px) 1280px, 640px"
              placeholder="blur"
              blurDataURL={wall.blurDataURL}
            />
            <p className={styles.label}>Part of the wall itself, with our Better Business Bureau Honor Roll certificates.</p>
          </li>
        </ul>
      </div>

      <p className={`container ${styles.note}`}>
        These show where our training comes from, not what we&apos;re authorized for today. For that, see{" "}
        <Link href="/brands">our current brands</Link>. Staff names are taken off for privacy.
      </p>

      {CERTIFICATES.map((c) => {
        const photo = img(c.photo);
        return (
          <div
            key={c.photo}
            id={viewerId(c)}
            popover="auto"
            role="dialog"
            aria-label={c.title}
            className={styles.viewer}
            style={cssVars({ "--ratio": (photo.width / photo.height).toFixed(4) })}
          >
            <Image
              className={styles.full}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 900px) 1080px, 92vw"
            />
            <div className={styles.about}>
              <p>
                <strong>{c.title}.</strong> {c.detail}
              </p>
              <button type="button" className={styles.close} popoverTarget={viewerId(c)} popoverTargetAction="hide">
                <Icon name="close" size={18} />
                Close
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
