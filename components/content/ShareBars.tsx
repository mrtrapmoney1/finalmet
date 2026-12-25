import type { ReactNode } from "react";
import { shareDisplay, type ShareDisplay } from "@/lib/shares";
import { cssVars } from "@/lib/css-vars";
import styles from "./ShareBars.module.css";

export interface ShareRow {
  label: string;
  /** 0-1. Omitted when the sample is too small to rank honestly: the row then shows order only. */
  share?: number;
  /** Precomputed value (mixDisplay rounds a part-to-whole list together). Wins over `share`. */
  shown?: ShareDisplay;
  note?: ReactNode;
}

/**
 * Ranked share meters for figures from our own records ("what usually failed",
 * an area's appliance mix). Server-only, no JS. Each row is a label, its value
 * in words, a full-width meter under them (so it fits a phone), and an optional
 * note. The meter is decorative (aria-hidden): the text always carries the
 * value. Cause shares need not sum to 100% (one repair can involve several
 * parts), so each bar is measured against the whole sample. Part-to-whole
 * mixes pass `shown` from mixDisplay(), which makes them add up to 100%.
 */
export function ShareBars({ rows, sample, className }: { rows: ShareRow[]; sample: number; className?: string }) {
  return (
    <ol className={`${styles.list} ${className ?? ""}`}>
      {rows.map((row) => {
        const shown = row.shown ?? (row.share === undefined ? null : shareDisplay(row.share, sample));
        return (
          <li key={row.label} className={`${styles.row} reveal`}>
            <div className={styles.head}>
              <span className={styles.label}>{row.label}</span>
              {shown && <span className={styles.value}>{shown.label}</span>}
            </div>
            {shown && (
              <span className={styles.track} aria-hidden="true">
                <span className={styles.fill} style={cssVars({ "--share": `${shown.width}%` })} />
              </span>
            )}
            {row.note && <p className={styles.note}>{row.note}</p>}
          </li>
        );
      })}
    </ol>
  );
}
