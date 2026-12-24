import type { TriageBrandHint } from "@/lib/brands";
import { brandIn } from "@/lib/brand-hint";
import { prepare, rank, type Candidate } from "@/lib/match";
import type { RepairItem } from "@/lib/start-repair";

/**
 * The repair helper's conversation, as plain data and pure functions.
 * components/helper/HelperPanel.tsx only draws it.
 *
 * Order matters, and it is the point: the problem, what you can safely try,
 * who might already be paying, and only then how to reach us. It never opens
 * itself, never claims to be a person, and is glad when nobody needs to call.
 *
 * Copy rules: no dollar figures, no coverage promises, we don't sell plans.
 */

export interface HelperProblem {
  slug: string;
  /** Slug in REPAIR_ITEMS. Null: any appliance (error codes). */
  item: string | null;
  label: string;
  short: string;
  /** One sentence. The full answer is on the /fix page. */
  answer: string;
  stop: string;
  /** What it usually turns out to be, most common first. */
  causes: string[];
  checks: string[];
  notes: string[];
}

export interface HelperData {
  items: readonly RepairItem[];
  problems: HelperProblem[];
  candidates: Candidate<string>[];
  brandHints: TriageBrandHint[];
}

export type CoverageId = "new" | "plan" | "home" | "card" | "surge" | "rent";

export interface HelperState {
  item: string | null;
  brand: { name: string; href: string } | null;
  /** The visitor's own words. Stays in the browser and the email they send. */
  said: string | null;
  guesses: string[] | null;
  problem: string | null;
  /** Checks answered "still broken". */
  tried: number;
  danger: DangerId | null;
  outcome: "fixed" | "stuck" | null;
  coverage: CoverageId[] | null;
}

export const START: HelperState = {
  item: null, brand: null, said: null, guesses: null, problem: null,
  tried: 0, danger: null, outcome: null, coverage: null,
};

/* ---------- Danger comes before everything ---------- */

export type DangerId = "gas" | "fire" | "shock";

export const DANGER: Record<DangerId, { title: string; body: string }> = {
  gas: {
    title: "Leave the house now.",
    body: "Get everyone out and leave the door open behind you. Don't touch switches, the appliance or the gas valve, and don't use a phone inside. From a safe distance, call 911 or your gas company.",
  },
  fire: {
    title: "Stop using it.",
    body: "If you see flames or smoke, get everyone out and call 911. If it's only a smell, and you can safely reach the plug or the breaker, switch it off and don't run it again.",
  },
  shock: {
    title: "Don't touch it.",
    body: "If someone is hurt, call 911. If you can safely reach the breaker, switch it off there, not at the machine. Don't run it again until a technician has seen it.",
  },
};

const DANGER_WORDS: readonly (readonly [DangerId, RegExp])[] = [
  ["gas", /\bgas\b.*\b(smell\w*|leak\w*|odou?r)\b|\b(smell\w*|leak\w*|odou?r)\b.*\bgas\b|\brotten eggs?\b|\bcarbon monoxide\b/i],
  ["shock", /\bshock(s|ed|ing)?\b|\belectrocut\w*|\bzap(s|ped)\b/i],
  ["fire", /\b(on|caught|catching) fire\b|\bflames?\b|\bsmok(e|es|ing|y)\b|\bburn(ing|t)\b.*\b(smell\w*|odou?r|plastic|rubber)\b|\bsmell\w*\b.*\bburn(ing|t|s)?\b|\bmelt(ed|ing)\b/i],
];

export const dangerIn = (text: string): DangerId | null =>
  DANGER_WORDS.find(([, words]) => words.test(text))?.[0] ?? null;

/* ---------- Where someone starts ---------- */

/** What the page they're on already tells us, so the helper never asks it again. */
export function startFor(path: string, data: HelperData): HelperState {
  const [root, first, second] = path.split("/").filter(Boolean);
  if (root === "fix" && first) {
    const problem = data.problems.find((p) => p.slug === first);
    return problem ? { ...START, item: problem.item, problem: problem.slug } : START;
  }
  if (root === "brands" && first) {
    const hint = data.brandHints.find((h) => h.href === `/brands/${first}`);
    const item = data.items.find((i) => i.slug === second)?.slug ?? null;
    return { ...START, item, brand: hint ? { name: hint.name, href: hint.href } : null };
  }
  if (root === "home-warranty" || root === "bought-at") return { ...START, outcome: "stuck" };
  if (root === "tv" || root === "audio" || root === "commercial") return { ...START, item: root };
  return START;
}

