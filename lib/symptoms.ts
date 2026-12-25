// Symptoms — the "what broke?" spine of the site.
//
// Every visitor arrives with one broken object described in their own words.
// This file is that vocabulary, mapped to the service that handles it, how
// service is delivered for that category, and which real capability we'd bring
// to it.
//
// RULES, same as the rest of the content layer:
//  - `checks` must trace to a documented capability in SERVICES[n].capabilities
//    or standards/company-facts.md. No invented failure modes, no diagnosing a
//    machine we have not seen.
//  - Softened language only ("usually", "typically", "we start with"). We do
//    not promise a cause or a price before a diagnostic.
//  - `aka` is where customers' own phrasing lives. Add to it freely — it is the
//    matching surface, and the `triage_search` no-match log is its backlog.

import { SERVICES, type ServiceSlug } from "@/lib/business";
import { glossaryBySlug } from "@/lib/glossary";
import type { Candidate } from "@/lib/match";

export interface Symptom {
  slug: string;
  /** How we name it, in plain language. */
  label: string;
  /** How customers say it. The matcher searches these. */
  aka: string[];
  service: ServiceSlug;
  /** What we'd look at first. Must trace to a real documented capability. */
  checks: string;
  /** Glossary slugs whose own synonyms widen this symptom's match surface. */
  glossary?: string[];
}

