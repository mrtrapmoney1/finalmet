// Fuzzy text matching for the "what broke?" front door.
//
// Hand-written on purpose: this project ships zero runtime dependencies beyond
// next/react, so there is no fuse.js to reach for. The job is narrow enough
// that a scoring function beats a library anyway — we are matching a short
// panicked phrase ("lg washer not spinning", "sound but no picture") against a
// closed set of a few dozen symptoms, not indexing a corpus.
//
// Everything here is a pure function so the matcher can be exercised directly
// in a console without mounting React.

/** Words that carry no signal in a symptom phrase. "not" and "no" are kept on
 *  purpose — "not spinning" and "spinning" are different complaints. */
const STOP = new Set([
  "a", "an", "and", "are", "as", "at", "be", "but", "for", "from", "has",
  "have", "i", "in", "is", "it", "its", "me", "my", "of", "on", "or", "our",
  "that", "the", "their", "them", "there", "this", "to", "was", "we", "with",
  "you", "your",
]);

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\bice makers?\b/g, "icemaker")
    .replace(/\s+/g, " ")
    .trim();
}

/** "won't", "isn't", "no" and "not" are one signal. normalize() has already
 *  dropped the apostrophe, which plenty of people leave out anyway. */
const NEGATION = new Set([
  "not", "no", "wont", "isnt", "doesnt", "dont", "didnt", "wasnt", "arent", "hasnt", "wouldnt", "cant", "cannot",
  "never", "aint",
]);

/** Words that say something is wrong without saying what. */
const VAGUE = new Set([
  "work", "broken", "broke", "break", "problem", "issue", "trouble", "repair", "fix", "need", "help", "bad", "act",
  "weird", "funny", "stuff", "thing", "wrong", "please", "old", "new",
]);

/** Light stemming, so "heating", "heats" and "heat" are the same word. */
function stem(word: string): string {
  if (NEGATION.has(word)) return "not";
  const base = word.length > 5 && word.endsWith("ing") ? word.slice(0, -3)
    : word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1)
    : word;
  // "spinning" -> "spinn" -> "spin"
  return base !== word && /([bdgmnprt])\1$/.test(base) ? base.slice(0, -1) : base;
}

export function tokenize(input: string): string[] {
  return normalize(input)
    .split(" ")
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map(stem);
}

/** Words a phrase can lose without changing what it says. "on" and "off" stay. */
const FILLER = new Set(["a", "an", "the", "my", "our", "is", "are", "it", "its", "was", "will", "has", "have", "and", "just", "keeps"]);
const SAME_NAME: Readonly<Record<string, string>> = {
  refrigerator: "fridge", television: "tv", drier: "dryer", kept: "keep",
};

/** One spelling per phrase, so "fridge won't cool" and "refrigerator isn't cooling" are the same words. */
export function canon(input: string): string {
  return normalize(input)
    .replace(/\bwashing machine\b/g, "washer")
    .split(" ")
    .filter((w) => w && !FILLER.has(w))
    .map((w) => stem(SAME_NAME[w] ?? w))
    .join(" ");
}

/**
 * The machine a query names. Naming one is the strongest signal there is:
 * "dryer not heating" must never answer with a microwave, however many other
 * words the two share. Values match the first part of a symptom's slug.
 */
const MACHINE_WORDS: Readonly<Record<string, readonly string[]>> = {
  washer: ["washer", "washing", "laundry"],
  dryer: ["dryer", "drier"],
  fridge: ["fridge", "refrigerator", "freezer", "icebox"],
  ice: ["icemaker"],
  dishwasher: ["dishwasher"],
  range: ["range", "oven", "stove", "cooktop", "burner"],
  tv: ["tv", "television", "telly"],
  microwave: ["microwave"],
  receiver: ["receiver", "amp", "amplifier", "stereo", "speaker", "soundbar"],
  amp: ["receiver", "amp", "amplifier", "stereo", "speaker"],
  turntable: ["turntable", "phono"],
  phono: ["turntable", "phono", "receiver", "stereo"],
  // Used by the repair helper's situations (lib/situations.ts).
  audio: [
    "receiver", "amp", "amplifier", "stereo", "turntable", "phono", "speaker", "soundbar", "subwoofer",
    "cassette", "tuner", "radio", "cd", "vcr", "dvd", "boombox",
  ],
  icewater: ["icemaker", "fridge", "refrigerator", "freezer"],
};

