"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onStoreChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * True when the user has requested reduced motion. SSR-safe: `getServerSnapshot` keeps
 * the server/first-paint render at a stable `false`, then `useSyncExternalStore` syncs to
 * the real value on mount and on preference change — no `useEffect` + `setState`, so no
 * synchronous setState-in-effect and no hydration mismatch.
 * Every interaction in this codebase must check this and fall back to a static,
 * fully-readable state when it is true.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
