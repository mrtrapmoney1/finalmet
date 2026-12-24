"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * One delegated listener for the conversions that happen through plain links —
 * phone taps, email clicks and directions — anywhere on the site. Delegation
 * means the header, hero, footer, every CTA and every fallback link are covered
 * without each component having to remember to instrument itself.
 *
 * Capture phase, because a `tel:` tap hands the page over to the dialer almost
 * immediately; listening on capture fires before navigation starts.
 *
 * Directions counts as a conversion here, not vanity: TV and audio are
 * drop-off at the Lincoln shop only, so someone routing to 1107 N
 * Cotner is as strong an intent signal as a call. It was previously invisible.
 */
export function ConversionEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      const link = el?.closest?.("a");
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) {
        track("contact_call", { method: "phone" });
      } else if (href.startsWith("mailto:")) {
        track("contact_email", { method: "email" });
      } else if (/^https?:\/\/(www\.)?google\.[^/]+\/maps\/dir\//.test(href)) {
        // Directions deep links only (BUSINESS.directionsUrl), not the
        // /maps/place/ listing: only a route request is a visit intent.
        track("directions_click", { method: "map" });
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