const ALL_MACHINE_WORDS: readonly string[] = [...new Set(Object.values(MACHINE_WORDS).flat())];

/** Which known machine words the query contains, allowing for a typo in long ones. */
function machinesNamed(q: string): ReadonlySet<string> {
  const words = q.split(" ");
  const named = words.flatMap((word) => {
    if (ALL_MACHINE_WORDS.includes(word)) return [word];
    const singular = word.replace(/s$/, "");
    if (ALL_MACHINE_WORDS.includes(singular)) return [singular];
    if (word.length < 6) return [];
    return ALL_MACHINE_WORDS.filter((m) => m.length >= 6 && editDistance(word, m, 2) <= 2).slice(0, 1);
  });
  // Names that are two words, or that people split in two.
  const split = SPLIT_NAMES.filter(([pattern]) => pattern.test(q)).map(([, word]) => word);
  return new Set([...named, ...split]);
}

const SPLIT_NAMES: readonly (readonly [RegExp, string])[] = [
  [/\brecord ?player/, "turntable"],
  [/\bsound ?bar/, "soundbar"],
  [/\btape ?(deck|player)/, "cassette"],
  [/\breel (to )?reel/, "cassette"],
  [/\b(hi ?fi|home theat(er|re)|surround sound)\b/, "receiver"],
];

/** The first machine a query names, as a key of MACHINE_WORDS, or null. */
export function machineIn(query: string): string | null {
  const named = machinesNamed(normalize(query));
  return Object.keys(MACHINE_WORDS).find((key) => MACHINE_WORDS[key]!.some((w) => named.has(w))) ?? null;
}

/**
 * Levenshtein distance, abandoned early once it exceeds `max`. Bailing out
 * keeps this cheap enough to run against every candidate token on every
 * keystroke without debouncing.
 */
export function editDistance(a: string, b: string, max = 2): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;

  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    let rowBest = i;
    for (let j = 1; j <= b.length; j++) {
      // Indices are always in range: curr has entries 0..j-1 already pushed,
      // prev has length b.length + 1, so curr[j-1]/prev[j]/prev[j-1] all exist.
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const next = Math.min(curr[j - 1]! + 1, prev[j]! + 1, prev[j - 1]! + cost);
      curr[j] = next;
      if (next < rowBest) rowBest = next;
    }
    if (rowBest > max) return max + 1;
    prev = curr;
  }
  return prev[b.length]!;
}

/** Typo tolerance scales with word length: short words must be exact. */
function typoBudget(word: string): number {
  if (word.length <= 3) return 0;
  if (word.length <= 6) return 1;
  return 2;
}

export interface Candidate<T> {
  item: T;
  /** This item's own wording: its label and synonyms. */
  phrases: string[];
  /** Wording it shares with other items (glossary terms, service, brands).
   *  Adds word matches, but can never make an item a confident answer. */
  shared?: string[];
  /** Key into MACHINE_WORDS; absent when the item fits any machine. */
  machine?: string;
}

export interface Scored<T> {
  item: T;
  score: number;
  /** The query holds one of the item's phrases, or the other way round. */
  phrase: boolean;
  /** Words matched that say what is wrong, beyond the machine's name and "not working". */
  hits: number;
}

/**
 * A candidate with its phrases normalized and tokenized once, up front. The
 * matcher runs on every keystroke, so redoing that work per query is waste.
 */
