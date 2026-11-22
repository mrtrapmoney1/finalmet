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
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(input: string): string[] {
  return normalize(input)
    .split(" ")
    .filter((t) => t.length > 1 && !STOP.has(t));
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
  /** Every phrase this item should be findable by: name, synonyms, brands. */
  phrases: string[];
}

export interface Scored<T> {
  item: T;
  score: number;
}

/**
 * A candidate with its phrases normalized and tokenized once, up front. The
 * matcher runs on every keystroke, so redoing that work per query is waste.
 */
export interface PreparedCandidate<T> {
  item: T;
  phrases: readonly string[];
  tokens: ReadonlySet<string>;
}

export function prepare<T>(candidates: readonly Candidate<T>[]): PreparedCandidate<T>[] {
  return candidates.map(({ item, phrases }) => {
    const normalized = phrases.map(normalize).filter(Boolean);
    return { item, phrases: normalized, tokens: new Set(normalized.flatMap(tokenize)) };
  });
}

/**
 * Score one candidate against a query. Tiers, highest first:
 *   1000  the query IS one of the phrases
 *    600  a phrase contains the whole query (or the query contains a phrase)
 *   0-400 per-token overlap, exact tokens worth more than typo-corrected ones
 * Divided by query length so a long rambling query can't out-score a precise one.
 */
export function scoreCandidate<T>(query: string, candidate: Candidate<T>): number {
  const [prepared] = prepare([candidate]);
  return prepared ? scorePrepared(normalize(query), tokenize(query), prepared) : 0;
}

function scorePrepared<T>(
  q: string,
  queryTokens: readonly string[],
  { phrases, tokens: haystack }: PreparedCandidate<T>,
): number {
  if (!q) return 0;
  if (phrases.some((p) => p === q)) return 1000;

  let score = 0;
  if (phrases.some((p) => p.includes(q) || q.includes(p))) score += 600;

  if (!queryTokens.length) return score;

  let matched = 0;
  for (const qt of queryTokens) {
    if (haystack.has(qt)) {
      matched += 1;
      score += 120;
      continue;
    }
    const budget = typoBudget(qt);
    if (budget === 0) continue;
    for (const ht of haystack) {
      if (editDistance(qt, ht, budget) <= budget) {
        matched += 1;
        score += 70;
        break;
      }
    }
  }

  // Reward proportion matched, so "lg washer" beating on 2/2 tokens ranks above
  // a long query that happened to clip one token of a different symptom.
  score += Math.round((matched / queryTokens.length) * 200);
  return score;
}

/** Below this, a hit is a stray shared token rather than a real match. */
const MIN_SCORE = 190;

/** Rank prepared candidates, dropping anything that didn't clear a real match. */
export function rank<T>(
  query: string,
  candidates: readonly PreparedCandidate<T>[],
  limit = 6,
): Scored<T>[] {
  const q = normalize(query);
  if (!q) return [];
  const queryTokens = tokenize(query);
  return candidates
    .map((c) => ({ item: c.item, score: scorePrepared(q, queryTokens, c) }))
    .filter((r) => r.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
