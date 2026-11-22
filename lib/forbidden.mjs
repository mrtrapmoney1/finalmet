// Names that must never appear on the site: excluded brand families, excluded
// warranty companies and competitors. Stored only as one-way fingerprints so
// this public repo never spells them out. The plain list lives in the local
// audit notes (audit/HANDOFF-2026-10-10-s4.md §5; CLAUDE.local.md).
//
// Shared by lib/content-rules.ts (the lib/ data, at build) and
// tools/check-output.mjs (every built page, after the build).
//
// To add a name, run  node tools/forbidden-hash.mjs "the name"  and paste
// the printed fingerprint into HASHES.
import { createHash } from "node:crypto";

const HASHES = new Set([
  "1622d7c0d9702b8586bff1d3",
  "796fcd23f54a1a100ec148a7",
  "7f9bac6ca5ade85362eea877",
  "b3b21acfc0403dbe3b7187ae",
  "3c548ef6e2dc9cc2659745d6",
  "36c2420370a44c3e64e62139",
  "0846de93d533ec6a94e4b048",
  "730fd7344b6842d3534d6ac3",
  "015aa91f63c282052efaa52f",
  "66ae89d6085b683fd31e346d",
  "e2c6c1170892f33d87e795ba",
  "51f963bccd484ef69cda4634",
  "16bb762f9af4dc57f9b6ea51",
  "3a908bc8804b9978560c1b12",
  "026f3d844be2b83360d2973f",
  "d113478ce33b3a123306d5a8",
  "39fc1318e0c2fb903fd45f87",
  "1d6d29f8195f4360bc0a17cb",
  "b67ad7db8056aadc23c6adcf",
  "6c5ec70ff9ad4f8d505a7979",
]);

const stem = (w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w);

/** Lowercase words, apostrophes and punctuation dropped, plural "s" trimmed.
 *  "Amana Commercial" (ACP, allowed) is folded away before matching. */
export function normalize(text) {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/amana\s+commercial/g, "acp")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(stem);
}

export function fingerprint(phrase) {
  return createHash("sha256").update("metro-forbidden:" + normalize(phrase).join(" ")).digest("hex").slice(0, 24);
}

/** Every forbidden phrase (1-3 words) found in the text, as it appears there. */
export function findForbidden(text) {
  const words = normalize(text);
  const hits = new Set();
  for (let i = 0; i < words.length; i++) {
    for (let len = 1; len <= 3 && i + len <= words.length; len++) {
      const phrase = words.slice(i, i + len).join(" ");
      const h = createHash("sha256").update("metro-forbidden:" + phrase).digest("hex").slice(0, 24);
      if (HASHES.has(h)) hits.add(phrase);
    }
  }
  return [...hits];
}
