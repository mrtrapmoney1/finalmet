"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

interface InViewOptions {
  /** Fraction of the element visible before firing (0..1). */
  threshold?: number;
  /** Margin around the root, e.g. "0px 0px -10% 0px". */
  rootMargin?: string;
  /** Keep observing after first entry (default false → fire once, then disconnect). */
  repeat?: boolean;
}

const getServerSnapshot = () => false;

/**
 * Returns `[ref, inView]`. Attach `ref` to the element to watch. `inView` flips
 * true when it scrolls into view. Fires once by default (good for reveal/animate-in).
 * If IntersectionObserver is unavailable, reports `true` immediately so content is
 * never gated behind the observer.
 *
 * Built on `useSyncExternalStore` rather than `useEffect` + `useState`: the browser-API
 * check and the IntersectionObserver subscription only ever run post-mount (React calls
 * `subscribe` after commit), and `getServerSnapshot` keeps the SSR/hydration render at a
 * stable `false` — so there's no synchronous setState-in-effect and no hydration mismatch.
 */
export function useInView<T extends Element = HTMLDivElement>(
  options: InViewOptions = {},
): [React.RefObject<T | null>, boolean] {
  const { threshold = 0.3, rootMargin = "0px 0px -10% 0px", repeat = false } = options;
  const ref = useRef<T>(null);
  const stateRef = useRef(false);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const el = ref.current;
      if (!el) return () => {};

      if (typeof IntersectionObserver === "undefined") {
        stateRef.current = true;
        onStoreChange();
        return () => {};
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              stateRef.current = true;
              if (!repeat) io.disconnect();
              onStoreChange();
            } else if (repeat) {
              stateRef.current = false;
              onStoreChange();
            }
          });
        },
        { threshold, rootMargin },
      );
      io.observe(el);
      return () => io.disconnect();
    },
    [threshold, rootMargin, repeat],
  );

  const getSnapshot = useCallback(() => stateRef.current, []);
  const inView = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return [ref, inView];
}
