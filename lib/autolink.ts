// Links the first mention of a term inside a guide's paragraphs, the way a
// newspaper links a word in a sentence. Output is the "[words](/page)" form
// that components/content/LinkedText.tsx renders.
//
// Terms are listed per service because the same words mean different boards:
// "main board" is a TV term here, "high-voltage" a microwave one.

import type { ServiceSlug } from "@/lib/business";

type TermLink = readonly [RegExp, string];

const TERMS: Record<ServiceSlug, readonly TermLink[]> = {
  appliance: [
    [/\bsealed[- ]system\b/i, "/glossary#sealed-system"],
    [/\bcontrol board\b/i, "/glossary#control-board"],
    [/\b(?:error|fault) codes?\b/i, "/glossary#fault-code"],
    [/\bshipping bolts\b/i, "/blog/washer-checks-before-you-book"],
    [/\b(?:clogged|restricted|blocked) vent\b/i, "/blog/dryer-takes-two-cycles"],
  ],
  tv: [
    [/\bpower supply(?: board)?\b/i, "/glossary#psu"],
    [/\bmain board\b/i, "/glossary#a-board"],
    [/\bT-Con\b/, "/glossary#t-con"],
    [/\bbacklight\b/i, "/glossary#led-driver"],
  ],
  commercial: [
    [/\bhigh-voltage\b/i, "/glossary#hv-circuit"],
    [/\binterlocks?\b/i, "/blog/commercial-microwave-door-damage"],
    [/\b(?:keypad|membrane)\b/i, "/glossary#membrane-switch"],
    [/\bstirrer\b/i, "/glossary#mode-stirrer"],
  ],
  audio: [
    [/\bazimuth\b/i, "/glossary#azimuth"],
    [/\btransistors?\b/i, "/glossary#bjt"],
    [/\bphono preamp\b/i, "/glossary#riaa"],
  ],
};

/**
 * One linker per page: each page is linked at most once, and each paragraph
 * gets at most one link, so the text stays easy to read.
 */
export function termLinker(service: ServiceSlug): (text: string) => string {
  const used = new Set<string>();
  return (text) => {
    for (const [pattern, href] of TERMS[service]) {
      if (used.has(href)) continue;
      const hit = pattern.exec(text);
      if (!hit) continue;
      used.add(href);
      return `${text.slice(0, hit.index)}[${hit[0]}](${href})${text.slice(hit.index + hit[0].length)}`;
    }
    return text;
  };
}