export interface PreparedCandidate<T> {
  item: T;
  phrases: readonly string[];
  tokens: ReadonlySet<string>;
  sharedTokens: ReadonlySet<string>;
  machineWords: readonly string[];
}

export function prepare<T>(candidates: readonly Candidate<T>[]): PreparedCandidate<T>[] {
  return candidates.map(({ item, phrases, shared = [], machine }) => ({
    item,
    phrases: phrases.map(canon).filter(Boolean),
    tokens: new Set(phrases.flatMap(tokenize)),
    sharedTokens: new Set(shared.flatMap(tokenize)),
    machineWords: (machine && MACHINE_WORDS[machine]) || [],
  }));
}

const SCORE = { exact: 1000, contains: 600, token: 120, typo: 70, shared: 40, coverage: 200, machine: 150 } as const;

/** Whole words only: "tv" is not inside "tvs", and "e" is not inside "washer". */
const containsPhrase = (outer: string, inner: string) => ` ${outer} `.includes(` ${inner} `);

const near = (word: string, words: ReadonlySet<string>) => {
  const budget = typoBudget(word);
  return budget > 0 && [...words].some((w) => editDistance(word, w, budget) <= budget);
};

const NO_MATCH = { score: 0, phrase: false, hits: 0 } as const;
const MACHINE_STEMS: ReadonlySet<string> = new Set(ALL_MACHINE_WORDS.map(stem));

/**
 * Score one candidate against a query. Tiers, highest first:
 *   1000  the query IS one of the item's own phrases
 *    600  a phrase holds the whole query, or the query holds a phrase of 2+
 *         words, or every word of the query is in the item's own wording
 *   0-400 per-word overlap: own words, then typo-corrected, then shared words
 * An item about a different machine than the one named is not an answer.
 */
function scorePrepared<T>(
  q: string,
  queryTokens: readonly string[],
  named: ReadonlySet<string>,
  c: PreparedCandidate<T>,
): Omit<Scored<T>, "item"> {
  if (!queryTokens.some((t) => t !== "not")) return NO_MATCH;
  const aboutNamed = c.machineWords.some((m) => named.has(m));
  if (named.size > 0 && c.machineWords.length > 0 && !aboutNamed) return NO_MATCH;

  const isMachine = (t: string) => aboutNamed && c.machineWords.some((m) => stem(m) === t);
  const own = queryTokens.filter((t) => c.tokens.has(t) || isMachine(t));
  const typos = queryTokens.filter((t) => !own.includes(t) && near(t, c.tokens));
  const sharedHits = queryTokens.filter((t) => !own.includes(t) && !typos.includes(t) && c.sharedTokens.has(t));

  const contains =
    own.length === queryTokens.length ||
    c.phrases.some((p) => containsPhrase(p, q) || (p.includes(" ") && containsPhrase(q, p)));
  const tier = c.phrases.includes(q) ? SCORE.exact : contains ? SCORE.contains : 0;

  const score =
    tier +
    own.length * SCORE.token +
    typos.length * SCORE.typo +
    sharedHits.length * SCORE.shared +
    (aboutNamed ? SCORE.machine : 0) +
    Math.round(((own.length + typos.length) / queryTokens.length) * SCORE.coverage);
  const hits = [...own, ...typos].filter((t) => t !== "not" && !VAGUE.has(t) && !MACHINE_STEMS.has(t)).length;
  return { score, phrase: tier > 0, hits };
}

/** Below this, a hit is a stray shared token rather than a real match. */
const MIN_SCORE = 190;

/** Rank prepared candidates, dropping anything that didn't clear a real match. */
export function rank<T>(
  query: string,
  candidates: readonly PreparedCandidate<T>[],
  limit = 6,
): Scored<T>[] {
  const q = canon(query);
  if (!q) return [];
  const queryTokens = tokenize(query);
  const named = machinesNamed(normalize(query));
  return candidates
    .map((c) => ({ item: c.item, ...scorePrepared(q, queryTokens, named, c) }))
    .filter((r) => r.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