/* ---------- Moves ---------- */

/** lib/match.ts scores 600+ when the query holds a problem's own phrase. */
const CONFIDENT = 600;
/** Two answers this close are a coin toss, so ask instead of guessing. */
const CLEAR_LEAD = 100;
const MAX_GUESSES = 4;

/** Someone typed. Danger first, then a clear match, then a short list, then "not in my notes". */
export function say(state: HelperState, text: string, data: HelperData): HelperState {
  const said = text.trim();
  if (!said) return state;
  const base = { ...state, said, guesses: null };

  const danger = dangerIn(said);
  if (danger) return { ...base, danger };

  const itemOf = (slug: string) => data.problems.find((p) => p.slug === slug)?.item ?? null;
  const all = rank(said, prepare(data.candidates), data.candidates.length);
  const here = state.item ? all.filter((r) => itemOf(r.item) === state.item || itemOf(r.item) === null) : all;
  const [top, second] = here.length ? here : all;

  const hint = brandIn(said, null, data.brandHints);
  const brand = hint ? { name: hint.name, href: hint.href } : state.brand;

  if (!top) return { ...base, brand, outcome: "stuck" };
  const clear = top.score >= CONFIDENT && (!second || top.score - second.score >= CLEAR_LEAD);
  if (clear) return pickProblem({ ...base, brand }, top.item, data);
  return { ...base, brand, guesses: (here.length ? here : all).slice(0, MAX_GUESSES).map((r) => r.item) };
}

export function pickProblem(state: HelperState, slug: string, data: HelperData): HelperState {
  const problem = data.problems.find((p) => p.slug === slug);
  return { ...state, problem: slug, item: problem?.item ?? state.item, tried: 0 };
}

/** "Still broken": the next check, or on to who pays when there are none left. */
export function stillBroken(state: HelperState, checks: number): HelperState {
  const tried = state.tried + 1;
  return { ...state, tried, outcome: tried >= checks ? "stuck" : null };
}

export type Step = "item" | "problem" | "guess" | "danger" | "check" | "coverage" | "result" | "fixed";

export function stepOf(s: HelperState): Step {
  if (s.outcome === "fixed") return "fixed";
  if (s.outcome === "stuck") return s.coverage ? "result" : "coverage";
  if (s.danger) return "danger";
  if (s.problem) return "check";
  if (s.guesses) return "guess";
  return s.item ? "problem" : "item";
}

/* ---------- Who might already be paying ---------- */

export interface CoverageOption {
  id: CoverageId;
  /** What the visitor recognizes about their own machine. */
  label: string;
  title: string;
  body: string;
  link?: { label: string; href: string };
  /** False for a commercial kitchen: these are household coverages. */
  business: boolean;
}

export const COVERAGE_OPTIONS: readonly CoverageOption[] = [
  {
    id: "new", business: true,
    label: "It's about a year old or less",
    title: "The manufacturer",
    body: "Most brands cover the first year, and some parts longer. Have the model number and your receipt ready.",
    link: { label: "Find your brand", href: "/brands" },
  },
  {
    id: "plan", business: true,
    label: "I bought a protection plan for it",
    title: "The plan company",
    body: "Open a claim with them first. Then ask whether you can request us.",
    link: { label: "Find your store's plan", href: "/bought-at" },
  },
  {
    id: "home", business: false,
    label: "We have a home warranty",
    title: "Your home warranty",
    body: "Open the claim before anyone starts work, so your plan has a say in the repair. The number is on your contract.",
    link: { label: "What to ask them", href: "/home-warranty#first-steps" },
  },
  {
    id: "card", business: false,
    label: "I bought it with a credit card",
    title: "Your card company",
    body: "Some cards add time to the manufacturer's warranty when you paid with the card. Look for \"extended warranty\" in your card's guide to benefits.",
  },
  {
    id: "surge", business: true,
    label: "Lightning or a power surge hit it",
    title: "Your insurance",
    body: "Lightning damage is often covered. An ordinary breakdown usually isn't, unless you carry an equipment-breakdown add-on. Ask about the deductible before you file.",
  },
  {
    id: "rent", business: false,
    label: "It came with a place I rent",
    title: "Your landlord",
    body: "Ask before you pay. If it came with the rental, it may be theirs to fix.",
  },
];

