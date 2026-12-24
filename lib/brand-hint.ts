import type { TriageBrandHint } from "@/lib/brands";

/** The authorized brand a query names for a service (null: any service), if any. */
export function brandIn(query: string, service: string | null, hints: readonly TriageBrandHint[]) {
  const q = ` ${query.toLowerCase().replace(/[^a-z0-9&é]+/g, " ")} `;
  return hints.find(
    (h) => (service === null || h.service === service) && h.aliases.some((a) => q.includes(` ${a} `)),
  );
}