export const SYMPTOMS: Symptom[] = [
  // ---- Appliance (in-home) ----
  {
    slug: "washer-not-spinning",
    label: "Washer won't spin",
    aka: ["not spinning", "drum won't turn", "clothes come out soaked", "stops mid cycle", "washing machine won't spin", "spin cycle not working", "clothes still wet after cycle", "washer stuck on wash"],
    service: "appliance",
    checks: "Usually starts with the fault code, then a control-board read and motor-terminal voltage test.",
    glossary: ["fault-code", "control-board", "motor-terminal-test"],
  },
  {
    slug: "washer-not-draining",
    label: "Washer won't drain",
    aka: ["water left in the drum", "standing water", "won't pump out", "full of water", "washer full of water", "water not draining out"],
    service: "appliance",
    checks: "We read the fault code first, then check the drain circuit and control board.",
    glossary: ["fault-code", "control-board"],
  },
  {
    slug: "washer-noisy",
    label: "Washer is banging or shaking",
    aka: ["washer loud", "loud washer", "banging noise", "washer shaking", "washer walking across the floor", "thumping noise", "washing machine making noise", "loud during spin"],
    service: "appliance",
    checks: "We start by checking the suspension and drive parts, with fault-code diagnostics and motor-terminal voltage testing.",
    glossary: ["fault-code", "motor-terminal-test"],
  },
  {
    slug: "washer-wont-start",
    label: "Washer won't start",
    aka: ["washer won't turn on", "washing machine won't start", "door won't lock", "stuck on start", "no power to washer", "washer dead"],
    service: "appliance",
    checks: "We start with fault-code diagnostics, then a control-board read and motor-terminal voltage test.",
    glossary: ["fault-code", "control-board", "motor-terminal-test"],
  },
  {
    slug: "dryer-not-heating",
    label: "Dryer runs but won't heat",
    aka: ["no heat", "clothes still wet", "takes forever to dry", "blowing cold", "dryer runs cold", "no hot air"],
    service: "appliance",
    checks: "Typically a heat-circuit fault. We verify with fault codes and motor-terminal voltage testing.",
    glossary: ["fault-code", "motor-terminal-test"],
  },
  {
    slug: "dryer-wont-start",
    label: "Dryer won't start",
    aka: ["dryer is dead", "no power", "nothing happens", "won't turn on", "dryer won't turn on"],
    service: "appliance",
    checks: "We check supply voltage at the motor terminals and read the control board before quoting parts.",
    glossary: ["motor-terminal-test", "control-board"],
  },
  {
    slug: "dryer-noisy",
    label: "Dryer is squealing or thumping",
    aka: ["dryer loud", "squealing belt", "thumping noise", "dryer making noise", "screeching sound", "rumbling in the dryer"],
    service: "appliance",
    checks: "Often the drum belt, roller or motor. We start with motor-terminal voltage testing and a fault-code read.",
    glossary: ["motor-terminal-test", "fault-code"],
  },
  {
    slug: "fridge-not-cooling",
    label: "Refrigerator isn't cooling",
    aka: ["fridge is warm", "fridge not cooling", "freezer not freezing", "food spoiling", "freezer works but fridge doesn't", "not cold", "fridge not cold enough", "fridge running warm"],
    service: "appliance",
    checks: "Fault-code diagnostics and a control-board read come first. Sealed-system faults are often still under a manufacturer warranty, so check that before paying out of pocket.",
    // `sealed-system` is named in the checks string above, and its aka list
    // ("freon", "refrigerant", "compressor") is how people describe a cooling
    // failure when they call — that vocabulary has to reach the matcher.
    glossary: ["fault-code", "control-board", "manufacturer-warranty", "sealed-system", "goodwill-coverage"],
  },
  {
    slug: "fridge-leaking",
    label: "Refrigerator leaking water",
    aka: ["fridge leaking", "water on the floor", "puddle under the fridge", "ice building up", "dripping", "leaking from the bottom", "water pooling"],
    service: "appliance",
    checks: "We diagnose to the root cause rather than swapping parts, starting with the defrost and drain circuits.",
    glossary: ["root-cause-diagnosis", "fault-code"],
  },
  {
    slug: "fridge-noisy",
    label: "Refrigerator is making noise",
    aka: ["fridge loud", "loud fridge", "noisy fridge", "buzzing", "humming", "rattling", "clicking noise", "grinding noise", "fan noise", "compressor noise", "refrigerator making noise", "fridge won't stop running", "freezer making noise"],
    service: "appliance",
    checks: "We start by finding which motor the noise comes from (ice maker, fans or compressor), with fault-code diagnostics and motor-terminal voltage testing before recommending anything.",
    glossary: ["fault-code", "motor-terminal-test", "sealed-system"],
  },
  {
    slug: "dishwasher-not-draining",
    label: "Dishwasher won't drain",
    aka: ["standing water in the bottom", "water won't go down", "won't empty", "water pooling in dishwasher"],
    service: "appliance",
    checks: "Fault code first, then the drain circuit and control board.",
    glossary: ["fault-code", "control-board"],
  },
  {
    slug: "dishwasher-not-cleaning",
    label: "Dishes come out dirty",
    aka: ["not cleaning", "film on the dishes", "spots", "still gritty", "dishes still dirty after cycle", "cloudy glasses"],
    service: "appliance",
    checks: "We check wash-circuit behaviour against the fault codes before recommending anything.",
    glossary: ["fault-code", "root-cause-diagnosis"],
  },
  {
    slug: "dishwasher-wont-start",
    label: "Dishwasher won't start",
    aka: ["no power", "won't turn on", "button not responding", "dishwasher is dead", "dishwasher won't run"],
    service: "appliance",
    checks: "We start with fault-code diagnostics, then a control-board read.",
    glossary: ["fault-code", "control-board"],
  },
  {
    slug: "range-not-heating",
    label: "Range or oven won't heat",
    aka: ["burner not working", "burner won't turn on", "oven won't heat", "range not heating", "element dead", "stove not heating", "burner won't light", "clicking but no flame", "igniter won't spark", "oven won't get hot"],
    service: "appliance",
    checks: "Element and control circuits are verified by fault code and terminal voltage.",
    glossary: ["fault-code", "motor-terminal-test"],
  },
  {
    slug: "appliance-error-code",
    label: "Appliance is showing an error code",
    aka: ["error code", "flashing code", "blinking lights", "beeping", "code on the display", "error message on screen"],
    service: "appliance",
    checks: "Codes narrow the search but rarely name the part. We read the code, then confirm it against the control board before quoting.",
    glossary: ["fault-code", "control-board", "root-cause-diagnosis"],
  },

  {
    slug: "washer-leaking",
    label: "Washer is leaking water",
    aka: [
      "water on the laundry room floor",
      "washer leaking underneath",
      "puddle under the washer",
      "washer dripping",
      "washer leaking from the door",
      "washer leaks from the bottom",
      "detergent drawer overflowing",
      "water pooling under the washer",
    ],
    service: "appliance",
    checks:
      "We diagnose to the root cause rather than swapping parts, starting with the water inlet valve, hose connections and door seal.",
    glossary: ["root-cause-diagnosis", "fault-code"],
  },
  {
    slug: "ice-maker-not-working",
    label: "Ice maker isn't making ice",
    aka: [
      "not making ice",
      "ice maker not working",
      "ice maker stopped working",
      "ice maker broken",
      "no ice",
      "ice maker jammed",
      "ice maker stuck",
      "slow to make ice",
      "not enough ice",
      "ice dispenser not working",
      "ice maker frozen up",
    ],
    service: "appliance",
    checks: "We start with fault-code diagnostics and a control-board read before recommending ice-maker parts.",
    glossary: ["fault-code", "control-board"],
  },
  {
    slug: "dishwasher-leaking",
    label: "Dishwasher is leaking",
    aka: [
      "water on the kitchen floor",
      "puddle under the dishwasher",
      "dishwasher leaking from the door",
      "dishwasher leaks when running",
      "water under the dishwasher",
      "leaking underneath",
      "water pooling under dishwasher",
    ],
    service: "appliance",
    checks: "We start with the door seal, sump and water inlet valve.",
    glossary: ["root-cause-diagnosis", "fault-code"],
  },

  // ---- TV (drop-off) ----
  {
    slug: "tv-no-power",
    label: "TV won't turn on",
    aka: ["no power", "tv is dead", "standby light only", "clicks but nothing", "red light blinking", "tv won't power up", "black screen no light at all"],
    service: "tv",
    checks: "Usually the power supply or the main board. We test both before quoting.",
    glossary: ["psu", "board-level-repair", "a-board"],
  },
  {
    slug: "tv-sound-no-picture",
    label: "Sound but no picture",
    aka: ["black screen", "dark screen", "screen stays black", "i can hear it but can't see it", "backlight out", "picture won't come on", "audio works but no video"],
    service: "tv",
    checks: "Typically the LED backlight or the circuit that drives it. We test both, and the panel, before quoting.",
    glossary: ["led-driver", "board-level-repair"],
  },
  {
    slug: "tv-no-sound",
    label: "Picture but no sound",
    aka: ["no sound", "tv has no sound", "picture fine no audio", "audio not working", "mute stuck", "tv is silent", "sound cutting out"],
    service: "tv",
    checks: "Audio circuits live on the main board, so we test there first.",
    glossary: ["a-board", "board-level-repair"],
  },
  {
    slug: "tv-lines-on-screen",
    label: "Lines or bars across the screen",
    aka: ["vertical lines", "horizontal lines", "bars on the screen", "half the picture is missing", "lines running through the picture"],
    service: "tv",
    checks: "We test the panel and the boards that drive it (T-Con and main board) to tell a board fault from a panel fault before quoting.",
    glossary: ["t-con", "board-level-repair"],
  },
  {
    slug: "tv-half-dark",
    label: "Half the screen is dark",
    aka: ["one side is dark", "dim on one side", "shadow across the screen", "uneven brightness", "half the picture is dim"],
    service: "tv",
    checks: "Points at the LED driver or backlight string. Diagnosed at the board.",
    glossary: ["led-driver", "board-level-repair"],
  },
  {
    slug: "tv-flickering",
    label: "Screen is flickering",
    aka: ["screen flickers", "picture flashes", "image flickering", "screen blinking on and off", "tv flashes on and off"],
    service: "tv",
    checks: "Often points to the power supply or backlight driver. We test both at board level.",
    glossary: ["psu", "led-driver", "board-level-repair"],
  },
  {
    slug: "tv-color-distorted",
    label: "Colors look wrong or distorted",
    aka: ["color distortion", "wrong colors", "tint is off", "discolored screen", "purple tint", "green tint", "washed out colors", "screen is blue", "pink screen"],
    service: "tv",
    checks: "We check the backlight, the panel and the T-Con and main boards to find which one is at fault before quoting.",
    glossary: ["t-con", "a-board", "board-level-repair"],
  },
  {
    slug: "tv-keeps-restarting",
    label: "TV keeps restarting",
    aka: ["power cycling", "reboot loop", "turns itself off", "keeps shutting down", "tv turns off by itself", "restarts on its own", "tv keeps shutting off", "tv turns off and on"],
    service: "tv",
    checks: "We check the power supply and main A-board for the fault rather than guessing at a replacement.",
    glossary: ["psu", "a-board", "root-cause-diagnosis"],
  },

  // ---- Commercial microwave (drop-off or pickup) ----
  {
    slug: "microwave-no-power",
    label: "Commercial microwave won't turn on",
    aka: ["no power", "microwave is dead", "display is blank", "won't start", "completely dead", "no lights at all"],
    service: "commercial",
    checks: "We start with the high-voltage circuit and the membrane switch matrix.",
    glossary: ["hv-circuit", "membrane-switch"],
  },
  {
    slug: "microwave-not-heating",
    label: "Commercial microwave won't heat",
    aka: ["runs but food is cold", "not heating", "turns on but nothing happens", "no heat", "food isn't getting hot"],
    service: "commercial",
    checks: "Typically the high-voltage circuit. That is the first thing we test.",
    glossary: ["hv-circuit", "root-cause-diagnosis"],
  },
  {
    slug: "microwave-sparking",
    label: "Sparking inside the microwave",
    aka: ["arcing", "sparks", "burning smell", "popping inside", "flashing inside the microwave"],
    service: "commercial",
    checks: "Often the magnetron, the antenna or the waveguide cover. We inspect those and the high-voltage circuit. Stop using it until it has been looked at.",
    glossary: ["mica-cover", "hv-circuit"],
  },
  {
    slug: "microwave-keypad-dead",
    label: "Keypad isn't responding",
    aka: ["buttons don't work", "touchpad dead", "membrane", "keys not registering", "control panel unresponsive"],
    service: "commercial",
    checks: "Usually the membrane switch matrix, which we test directly.",
    glossary: ["membrane-switch"],
  },
  {
    slug: "microwave-uneven-heating",
    label: "Heating unevenly",
    aka: ["cold spots", "hot spots", "uneven", "cooks on one side", "turntable not turning"],
    service: "commercial",
    checks: "We check the turntable drive and the mode stirrer motor, along with the HV circuit.",
    glossary: ["mode-stirrer", "hv-circuit"],
  },

  // ---- Audio (drop-off, long queue) ----
  {
    slug: "receiver-no-power",
    label: "Receiver won't power on",
    aka: ["amp is dead", "no power", "protect mode", "clicks then shuts off", "receiver won't turn on", "no lights at all"],
    service: "audio",
    checks: "We work at transistor level, starting with ESR capacitor testing on the supply rails.",
    glossary: ["esr", "bjt", "board-level-repair"],
  },
  {
    slug: "receiver-one-channel",
    label: "One channel is dead",
    aka: ["left channel out", "right channel out", "one speaker not working", "left speaker not working", "right speaker not working", "sound only on one side"],
    service: "audio",
    checks: "We test the output stage, solder joints and controls on that channel, down to the transistor.",
    glossary: ["bjt", "board-level-repair"],
  },
  {
    slug: "receiver-intermittent-sound",
    label: "Sound cuts in and out",
    aka: ["intermittent sound", "cutting out", "sound fades out", "crackles then goes silent", "sound comes and goes", "audio drops out"],
    service: "audio",
    checks: "Often a cold solder joint or a failing capacitor. We test by ESR and repair at transistor level.",
    glossary: ["esr", "bjt"],
  },
  {
    slug: "phono-hum",
    label: "Hum or noise from the phono stage",
    aka: ["buzzing", "hum", "turntable hum", "ground loop", "noisy turntable", "static"],
    service: "audio",
    checks: "We service RIAA phono preamps directly and test capacitors by ESR.",
    glossary: ["riaa", "esr"],
  },
  {
    slug: "amp-distortion",
    label: "Distortion at volume",
    aka: ["crackling", "distorted", "scratchy", "breaks up when loud", "fuzzy sound"],
    service: "audio",
    checks: "Typically capacitor or output-stage related. ESR testing and transistor-level work.",
    glossary: ["esr", "bjt"],
  },
  {
    slug: "turntable-speed",
    label: "Turntable speed is off",
    aka: ["runs fast", "runs slow", "wow and flutter", "pitch is wrong", "wrong speed"],
    service: "audio",
    checks: "Speed and alignment work, including VTA and azimuth, is part of our standard audio service.",
    glossary: ["vta", "azimuth"],
  },
  {
    slug: "turntable-skipping",
    label: "Turntable skipping or mistracking",
    aka: ["skipping", "jumps", "won't track", "needle skates"],
    service: "audio",
    checks: "Usually a tracking-geometry issue. We align VTA and azimuth as part of the service.",
    glossary: ["vta", "azimuth"],
  },
  {
    slug: "turntable-wont-spin",
    label: "Turntable platter won't spin",
    aka: ["platter not spinning", "motor not running", "turntable dead", "platter won't turn", "won't start spinning"],
    service: "audio",
    checks: "We start with the drive motor and supply circuit, tested by ESR, before anything else.",
    glossary: ["esr"],
  },
];

