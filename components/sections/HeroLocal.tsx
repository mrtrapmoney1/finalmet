"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Hero.module.css";

type Geo = { covered: true; place: string; area: string; href: string } | { covered: false };

/**
 * "In-home repair in Omaha." line under the Triage, shown only when the
 * visitor's approximate location (app/api/geo) falls inside our coverage.
 * Outside it, or with no JS, the reserved line stays empty, so nothing shifts
 * and nothing is hidden. Crawlers get the static page, never this line.
 */
export function HeroLocal() {
  const [geo, setGeo] = useState<Geo | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/geo", { signal: controller.signal })
      .then((r) => (r.ok ? (r.json() as Promise<Geo>) : null))
      .then((g) => g && setGeo(g))
      .catch(() => {
        /* Offline, blocked or aborted: the line just stays empty. */
      });
    return () => controller.abort();
  }, []);

  return (
    <p className={styles.local} aria-live="polite">
      {geo?.covered && (
        <>
          In-home appliance repair in {geo.place}.{" "}
          <Link href={geo.href} className={styles.localLink}>
            See {geo.area} service
          </Link>
        </>
      )}
    </p>
  );
}
