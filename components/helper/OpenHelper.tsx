"use client";

import { Icon } from "@/components/ui/Icon";
import { openHelper } from "./open-helper";
import styles from "./Helper.module.css";

/** In-page way in, for a guide that lists the same checks. Hidden without JS. */
export function OpenHelper({ children }: { children: string }) {
  return (
    <button type="button" onClick={openHelper} className={`js-only ${styles.inPage}`} aria-haspopup="dialog">
      {children}
      <Icon name="arrow" size={18} />
    </button>
  );
}