/** The slice of a symptom the Triage answer card renders. */
export type TriageSymptom = Pick<Symptom, "slug" | "label" | "service" | "checks">;

export const symptomBySlug = (slug: string) => SYMPTOMS.find((s) => s.slug === slug);
export const symptomsByService = (service: ServiceSlug) =>
  SYMPTOMS.filter((s) => s.service === service);

/**
 * Every phrase a symptom should be findable by.
 *
 * This is where the glossary earns its keep: each symptom inherits the `aka`
 * list of every glossary term it references, so the 97 synonyms already written
 * for how customers phone this in ("sound but no picture", "the cardboard-
 * looking panel", "won't turn on") become search vocabulary instead of
 * decoration on a page few people visit. Brand names come along too, so
 * "lg washer not spinning" resolves.
 *
 * Call this on the server and pass the result to the Triage client: the
 * phrases are flattened here, so neither this file nor lib/glossary.ts has to
 * ship in the browser bundle.
 */
export function symptomCandidates(): Candidate<TriageSymptom>[] {
  return SYMPTOMS.map((symptom) => {
    const service = SERVICES.find((s) => s.slug === symptom.service);
    const glossaryPhrases = (symptom.glossary ?? []).flatMap((slug) => {
      const term = glossaryBySlug(slug);
      return term ? [term.term, ...(term.aka ?? [])] : [];
    });

    return {
      item: {
        slug: symptom.slug,
        label: symptom.label,
        service: symptom.service,
        checks: symptom.checks,
      },
      phrases: [symptom.label, ...symptom.aka],
      shared: [...glossaryPhrases, ...(service ? [service.title, ...service.brands] : [])],
      // "dryer-not-heating" -> "dryer". The error-code page fits any machine.
      machine: symptom.slug.split("-")[0],
    };
  });
}