/** Worth a look even when nothing on the list rang a bell. */
const EASY_TO_MISS: readonly CoverageOption[] = [
  COVERAGE_OPTIONS.find((o) => o.id === "card")!,
  {
    id: "surge", business: false, label: "", title: "Your home insurance",
    body: "A standard policy usually won't cover a breakdown, but some people carry an equipment-breakdown add-on that may. One question to your agent settles it.",
  },
];

export const coverageOptionsFor = (item: string | null) =>
  COVERAGE_OPTIONS.filter((o) => item !== "commercial" || o.business);

export function placesToAsk(state: HelperState): { heading: string; places: readonly CoverageOption[] } | null {
  const picked = coverageOptionsFor(state.item).filter((o) => state.coverage?.includes(o.id));
  if (picked.length) return { heading: picked.length > 1 ? "Ask here first, in this order:" : "Ask here first:", places: picked };
  if (state.item === "commercial") return null;
  return { heading: "Two places that are easy to miss:", places: EASY_TO_MISS };
}

export const OUT_OF_POCKET =
  "If nobody else pays, we can still repair it. You approve a written estimate before any work starts, and the diagnostic fee counts toward the repair.";
export const NEXT_TIME =
  "For the next one, it's usually best to have a warranty before something breaks. Most plans won't take on a problem that's already there. We don't sell plans, so compare a few.";

/* ---------- What has been said so far ---------- */

export interface Exchange {
  key: string;
  asked: string;
  you: string;
}

/** Every question already answered, oldest first. Worked out from the state, never stored. */
export function transcript(state: HelperState, data: HelperData): Exchange[] {
  const item = data.items.find((i) => i.slug === state.item);
  const problem = data.problems.find((p) => p.slug === state.problem);
  const step = stepOf(state);
  const opening = state.said ?? item?.label;
  const picked = COVERAGE_OPTIONS.filter((o) => state.coverage?.includes(o.id)).map((o) => o.label);
  return [
    ...(opening ? [{ key: "opening", asked: "What's broken?", you: opening }] : []),
    ...(problem ? [{ key: "problem", asked: "What's it doing?", you: item ? problem.short : problem.label }] : []),
    ...(problem?.checks.slice(0, state.tried).map((check, i) => ({ key: `check-${i}`, asked: check, you: "Still broken" })) ?? []),
    ...(step === "fixed" && problem ? [{ key: "fixed", asked: problem.checks[state.tried] ?? "", you: "That fixed it" }] : []),
    ...(step === "result" ? [{ key: "coverage", asked: "Before you pay, does any of this fit?", you: picked.join(". ") || "None of these" }] : []),
  ];
}

/* ---------- The note they walk away with ---------- */

export const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

/** Plain lines to read out or send: useful to us, the brand or the plan company. */
export function repairNote(state: HelperState, data: HelperData): string[] {
  const item = data.items.find((i) => i.slug === state.item)?.label;
  const problem = data.problems.find((p) => p.slug === state.problem);
  const tried = problem?.checks.slice(0, state.tried) ?? [];
  const asking = coverageOptionsFor(state.item).filter((o) => state.coverage?.includes(o.id));
  return [
    ...(item ? [`Item: ${state.brand ? `${state.brand.name}, ` : ""}${item}`] : state.brand ? [`Brand: ${state.brand.name}`] : []),
    ...(problem ? [`Problem: ${problem.label}`] : []),
    ...(state.said ? [`In my words: ${state.said}`] : []),
    ...tried.map((c) => `Tried: ${firstSentence(c)}`),
    ...(asking.length ? [`Coverage to check: ${asking.map((o) => o.title.toLowerCase()).join(", ")}`] : []),
  ];
}

export function helperEmail(to: string, state: HelperState, data: HelperData, inHome: boolean): string {
  const item = data.items.find((i) => i.slug === state.item)?.label ?? "My repair";
  const body = [
    ...repairNote(state, data),
    "",
    state.brand ? "Model number: " : "Brand and model: ",
    ...(state.problem || state.said ? [] : ["What it's doing: "]),
    ...(inHome ? ["Address and zip: "] : []),
    "Name and phone: ",
    "Best time to reach me: ",
  ].join("\r\n");
  return `mailto:${to}?subject=${encodeURIComponent(`Repair request: ${item}`)}&body=${encodeURIComponent(body)}`;
}
