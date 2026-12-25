import type { DeliveryModel, ServiceSlug } from "@/lib/business";

/**
 * The two questions behind components/StartRepair.tsx and the one answer they
 * produce. Copy rules that apply here: no dollar figures, no promises, TV and
 * audio are never in-home, and we don't decide or sell coverage.
 */

export interface RepairItem {
  slug: string;
  label: string;
  service: ServiceSlug;
}

export const REPAIR_ITEMS: readonly RepairItem[] = [
  { slug: "refrigerator", label: "Refrigerator", service: "appliance" },
  { slug: "washer", label: "Washer", service: "appliance" },
  { slug: "dryer", label: "Dryer", service: "appliance" },
  { slug: "dishwasher", label: "Dishwasher", service: "appliance" },
  { slug: "range", label: "Range or oven", service: "appliance" },
  { slug: "tv", label: "TV", service: "tv" },
  { slug: "audio", label: "Stereo or turntable", service: "audio" },
  { slug: "commercial", label: "Commercial microwave", service: "commercial" },
];

export const PAYERS = [
  { slug: "unsure", label: "Not sure" },
  { slug: "me", label: "Me" },
  { slug: "maker", label: "Manufacturer warranty" },
  { slug: "plan", label: "Plan or home warranty" },
] as const;

export type PayerSlug = (typeof PAYERS)[number]["slug"];

/** Where the repair happens. `delivery` keeps TV and audio in the shop. */
const WHERE: Record<ServiceSlug, { headline: string; delivery: DeliveryModel }> = {
  appliance: { headline: "We come to you.", delivery: "in-home" },
  tv: { headline: "Bring it in. No appointment.", delivery: "drop-off" },
  audio: { headline: "Bring it in. No appointment.", delivery: "drop-off" },
  commercial: { headline: "Bring it in, or ask us to pick it up.", delivery: "drop-off" },
};

/** What it costs to find out, then who says yes. Two lines each, never more. */
const COST: Record<PayerSlug, readonly [string, string]> = {
  unsure: [
    "If you're covered, the diagnostic is typically free, though some plans charge their own service fee. If not, you pay our diagnostic fee, and it counts toward the repair if you go ahead.",
    "No repair starts without your approval.",
  ],
  me: [
    "You pay a diagnostic fee, and it counts toward the repair if you go ahead.",
    "You approve a written estimate first, and the repair carries a 30-day parts-and-labor warranty.",
  ],
  maker: [
    "The diagnostic is typically free when the brand covers the problem. Ask what you'd owe if it doesn't.",
    "Start with the brand, and have your model number and proof of purchase ready.",
  ],
  plan: [
    "Our diagnostic is typically free under your plan. The plan may charge its own service fee or deductible.",
    "Open a claim with your plan first and wait for its approval. Then ask whether you can request us.",
  ],
};

const AUDIO_WAIT = "Audio is in high demand: typical turnaround is 1 to 3 months.";

export interface RepairAnswer {
  headline: string;
  points: string[];
  inHome: boolean;
}

export function answerFor(item: RepairItem, payer: PayerSlug): RepairAnswer {
  const { headline, delivery } = WHERE[item.service];
  return {
    headline,
    points: [...COST[payer], ...(item.service === "audio" ? [AUDIO_WAIT] : [])],
    inHome: delivery === "in-home",
  };
}

/** A ready-to-send email: the answers are filled in, the blanks are the only typing left. */
export function requestEmail(to: string, item: RepairItem, payer: PayerSlug): string {
  const payerLabel = PAYERS.find((p) => p.slug === payer)!.label;
  const body = [
    `Needs fixing: ${item.label}`,
    `Who's paying: ${payerLabel}`,
    "",
    "Brand and model: ",
    "What it's doing: ",
    ...(answerFor(item, payer).inHome ? ["Address and zip: "] : []),
    "Name and phone: ",
    "Best time to reach me: ",
  ].join("\r\n");
  return `mailto:${to}?subject=${encodeURIComponent(`Repair request: ${item.label}`)}&body=${encodeURIComponent(body)}`;
}
