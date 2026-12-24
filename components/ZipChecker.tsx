"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/business";
import { COVERED_ZIPS } from "@/lib/service-area";
import { townForZip } from "@/lib/zip-towns";
import { Icon } from "@/components/ui/Icon";
import styles from "./ZipChecker.module.css";

const ZIP_SET = new Set(COVERED_ZIPS);

/**
 * Instant zip-code lookup: checked against COVERED_ZIPS on the client as you
 * type, no server round trip. The full region/zip enumeration on the page
 * stays underneath as the crawlable, no-JS source of truth — this is an
 * additive shortcut for the one thing most visitors actually want to know.
 */
export function ZipChecker({ className }: { className?: string }) {
  const [raw, setRaw] = useState("");
  const digits = raw.replace(/\D/g, "").slice(0, 5);
  const complete = digits.length === 5;
  const covered = complete && ZIP_SET.has(digits);

  return (
    <div className={`${styles.wrap} ${className ?? ""}`}>
      <label htmlFor="zip-check" className={styles.label}>
        Check your zip code
      </label>
      <input
        id="zip-check"
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={5}
        placeholder="e.g. 68505"
        value={digits}
        onChange={(e) => setRaw(e.target.value)}
        className={styles.input}
        aria-describedby="zip-check-result"
      />
      <p id="zip-check-result" className={styles.result} role="status" aria-live="polite">
        {!complete && "Type your zip for a yes or no."}
        {complete && covered && (
          <span className={styles.covered}>
            <Icon name="check" size={18} className={styles.resultIcon} />
            {`Yes. We come to ${townForZip(digits) ?? digits}.`}
          </span>
        )}
        {complete && !covered && (
          <span>
            {"Not on our list. Call "}
            <a href={BUSINESS.phoneHref} className={styles.resultLink}>
              {BUSINESS.phone}
            </a>
            {" to confirm."}
          </span>
        )}
      </p>
    </div>
  );
}
