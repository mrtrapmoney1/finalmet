import type { TriageBrandHint } from "@/lib/brands";
import { brandIn } from "@/lib/brand-hint";
import { machineIn, prepare, rank, type Candidate } from "@/lib/match";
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
  /** True when /fix/[slug] has the full guide. */
  guide: boolean;
  /** True when the first move is to switch it off. */
  off: boolean;
  answer: string;
  stop: string;
  /** With a guide: what it turned out to be, most common first. Without: what a technician checks. */
  causes: string[];
  checks: string[];
  notes: string[];
  /** An official page worth reading, off this site. */
  link?: { label: string; href: string };
}

export interface HelperData {
  items: readonly RepairItem[];
  problems: HelperProblem[];
  candidates: Candidate<string>[];
  /** Machine named in someone's words (lib/match.ts) to its item. */
  itemOfMachine: Readonly<Record<string, string>>;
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

export type DangerId = "gas" | "co" | "fire" | "shock" | "water";

export const DANGER: Record<DangerId, { title: string; body: string }> = {
  gas: {
    title: "Leave the house now.",
    body: "Get everyone out. Don't touch switches, the appliance or the gas valve, and don't use a phone inside. From outside, call 911 or your gas company. Don't go back in until they say it's safe.",
  },
  co: {
    title: "Get outside now.",
    body: "Get everyone, pets too, into fresh air and call 911 from there. Carbon monoxide has no smell. A headache, dizziness or feeling sick are signs of it. Don't go back in until they say it's safe.",
  },
  fire: {
    title: "If you see flames or smoke, get out.",
    body: "Get everyone out and call 911 from outside. If it's only a smell, stop using it. Unplug it if you can safely reach the plug, or switch it off at the breaker. Don't run it again.",
  },
  shock: {
    title: "Don't touch it.",
    body: "If someone is hurt, call 911. If they're still touching it, don't touch them until the power is off. If you see smoke or flames, get everyone out and call 911 from outside. Otherwise, if you can safely reach the breaker, switch it off there, not at the machine. Don't run it again until a technician has seen it. If it's the outlet or the wiring, that's a job for an electrician.",
  },
  water: {
    title: "Stay out of the water.",
    body: "Switch the power off at the breaker before you touch anything. If you'd have to stand in water to reach the breaker, call your electric company instead. Once the power is off, close the water valve.",
  },
};

/** First match wins, so the ones that mean "get out" come first. */
const DANGER_WORDS: readonly (readonly [DangerId, RegExp])[] = [
  ["co", /\bcarbon monoxide\b|\bco2? ?(alarm|detector|monitor)\b/i],
  ["gas", /\b(gas|propane)\b.*\b(smell\w*|leak\w*|odou?r)\b|\b(smell\w*|leak\w*|odou?r)\b.*\b(gas|propane)\b|\brotten eggs?\b|\bsul(f|ph)ur\b|\bhissing gas\b|\bgas (line|pipe|hose|valve)\b.*\bhiss\w*/i],
  ["water", /\bwater\b.*\b(near|on|in|by|around|into|reach\w*|touching|got)\b.*\b(outlet|socket|plug|cords?|wires?|wiring|breaker box)\b/i],
  ["shock", /\bshocks (me|you|us|my|when|people|anyone|if)\b|\bshock(ed|ing)?\b(?! absorber)|\belectrocut\w*|\bzap(s|ped|ping)?\b|\btingl\w*|\b(outlet|socket|plug|cord)\b.*\b(spark\w*|melt\w*|burn(t|ed|ing)?|hot|smok\w*)\b|\b(spark\w*|melted|burnt)\b.*\b(outlet|socket|plug|cord)\b/i],
  ["fire", /\b(on|caught|catching) fire\b|\b(a|small) fire\b(?! ?(tv|stick))|\bfire (in|inside) (my|the)\b|\b(dryer|dishwasher|microwave|oven|range|stove|washer|fridge|refrigerator|tv|grease|kitchen|lint|electrical) fire\b(?! ?(tv|stick))|\b(in|saw|see|seeing) flames\b|\bflames (coming|shooting|inside)\b|\bsmok(e|es|ing|y)\b|\bburn(ing|t)\b.*\b(smell\w*|odou?r|plastic|rubber)\b|\bsmell\w*\b.*\b(burn(ing|t|s)?|electrical|hot)\b|\belectrical smell\b|\bmelt(ed|ing)\b.*\b(plastic|cord|wires?|wiring|knob|panel|handle|control)\b|\b(plastic|cord|wires?|wiring|knob|panel|handle|control)\b.*\bmelt(ed|ing)\b/i],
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

/** Things in a house that this helper has no notes on. Saying so beats a wrong guess. */
const ELSEWHERE =
  /\b(water heater|water softener|furnace|air condition\w*|hvac|disposal|thermostat|sump pump|garage door|hot tub|toilet|faucet)\b/i;
/** "It's broken", with no machine named: ask which one before giving up. */
const VAGUE_ONLY = /^(it|its|it's|my|the|is|not|isn't|isnt|won't|wont|doesn't|doesnt|working|work|broken|broke|stopped|quit|help|repair|fix|need|a|i|appliance|machine|thing|\s|[.!?,'’])+$/i;
/** Two answers this close are a coin toss, so ask instead of guessing. */
const CLEAR_LEAD = 100;
const MAX_GUESSES = 4;

/** Someone typed. Danger first, then a clear match, then a short list, then that machine's list, then a person. */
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

  const machine = machineIn(said);
  const clear = top?.phrase && (!second || top.score - second.score >= CLEAR_LEAD);
  if (top && clear && (top.hits > 0 || machine || state.item)) return pickProblem({ ...base, brand }, top.item, data);

  if (!top?.hits || (!machine && ELSEWHERE.test(said))) {
    // The machine is clear even if the problem isn't: show what we know about it, once.
    const item = data.itemOfMachine[machine ?? ""] ?? state.item;
    const firstTry = state.said === null;
    if (item && (firstTry || item !== state.item)) return { ...base, brand, item };
    return firstTry && VAGUE_ONLY.test(said) ? { ...base, brand } : { ...base, brand, outcome: "stuck" };
  }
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
    id: "rent", business: false,
    label: "It came with a place I rent",
    title: "Your landlord",
    body: "Ask before you book or pay for anything. If it came with the rental, it may be theirs to fix.",
  },
  {
    id: "new", business: true,
    label: "It's about two years old or less",
    title: "The manufacturer",
    body: "Most brands cover the first year. Some cover two, and some parts longer, such as a fridge's sealed system. Costco adds a second year on major appliances. Have the model number and your receipt ready.",
    link: { label: "Find your brand", href: "/brands" },
  },
  {
    id: "plan", business: true,
    label: "I bought a protection plan for it",
    title: "The plan company",
    body: "Open a claim with them, and wait for a yes before any work starts. Then ask whether you can request us.",
    link: { label: "Find your store's plan", href: "/bought-at" },
  },
  {
    id: "home", business: false,
    label: "We have a home warranty",
    title: "Your home warranty",
    body: "Open the claim and wait for their approval before any work starts, or they may not pay. Most charge a service fee for the visit. The number is on your contract.",
    link: { label: "What to ask them", href: "/home-warranty#first-steps" },
  },
  {
    id: "card", business: false,
    label: "I bought it with a credit card",
    title: "Your card company",
    body: "Some cards add time to the manufacturer's warranty when you paid with the card. Look for \"extended warranty\" in your card's guide to benefits, and call them before the repair: there's a deadline, and they may choose who does it.",
  },
  {
    id: "surge", business: true,
    label: "Lightning or a power surge hit it",
    title: "Your insurance",
    body: "Lightning damage is often covered. A surge from the power company or your own wiring may not be, and an ordinary breakdown usually isn't, unless you carry an equipment-breakdown add-on. Ask about the deductible first. If the repair costs about the same, a claim may not be worth it, and small claims can cost more in the long run.",
  },
];

/** Worth a look even when nothing on the list rang a bell. */
const EASY_TO_MISS: readonly CoverageOption[] = [
  COVERAGE_OPTIONS.find((o) => o.id === "card")!,
  {
    id: "surge", business: false, label: "", title: "Your home insurance",
    body: "A standard policy usually won't cover a breakdown, but some people carry an equipment-breakdown add-on that may. Ask your agent, and ask about the deductible.",
  },
];

export const coverageOptionsFor = (item: string | null) =>
  COVERAGE_OPTIONS.filter((o) => item !== "commercial" || o.business);

export interface PlacesToAsk {
  heading: string;
  /** True when the order matters, so the list is numbered. */
  inOrder: boolean;
  places: readonly CoverageOption[];
}

export function placesToAsk(state: HelperState): PlacesToAsk | null {
  const picked = coverageOptionsFor(state.item).filter((o) => state.coverage?.includes(o.id));
  const inOrder = picked.length > 1;
  if (picked.length) return { heading: inOrder ? "Ask here first, in this order" : "Ask here first", inOrder, places: picked };
  if (state.item === "commercial") return null;
  return { heading: "Two places that are easy to miss", inOrder: false, places: EASY_TO_MISS };
}

export const OUT_OF_POCKET =
  "If nobody else pays, call us and we'll tell you whether it's a repair we do. There's a diagnostic fee, and it counts toward the repair if you go ahead. You approve a written estimate before any repair starts.";
export const NEXT_TIME =
  "For the next one, it's usually best to have a warranty before something breaks. Home warranties often have a waiting period, and plans generally won't take on a problem that's already there. It isn't right for everyone. We don't sell plans, so compare a few, and compare them with setting the money aside yourself, which can work out better.";

/* ---------- Where they are, and what they've told us ---------- */

const STAGES = ["Problem", "Checks", "Who pays", "Next step"] as const;
const STAGE_OF: Partial<Record<Step, number>> = { item: 0, problem: 0, guess: 0, check: 1, coverage: 2, result: 3 };

/** The stages, and which one this is. None in an emergency, or once it's fixed. */
export function progress(state: HelperState): { stages: readonly string[]; at: number } | null {
  const at = STAGE_OF[stepOf(state)];
  if (at === undefined) return null;
  // On the warranty pages it opens at "Who pays", so there was no problem to ask about.
  const skipped = !state.item && !state.problem && !state.said && at >= 2 ? 2 : 0;
  return { stages: STAGES.slice(skipped), at: at - skipped };
}

/** Their answers in a few words each, oldest first. Worked out from the state, never stored. */
export function answersSoFar(state: HelperState, data: HelperData): string[] {
  const item = data.items.find((i) => i.slug === state.item);
  const problem = data.problems.find((p) => p.slug === state.problem);
  const opening = state.said ?? item?.label;
  return [
    ...(opening ? [opening] : []),
    ...(problem ? [item ? problem.short : problem.label] : []),
    ...(state.tried ? [`${state.tried} ${state.tried === 1 ? "check" : "checks"} tried`] : []),
  ];
}

/** One sentence to a line. Nothing is dropped, reordered or stressed: a warning can be in any of them. */
export const sentences = (text: string): string[] => text.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);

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
