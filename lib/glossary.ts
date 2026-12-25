// Glossary — the plain-English meaning of every term this site uses on the customer's
// behalf, plus the words customers actually search with (`aka`).
//
// Why this exists: the SERVICES `capabilities` arrays in business.ts are deliberately
// technical ("T-Con board repair", "ESR capacitor testing", "Mica waveguide cover").
// That vernacular is a trust signal for someone comparing shops, and noise for someone
// whose dryer just died. This file is where the second reader gets an answer.
//
// Rules carried from standards/voice-tone-standard.md:
//  - No definitive coverage or liability claims. Coverage and approvals belong to the
//    provider, so every coverage term is written with a softener.
//  - Facts trace to standards/company-facts.md and lib/business.ts. Nothing invented.

export type GlossaryCategory =
  | "process"
  | "parts"
  | "coverage"
  | "pricing"
  | "tv"
  | "appliance"
  | "commercial"
  | "audio";

export interface GlossaryTerm {
  slug: string;
  /** Canonical term — the spelling the rest of the site should use. */
  term: string;
  /** Thesaurus: synonyms, abbreviations, and how customers phrase it themselves. */
  aka?: string[];
  /** One line. Must stand alone in a definition list. */
  short: string;
  /** Optional second layer, for terms that genuinely need one. */
  body?: string;
  /** Optional site link rendered after the body (e.g. the one exact-pricing FAQ answer). */
  link?: { href: string; label: string };
  category: GlossaryCategory;
  /** Other glossary slugs worth reading next. */
  seeAlso?: string[];
  /** SERVICES slugs where this term appears in the shipped copy. */
  services?: string[];
}

export const GLOSSARY_CATEGORIES: {
  id: GlossaryCategory;
  label: string;
  blurb: string;
}[] = [
  {
    id: "process",
    label: "How a repair runs",
    blurb: "The steps between calling us and getting your equipment back.",
  },
  {
    id: "pricing",
    label: "What things cost",
    blurb: "The figures quoted on this site, and what each one covers.",
  },
  {
    id: "coverage",
    label: "Warranties & coverage",
    blurb: "Who pays, and who decides. Terms are always set by your provider.",
  },
  {
    id: "parts",
    label: "Parts & repair depth",
    blurb: "What we replace, and how far into the equipment we go.",
  },
  {
    id: "tv",
    label: "TV terms",
    blurb: "The boards named in a TV estimate.",
  },
  {
    id: "appliance",
    label: "Appliance terms",
    blurb: "What a technician reads before quoting an appliance.",
  },
  {
    id: "commercial",
    label: "Commercial microwave terms",
    blurb: "The parts that fail in a kitchen that runs all day.",
  },
  {
    id: "audio",
    label: "Audio terms",
    blurb: "Our deepest specialty, and its vocabulary.",
  },
];

