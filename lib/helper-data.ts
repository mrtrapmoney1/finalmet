import { SERVICES } from "@/lib/business";
import { triageBrandHints } from "@/lib/brands";
import { fieldNoteFor } from "@/lib/field-notes";
import { MACHINE_OF, SITUATIONS } from "@/lib/situations";
import { REPAIR_ITEMS } from "@/lib/start-repair";
import { SYMPTOMS, symptomCandidates } from "@/lib/symptoms";
import { firstSentence, type HelperData, type HelperProblem } from "@/lib/helper-flow";

/**
 * What the repair helper knows: the published repair notes behind the /fix
 * pages, plus the wider list in lib/situations.ts. Server-only: app/helper-data/route.ts serves it once, at
 * build time, and the browser fetches it when someone opens the helper.
 *
 * Only copy goes out. Sample sizes, paces and shares (`n`, `repaired`, `pace`,
 * `share`) are internal and never leave lib/field-notes.ts.
 */

/** First part of a symptom's slug to the item it belongs to in REPAIR_ITEMS. */
const ITEM_OF: Readonly<Record<string, string>> = {
  washer: "washer", dryer: "dryer", fridge: "refrigerator", ice: "refrigerator",
  dishwasher: "dishwasher", range: "range", tv: "tv", microwave: "commercial",
  receiver: "audio", phono: "audio", amp: "audio", turntable: "audio",
};

/** Problems nobody should test at home: no checks, straight to a technician. */
const NEVER_TEST = new Set(["microwave-sparking"]);

/** Causes are ranked in lib/field-notes.ts; three is what someone can hold in mind. */
const TOP_CAUSES = 3;

/** "Write down the code" is something to have ready, not something to try. */
const IS_NOTE = /^(Write down|Note (when|how|whether|the))\b/;

/** The item is already on screen, so "Washer won't spin" reads "Won't spin". */
const ITEM_PREFIX = /^(Washer|Dryer|Refrigerator|Dishwasher|Range or oven|Range|TV|Commercial microwave|Microwave|Appliance)( is)? /;
const shortLabel = (label: string) => {
  const rest = label.replace(ITEM_PREFIX, "");
  return rest.charAt(0).toUpperCase() + rest.slice(1);
};

/** Problems with a written guide behind them, in the site's own order. */
function guideProblems(): HelperProblem[] {
  return SYMPTOMS.map((s) => {
    const note = fieldNoteFor(s.slug)!;
    const testable = !NEVER_TEST.has(s.slug);
    return {
      slug: s.slug,
      item: ITEM_OF[s.slug.split("-")[0]!] ?? null,
      label: s.label,
      short: shortLabel(s.label),
      guide: true,
      off: !testable,
      answer: testable ? firstSentence(note.tldr) : note.tldr,
      stop: note.stop,
      causes: note.causes.slice(0, TOP_CAUSES).map((c) => c.name),
      checks: testable ? note.checks.filter((c) => !IS_NOTE.test(c)) : [],
      notes: note.checks.filter((c) => IS_NOTE.test(c)),
    };
  });
}

/** Everything else people bring in. No guide page, so no link and no ranking. */
function situationProblems(): HelperProblem[] {
  return SITUATIONS.map((s) => ({
    slug: s.slug,
    item: s.item,
    label: s.label,
    short: shortLabel(s.label),
    guide: false,
    off: s.off ?? false,
    answer: s.answer,
    stop: s.stop,
    causes: s.look,
    checks: (s.checks ?? []).filter((c) => !IS_NOTE.test(c)),
    notes: (s.checks ?? []).filter((c) => IS_NOTE.test(c)),
    ...(s.link ? { link: s.link } : {}),
  }));
}

export function helperData(): HelperData {
  const tvBrands = SERVICES.find((s) => s.slug === "tv")!.brands;
  return {
    items: REPAIR_ITEMS,
    problems: [...guideProblems(), ...situationProblems()],
    candidates: [
      ...symptomCandidates().map(({ item, ...rest }) => ({ ...rest, item: item.slug })),
      ...SITUATIONS.map((s) => ({
        item: s.slug,
        phrases: [s.label, ...s.aka],
        machine: s.machine ?? MACHINE_OF[s.item ?? ""],
      })),
    ],
    itemOfMachine: { ...ITEM_OF, icewater: "refrigerator" },
    brandHints: triageBrandHints(tvBrands).hints,
  };
}
