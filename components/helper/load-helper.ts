import type { HelperData } from "@/lib/helper-flow";

const DATA_URL = "/helper-data";

let pending: Promise<HelperData> | null = null;

/** The repair notes, fetched once and kept while the visitor moves between pages. */
export function loadHelperData(): Promise<HelperData> {
  pending ??= fetch(DATA_URL)
    .then((r) => (r.ok ? (r.json() as Promise<HelperData>) : Promise.reject(new Error(`helper data: ${r.status}`))))
    .catch((error: unknown) => {
      pending = null; // so opening it again tries again
      throw error;
    });
  return pending;
}

export const loadHelperPanel = () => import("./HelperPanel");

/**
 * Starts both downloads together, as the finger lands, instead of one after the
 * other. Failures are left to the panel, which shows the visitor another way in.
 */
export function warmHelper() {
  void Promise.allSettled([loadHelperPanel(), loadHelperData()]);
}
