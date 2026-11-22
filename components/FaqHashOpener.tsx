"use client";

import { useEffect } from "react";

/**
 * Other pages now link straight into a specific FAQ answer (Hero's "See exact
 * pricing", the WarrantyTeaser "paying out of pocket" panel, Triage's answer
 * card, ServiceDetail's coverage card — all point at
 * /faq#what-does-a-diagnostic-cost since /cod was cut). Native <details>
 * doesn't open itself for an incoming #hash, so without this a visitor
 * following one of those links lands on a closed accordion. No JS: the link
 * still scrolls to the right question, just closed — a visible click away,
 * not a dead end.
 */
function openFromHash() {
  let id: string;
  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return; // A malformed hash (e.g. "#%E0") must not crash the page.
  }
  if (!id) return;
  const el = document.getElementById(id);
  if (el instanceof HTMLDetailsElement) {
    el.open = true;
    el.scrollIntoView({ block: "start" });
  }
}

export function FaqHashOpener() {
  useEffect(() => {
    openFromHash();
    // Also covers in-page links to another answer while already on /faq.
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return null;
}