export const GLOSSARY: GlossaryTerm[] = [
  // ---- process ----------------------------------------------------------
  {
    slug: "factory-authorized",
    term: "Factory-authorized",
    aka: ["authorized service center", "certified repair", "manufacturer-approved"],
    short: "The manufacturer has approved this shop to service its products.",
    body:
      "Authorization means we can get original manufacturer parts and the service documentation written for your exact model, rather than working from generic guides. We are authorized across 13+ brands.",
    category: "process",
    seeAlso: ["oem-parts", "manufacturer-warranty"],
  },
  {
    slug: "in-home-service",
    term: "In-home service",
    aka: ["house call", "on-site repair", "service call", "they come to you"],
    short: "A technician repairs the unit at your home instead of you transporting it.",
    body:
      "Appliances are our in-home category, scheduled in an appointment window across 200+ zip codes. TVs, audio gear and commercial microwaves are bench work, so those come to the shop: dropped off, or for commercial microwaves, picked up from your location.",
    category: "process",
    seeAlso: ["drop-off", "service-area"],
    services: ["appliance"],
  },
  {
    slug: "drop-off",
    term: "Drop-off",
    aka: ["shop drop-off", "bench repair", "walk-in", "bring it in"],
    short: "You bring the unit to our Lincoln shop, where it is repaired at the bench.",
    body:
      "No appointment is needed to drop off during shop hours. Board-level work needs bench instruments that do not travel, which is why TV, audio and commercial microwave repairs are handled this way.",
    category: "process",
    seeAlso: ["in-home-service", "board-level-repair"],
    services: ["tv", "commercial", "audio"],
  },
  {
    slug: "root-cause-diagnosis",
    term: "Root-cause diagnosis",
    aka: ["proper diagnosis", "finding the actual fault", "not parts-swapping"],
    short:
      "Finding the component that actually failed, instead of replacing parts until it works.",
    body:
      "Swapping likely-looking parts can clear a symptom while leaving the cause in place, which is how the same fault returns a month later. Diagnosis comes before the estimate, so the estimate describes a real repair.",
    category: "process",
    seeAlso: ["written-estimate", "diagnostic-fee"],
  },
  {
    slug: "written-estimate",
    term: "Written estimate",
    aka: ["quote", "estimate in writing", "up-front pricing"],
    short:
      "A written parts-and-labor price given to you before any repair work starts.",
    body:
      "Nothing proceeds without your approval, so you know the price before the repair starts. If we find something else along the way, we ask you first.",
    category: "process",
    seeAlso: ["root-cause-diagnosis", "diagnostic-fee"],
  },
  {
    slug: "turnaround",
    term: "Turnaround",
    aka: ["how long it takes", "lead time", "wait time"],
    short: "The time from drop-off to the repair being ready.",
    body:
      "It varies by category and by parts availability. Audio is the outlier: it is our deepest specialty and stays in high demand, so turnaround there typically runs one to three months. You get a realistic timeframe at drop-off.",
    category: "process",
    seeAlso: ["drop-off"],
    services: ["audio"],
  },
  {
    slug: "service-area",
    term: "Service area",
    aka: ["do you come to my town", "coverage area", "zip codes"],
    short:
      "The 200+ zip codes across Nebraska and western Iowa reached by in-home service.",
    body:
      "Includes Lincoln, Omaha, Grand Island, Council Bluffs, Nebraska City, Ashland and Seward. Drop-off repairs have no service area. Anyone can bring a unit to the shop.",
    category: "process",
    seeAlso: ["in-home-service", "diagnostic-fee"],
  },

  // ---- pricing ----------------------------------------------------------
  {
    slug: "diagnostic-fee",
    term: "Diagnostic fee",
    aka: [
      "diagnostic",
      "diagnostic cost",
      "trip charge",
      "service-call fee",
      "what it costs to look at it",
    ],
    short:
      "The charge for diagnosing the fault, applied toward the repair if you choose to proceed.",
    body:
      "What you pay depends on your coverage. It's typically free when a warranty applies, though a plan may charge its own service fee. Otherwise it's credited toward the repair if you proceed, so it comes off the total. If you decide not to repair, it normally still applies, though we can make accommodations in certain circumstances.",
    link: { href: "/faq#what-does-a-diagnostic-cost", label: "See the exact drop-off and in-home figures" },
    category: "pricing",
    seeAlso: ["root-cause-diagnosis", "out-of-pocket", "written-estimate"],
  },
  {
    slug: "out-of-pocket",
    term: "Out of pocket",
    aka: ["COD", "paying yourself", "no coverage", "uninsured repair"],
    short:
      "You are paying for the repair directly, with no warranty or plan covering it.",
    body:
      "Plenty of repairs run this way. The process is the same: diagnosis, then a written estimate, then your decision. Out-of-pocket repairs carry a 30-day parts-and-labor repair warranty. On the written estimate, expect the OEM part itself, not labor, to usually be the larger share of the total.",
    category: "pricing",
    seeAlso: ["repair-warranty", "diagnostic-fee"],
  },

  // ---- coverage ---------------------------------------------------------
  {
    slug: "home-warranty",
    term: "Home warranty",
    aka: ["home service contract", "home protection plan"],
    short:
      "A plan you buy that may cover repairs on appliances already in your home.",
    body:
      "Whether a given repair is covered, and how much of it, is decided by your provider under the terms of your plan, not by us. Open a claim with them first and wait for approval before any repair starts. Then ask whether you can request Metro TV & Appliances.",
    category: "coverage",
    seeAlso: ["extended-plan", "manufacturer-warranty", "repair-warranty"],
  },
  {
    slug: "extended-plan",
    term: "Extended plan",
    aka: ["extended coverage", "protection plan", "SquareTrade", "Allstate SquareTrade"],
    short:
      "Coverage bought separately that may continue after the manufacturer's warranty ends.",
    body:
      "Usually sold at checkout by the store, or by the brand itself, and often run by a separate plan company. That company sets the coverage, deductibles and approvals.",
    category: "coverage",
    seeAlso: ["home-warranty", "manufacturer-warranty"],
  },
  {
    slug: "manufacturer-warranty",
    term: "Manufacturer warranty",
    aka: ["factory warranty", "still under warranty"],
    short:
      "The coverage that came with the unit when it was new, from the brand that built it.",
    body:
      "Because we are factory-authorized for 13+ brands, in-warranty work can often be carried out here. The manufacturer sets the terms.",
    category: "coverage",
    seeAlso: ["factory-authorized", "extended-plan"],
  },
  {
    slug: "sealed-system",
    term: "Sealed system",
    aka: [
      "sealed system",
      "compressor",
      "refrigeration circuit",
      "cooling system",
      "fridge not cooling",
      "freon",
      "refrigerant",
    ],
    short:
      "The closed refrigeration circuit in a fridge or freezer: compressor, condenser, evaporator and the lines joining them.",
    body:
      "Worth naming when you call your manufacturer. Many brands cover the sealed system for far longer than the rest of the unit, often several years past the general warranty, so a cooling failure that looks out of warranty may not be. Some cover only the parts by then, not the labor, so ask about both. Terms vary by brand and model.",
    category: "coverage",
    seeAlso: ["manufacturer-warranty", "goodwill-coverage"],
    services: ["appliance"],
  },
  {
    slug: "goodwill-coverage",
    term: "Goodwill coverage",
    aka: [
      "goodwill",
      "goodwill repair",
      "out of warranty exception",
      "they covered it anyway",
      "manufacturer exception",
    ],
    short:
      "When a manufacturer chooses to pay for some or all of a repair on a unit whose warranty has already run out.",
    body:
      "It is discretionary, never guaranteed, and it is the manufacturer's call rather than ours. It comes up most often on a relatively new unit with an expensive failure. Because you lose nothing by asking, it is worth one phone call before you assume a repair is out of pocket.",
    category: "coverage",
    seeAlso: ["manufacturer-warranty", "sealed-system", "out-of-pocket"],
  },
  {
    slug: "repair-warranty",
    term: "Repair warranty",
    aka: ["30-day warranty", "warranty on the work", "guarantee on the repair"],
    short: "The 30-day parts-and-labor warranty that comes with an out-of-pocket repair.",
    body:
      "It covers defective original manufacturer parts we installed, and recurrence of the same issue from our workmanship. Repairs paid by a warranty or plan follow that provider's terms instead.",
    category: "coverage",
    seeAlso: ["out-of-pocket", "oem-parts"],
  },

  // ---- parts ------------------------------------------------------------
  {
    slug: "oem-parts",
    term: "OEM parts",
    aka: ["original manufacturer parts", "genuine parts", "factory parts", "real parts"],
    short:
      "Parts made by the company that built your unit, not aftermarket substitutes.",
    body:
      "OEM stands for Original Equipment Manufacturer. Aftermarket parts are built by other companies to fit in their place, and quality varies. We repair with OEM parts. Older audio gear is the exception, because some originals are no longer made.",
    category: "parts",
    seeAlso: ["factory-authorized", "repair-warranty"],
  },
  {
    slug: "board-level-repair",
    term: "Board-level repair",
    aka: ["component-level repair", "fixing the board", "chip-level repair"],
    short:
      "Testing, and where possible repairing, the failed component on a circuit board instead of replacing the whole board.",
    body:
      "It matters most on older equipment, where the board may no longer be made. On newer TVs the better repair is often a new board, backlight or panel, so testing comes first.",
    category: "parts",
    seeAlso: ["drop-off", "root-cause-diagnosis"],
    services: ["tv", "audio", "commercial"],
  },

  // ---- tv ---------------------------------------------------------------
  {
    slug: "psu",
    term: "Power supply (PSU)",
    aka: ["power board", "won't turn on", "no power"],
    short:
      "The board that converts wall power into the voltages the TV's other boards need.",
    body:
      "A common failure point, and a frequent cause of a set that shows no sign of life.",
    category: "tv",
    seeAlso: ["board-level-repair"],
    services: ["tv"],
  },
  {
    slug: "t-con",
    term: "T-Con board",
    aka: ["timing control board", "TCON"],
    short: "The board that drives the panel's pixels: the timing controller.",
    body:
      "T-Con faults usually show as picture problems on a set that powers on normally: lines, distortion, or a half-blank screen.",
    category: "tv",
    services: ["tv"],
  },
  {
    slug: "led-driver",
    term: "LED driver & backlight",
    aka: ["backlight", "dark screen", "sound but no picture"],
    short: "The LEDs that light the panel from behind, and the board that powers them.",
    body:
      "The classic symptom is a screen with sound and a faintly visible image under a flashlight, but no visible brightness.",
    category: "tv",
    services: ["tv"],
  },
  {
    slug: "a-board",
    term: "Main A-board",
    aka: ["mainboard", "motherboard", "main board"],
    short: "The TV's primary board: inputs, processing and smart functions.",
    body:
      "Handles HDMI and other inputs, video processing and the set's software, so its faults range from a dead input to a set stuck on boot.",
    category: "tv",
    services: ["tv"],
  },

  // ---- appliance --------------------------------------------------------
  {
    slug: "fault-code",
    term: "Fault code",
    aka: ["error code", "the code on the display", "blinking lights"],
    short:
      "A code the appliance reports to name what its own electronics detected.",
    body:
      "It is a starting point, not a diagnosis: a code naming a component usually means that component's circuit is unhappy, which is not the same as that part having failed.",
    category: "appliance",
    seeAlso: ["root-cause-diagnosis", "control-board"],
    services: ["appliance"],
  },
  {
    slug: "control-board",
    term: "Control board (ECM)",
    aka: ["main board", "the computer", "ECM", "electronic control module"],
    short: "The appliance's electronic brain. It runs cycles and reads the sensors.",
    body:
      "Reading the board directly shows what the machine is actually sensing, which often clears a part the symptom seemed to blame.",
    category: "appliance",
    seeAlso: ["fault-code"],
    services: ["appliance"],
  },
  {
    slug: "motor-terminal-test",
    term: "Motor-terminal voltage test",
    aka: ["testing the motor", "is the motor bad"],
    short:
      "Measuring the voltage arriving at a motor, to tell a dead motor from a motor being starved.",
    body:
      "The distinction matters: the second case is a supply or control fault, and replacing the motor would not fix it.",
    category: "appliance",
    services: ["appliance"],
  },

  // ---- commercial -------------------------------------------------------
  {
    slug: "hv-circuit",
    term: "High-voltage (HV) circuit",
    aka: ["HV section", "magnetron circuit", "not heating"],
    short:
      "The section that steps wall power up to the voltage a microwave needs to produce heat.",
    body:
      "It is the usual answer to a commercial microwave that runs and lights but will not heat. It also stores a dangerous charge after unplugging, which is one reason this is bench work.",
    category: "commercial",
    seeAlso: ["drop-off"],
    services: ["commercial"],
  },
  {
    slug: "mode-stirrer",
    term: "Mode stirrer motor",
    aka: ["stirrer", "uneven heating", "cold spots"],
    short: "A motor that spreads microwave energy so food heats evenly.",
    body:
      "When it stops, the oven still heats but develops hot and cold spots, usually the first complaint from a kitchen.",
    category: "commercial",
    services: ["commercial"],
  },
  {
    slug: "mica-cover",
    term: "Mica waveguide cover",
    aka: ["mica sheet", "the cardboard-looking panel", "waveguide cover"],
    short:
      "The thin panel shielding the opening where microwave energy enters the cavity.",
    body:
      "It is a wear part. Once it chars or burns through it can arc, so it is a routine replacement in a kitchen running all day. If yours is charred or burned through, unplug the oven and don't run it until the cover is replaced.",
    category: "commercial",
    services: ["commercial"],
  },
  {
    slug: "membrane-switch",
    term: "Membrane switch",
    aka: ["keypad", "touchpad", "buttons not working"],
    short:
      "The sealed keypad layer you press, built as one panel for wipe-down kitchens.",
    body:
      "Heavy daily use wears the contacts through, which is why a commercial unit often has a few keys that no longer register.",
    category: "commercial",
    services: ["commercial"],
  },

  // ---- audio ------------------------------------------------------------
  {
    slug: "bjt",
    term: "BJT / transistor-level repair",
    aka: ["transistor", "output transistor", "component-level audio repair"],
    short:
      "Replacing individual transistors on an amplifier board rather than the board itself.",
    body:
      "BJT is bipolar junction transistor. On vintage equipment the board is long out of production, so working at this level is frequently the only route to a repair at all.",
    category: "audio",
    seeAlso: ["board-level-repair"],
    services: ["audio"],
  },
  {
    slug: "riaa",
    term: "RIAA phono preamp",
    aka: ["phono stage", "phono preamp", "turntable preamp"],
    short: "The stage that restores a record's sound to its intended balance.",
    body:
      "Records are cut with the bass reduced and the treble raised so the groove fits; the RIAA curve reverses that on playback. A drifting preamp makes a turntable sound thin or dull.",
    category: "audio",
    services: ["audio"],
  },
  {
    slug: "esr",
    term: "ESR testing",
    aka: ["capacitor testing", "recap", "cap test"],
    short:
      "A measurement that catches a failing capacitor that still reads fine on a normal meter.",
    body:
      "ESR is equivalent series resistance. It rises as a capacitor ages, so this test finds the tired capacitors behind hum, distortion and intermittent faults in older gear.",
    category: "audio",
    services: ["audio"],
  },
  {
    slug: "vta",
    term: "VTA",
    aka: ["vertical tracking angle", "tonearm height", "arm height"],
    short:
      "The tonearm's height, set so the stylus meets the groove at the angle it was cut at.",
    body:
      "Getting it wrong tilts the tonal balance bright or dull, and puts uneven wear on the record.",
    category: "audio",
    seeAlso: ["azimuth"],
    services: ["audio"],
  },
  {
    slug: "azimuth",
    term: "Azimuth",
    aka: ["cartridge alignment", "stylus alignment"],
    short: "The stylus's side-to-side tilt in the groove.",
    body:
      "Off azimuth pushes the stereo image off-center and lets the two channels bleed into each other.",
    category: "audio",
    seeAlso: ["vta"],
    services: ["audio"],
  },
];

/** Lookup by slug — for pages that link a term inline. */
export const glossaryBySlug = (slug: string) =>
  GLOSSARY.find((g) => g.slug === slug);

/** Everything in one category, in authored order. */
export const glossaryByCategory = (id: GlossaryCategory) =>
  GLOSSARY.filter((g) => g.category === id);
