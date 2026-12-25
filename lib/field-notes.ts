// Field notes: what our own repair records say about a symptom.
//
// SOURCE. The shop's own 2025 repair tickets (A SAMPLE OF OUR 2025 REPAIRS).
// Only hand-written copy, shares and size bands live here (lib/shares.ts
// header): no exact counts, and no customer data ever enters the repo.
//
// RULES for anything added to this file:
//  - No raw tallies on the page (owner rule, lib/shares.ts). `n`, `repaired`
//    and `pace` are internal: gates, sorting and the rounded yearly
//    projection. Shares are numbers (0-1) of `repaired` and render through
//    ShareBars as rounded percentages with a meter. A matcher pass finds `n`
//    tickets by the customer's complaint text; `repaired` = those with a
//    replaced part we could classify into one of the causes.
//  - Shares exist only when `repaired` >= 20; below that, omit `n`,
//    `repaired`, `pace` and every `share`, and the page lists causes in order.
//  - No brand reliability claims. The brand mix follows our warranty contracts,
//    not failure rates, so "brand X breaks more" would be false.
//  - No dollar figures (CLAUDE.md pricing rule), no quoted customer text, no
//    tech initials, no warranty-company names, no counts in the copy.
//  - `checks` are things a homeowner can do from OUTSIDE the machine with it
//    unplugged or at the settings level. The one inside exception is the
//    user-facing surfaces a manual tells owners to clean (a microwave's cavity
//    and waveguide cover, unplugged). Never behind a panel: microwave
//    internals, gas components, sealed refrigerant systems or TV/receiver
//    power supplies.
//  - Softened language: "in our 2025 sample", "usually", "often". These are
//    the machines people called us about, not a national failure rate. A
//    TL;DR that ranks causes must match the 2025 order below it.

export interface Cause {
  /** Plain-language name of what failed. */
  name: string;
  /** Share (0-1) of `repaired` that involved it. Omitted when the sample is
   *  too small to rank honestly (see `n`). Never rendered raw: ShareBars rounds it. */
  share?: number;
  /** One line on what it means for the owner. */
  note: string;
}

export interface FieldNote {
  /** The two-sentence answer. Shown first everywhere the symptom appears. */
  tldr: string;
  /** Size band of 2025 tickets matching this complaint (lib/shares.ts: a band,
   *  never a count). Internal: never rendered. Omitted
   *  (with `repaired`, `pace`) when `repaired` < 20: too few to publish shares,
   *  so the page says the guide is written from technician notes instead. */
  n?: number;
  /** Size band of those with a classifiable part replaced. Internal. */
  repaired?: number;
  /** Projected calls a year (May-Dec 2025 x 12/8), stored already rounded. */
  pace?: number;
  /** Ranked by how often each showed up in `repaired`. */
  causes: Cause[];
  /** Things that turned out NOT to be a broken machine, from real tickets. */
  notBroken: string[];
  /** Safe things to try before anyone comes out. */
  checks: string[];
  /** When to stop. Always rendered, never collapsed. */
  stop: string;
}

export const FIELD_NOTES: Record<string, FieldNote> = {
  "dryer-not-heating": {
    tldr:
      "Before you blame the dryer, check the vent. In our records, when a dryer that tumbles but won't heat needed parts, it was usually the heating element, often along with the thermal fuse that blew to protect it. A clogged vent is a common reason that fuse blows.",
    n: 50,
    repaired: 20,
    pace: 80,
    causes: [
      {
        name: "Heating element",
        share: 0.95,
        note: "On many newer dryers this is a heater assembly inside a metal housing. It burns out with age and with heat trapped by a restricted vent.",
      },
      {
        name: "Thermal fuse, thermostats or thermistor",
        share: 0.81,
        note: "These are safety parts. When one opens, it's usually protecting the dryer from overheating, so replacing it without fixing the airflow means it fails again.",
      },
      {
        name: "Control board",
        share: 0.12,
        note: "Less common than people fear. We usually confirm the heat circuit is good before we suspect the board.",
      },
    ],
    notBroken: [
      "The vent to the outside was full of lint, kinked, or had slipped off the back of the machine.",
      "On one call the dryer heated, tumbled and blew air as it should. The blockage was in the duct inside the wall.",
      "In one building, the ducting couldn't carry the air away. The dryer itself was fine.",
    ],
    checks: [
      "Clean the lint screen, then run the dryer and feel the outside vent hood. The air should be strong, even if it isn't warm. Weak air usually means a blocked vent. Stop using the dryer until it's cleared: it's a fire risk, and a gas dryer can also leak carbon monoxide.",
      "Look behind the dryer for a crushed or kinked duct. If it's electric, unplug it before you move it. If it's gas, leave it where it is: moving it can damage the gas line.",
      "Check the breaker. An electric dryer uses a double breaker, and if one half trips, the drum can still turn with no heat. Switch it fully off and on once. If it trips again, leave it off.",
      "Have the whole vent run cleaned if it hasn't been done in the past year, especially if it's long or goes through the roof.",
    ],
    stop:
      "If you see smoke or flames, get everyone out and call 911 from outside. If you smell burning or see scorch marks, unplug it and stop using it. Lint plus a failed safety part is a fire risk. If you smell gas, leave it alone, get everyone out, and call 911 or the gas company from outside. Behind the panels there is live power, 240 volts on most electric dryers, and a gas valve on gas models. Both are jobs for a technician.",
  },

  "fridge-not-cooling": {
    tldr:
      "If the freezer is cold but the fridge is warm, a common cause is frost blocking the air path between them. In our 2025 sample, when a fridge that wasn't cooling needed parts, it was most often a control board or temperature sensor, then a fan, then defrost parts. If neither side is cold, it can be more serious, so take care of the food first.",
    n: 50,
    repaired: 20,
    pace: 140,
    causes: [
      {
        name: "Control board or temperature sensor",
        share: 0.64,
        note: "The board decides when the compressor, fans and defrost run. A bad sensor can make it think everything is fine.",
      },
      {
        name: "Evaporator or condenser fan",
        share: 0.45,
        note: "A fan that's noisy, slow or stopped usually comes before a cooling problem. If you hear a new rattle, that's often the first sign.",
      },
      {
        name: "Defrost system (heater, thermostat, timer)",
        share: 0.36,
        note: "When defrost fails, frost builds up on the coil behind the freezer panel until air can't get through to the fridge side.",
      },
      {
        name: "Air damper",
        share: 0.14,
        note: "A small flap that lets cold air from the freezer into the fridge. If it sticks shut, the fridge side warms up.",
      },
    ],
    notBroken: [
      "Dusty condenser coils. Cleaning them was the whole repair.",
      "A plug that sat loose in its outlet. In the other socket, the fridge started right up.",
      "Food packed against the vents, so the cold air couldn't move.",
      "Temperatures that were normal when we measured them.",
    ],
    checks: [
      "Food first. Meat, milk, eggs, leftovers and other perishables that have been above 40°F for two hours or more should be thrown out, even if they look fine.",
      "Check the settings, and check that the plug is tight in the outlet. A bumped temperature dial is an easy thing to miss. If the plug sits loose, have the outlet replaced.",
      "Clear space around the vents inside, usually at the back of the freezer and the top of the fridge.",
      "Look at the back panel inside the freezer. Heavy frost or ice there often points to a defrost failure, and a technician will need to confirm it.",
      "Unplug the fridge, then vacuum the condenser coils, behind the bottom grille or on the back. If it sits in a garage, remember that many fridges aren't built for very cold or very hot rooms.",
      "Check the door gaskets. Close a dollar bill in the door and pull it. It should drag.",
    ],
    stop:
      "If neither side is cold and you hear the compressor clicking, stop and move your food to a cooler with ice or another fridge. That can be a sealed-system (refrigerant) failure. Many newer fridges use a flammable refrigerant, so that work is never DIY.",
  },

  "washer-not-spinning": {
    tldr:
      "Many washers that won't spin actually can't drain, and the machine won't spin a full tub. In our 2025 sample, worn suspension parts and the drain pump were replaced about equally often.",
    n: 50,
    repaired: 50,
    pace: 160,
    causes: [
      {
        name: "Suspension (dampers, springs, rods)",
        share: 0.56,
        note: "When these wear, the tub bounces off balance, and the washer slows or stops the spin to protect itself. Banging during spin is the tell.",
      },
      {
        name: "Drain pump",
        share: 0.54,
        note: "Socks, coins and hair ties jam or wear out the pump. If water is still in the tub at the end of the cycle, start here.",
      },
      {
        name: "Drive parts (belt, clutch, motor, gearcase)",
        share: 0.49,
        note: "More common on older top-loaders.",
      },
      {
        name: "Control board or motor inverter",
        share: 0.47,
        note: "Front-loaders especially. Usually confirmed by a fault code before anything is ordered.",
      },
    ],
    notBroken: [
      "A washer that wasn't level kept going off balance. Leveling it fixed the spin.",
      "A drain hose that was kinked or sitting wrong, so the tub couldn't empty.",
      "A drain filter that was completely full. Clearing it was the repair.",
    ],
    checks: [
      "Run a Drain & Spin cycle with the tub empty. If it drains and spins empty, the load was probably unbalanced or too big.",
      "Check behind the washer that the drain hose isn't kinked and is hooked into the standpipe, not lying on the floor. Unplug it before you move it, and get help: washers are heavy.",
      "On front-loaders with a drain filter at the bottom front: unplug the washer, let hot water cool, and put down towels and a shallow pan. Open it slowly, because a lot of water can come out. Then clear anything caught in it.",
      "Check that the washer is level and all four feet are firm on the floor.",
      "Write down any error code on the display. It saves a lot of time.",
    ],
    stop:
      "If the tub is full of water and won't drain even after clearing the filter, the pump likely needs replacing. Don't force the door of a front-loader that's still locked with water in it.",
  },

  "dishwasher-not-draining": {
    tldr:
      "Check the filter and the drain hose before anything else. If it still won't drain, it's usually the drain pump: it was in most of the repairs that needed parts in our 2025 sample.",
    n: 20,
    repaired: 20,
    pace: 40,
    causes: [
      {
        name: "Drain pump",
        share: 0.88,
        note: "Glass, bones or pits get past the filter and jam or crack the pump impeller. A hum with no drain is the classic sign.",
      },
      {
        name: "Control board",
        share: 0.12,
        note: "Less common. Usually confirmed after the pump and hose check out.",
      },
      {
        name: "Sump or filter assembly",
        share: 0.12,
        note: "The basin under the filter can crack or warp, letting debris through to the pump.",
      },
    ],
    notBroken: [
      "A brand-new garbage disposal still had its knockout plug in, so the dishwasher had nowhere to drain.",
      "A clog in the drain hose. The pump tested fine.",
      "Something caught in the drain. Clearing it fixed the problem.",
    ],
    checks: [
      "Switch the dishwasher off at the breaker. Pull out the bottom rack, twist out the filter and rinse it. Look for anything stuck underneath, and don't feel around bare-handed: broken glass collects there.",
      "If you recently installed a garbage disposal, make sure the knockout plug on its dishwasher inlet was removed.",
      "Look under the sink for a kinked or sagging drain hose. It should rise in a high loop before going down to the drain.",
      "Run the disposal with cold water, then run a short cycle. A clogged disposal can block the dishwasher too.",
    ],
    stop:
      "If it hums and still won't drain after the filter and hose are clear, turn it off. Running it with a jammed pump can burn out the motor.",
  },

  "dishwasher-not-cleaning": {
    tldr:
      "Poor cleaning is often setup, not a broken part: a clogged filter, water that isn't hot yet, a missing high loop. When parts were needed in our 2025 sample, it was usually the wash pump or motor, then the control board.",
    n: 20,
    repaired: 20,
    pace: 50,
    causes: [
      {
        name: "Wash pump, motor or sump",
        share: 0.76,
        note: "The pump that pushes water through the spray arms. A weak one leaves grit and food on the top rack first.",
      },
      {
        name: "Control board",
        share: 0.48,
        note: "Usually confirmed with the pump and heater tested first.",
      },
      {
        name: "Spray arms or diverter",
        share: 0.24,
        note: "Cracked arms, clogged holes, or a diverter that sends water to only one arm.",
      },
      {
        name: "Water inlet valve",
        share: 0.16,
        note: "Not enough water coming in means not enough to wash with.",
      },
    ],
    notBroken: [
      "Cold water going in at the start of the cycle. Our technician's advice was to run the kitchen tap hot first.",
      "A drain hose with no high loop under the sink.",
      "Debris in the spray arm holes, found alongside a weak wash motor.",
    ],
    checks: [
      "Switch the dishwasher off at the breaker and let it cool. Lift out the filter under the bottom rack and rinse it. Don't feel around underneath bare-handed: broken glass can collect there. A clogged filter is a common cause of gritty dishes.",
      "Spin each spray arm by hand. It should turn freely. Clear clogged holes with a toothpick.",
      "Run the kitchen tap hot until it's hot, then start the dishwasher.",
      "Fill the rinse aid dispenser, and use fresh detergent. Old pods clump.",
      "Load so nothing blocks the arms or the detergent door.",
    ],
    stop:
      "If it's loud, grinding, or leaves standing water after you've cleaned the filter, stop. That's a pump or motor problem, and it needs a technician.",
  },

  // ---- Laundry (written from ticket packs, see DECISIONS.md 2026-09-23) ----
  "washer-not-draining": {
  tldr:
    "Check the drain hose for a kink and clear the drain filter before assuming the worst. In our records, when a washer that wouldn't drain needed parts, the drain pump was replaced in most of them, well ahead of control-board or wiring faults and worn suspension parts.",
  n: 50,
  repaired: 20,
  pace: 80,
  causes: [
    {
      name: "Drain pump",
      share: 0.93,
      note: "Socks, coins and hair ties jam or wear out the pump. If water is still sitting in the tub at the end of the cycle, this is usually where it starts.",
    },
    {
      name: "Control board or wiring",
      share: 0.42,
      note: "Covers the main board, harness and related sensors. A board that can't read the water level won't tell the pump to run.",
    },
    {
      name: "Suspension (dampers)",
      share: 0.38,
      note: "Worn dampers let the tub bounce off balance, which some washers read as a drain fault and stop mid-cycle to protect themselves.",
    },
    {
      name: "Water inlet valve or hose",
      share: 0.18,
      note: "A stuck valve can keep overfilling the tub faster than it drains, which looks like a drain problem from the outside.",
    },
  ],
  notBroken: [
    "A kinked drain hose. Straightening it was the whole repair.",
    "A drain filter that was completely full.",
    "A slow household drain that backed up and looked like a washer problem.",
  ],
  checks: [
    "If the lid opens, or there's no water behind the door glass, take the clothes out and run a Drain & Spin cycle. If the water goes, the load may have been too big or bunched up. If you can see water behind the glass, leave the door shut.",
    "Unplug the washer before moving it, then check that the drain hose isn't kinked or lying flat, and that it rises before it goes down into the standpipe.",
    "Many front-loaders have a drain filter behind a small door at the bottom front. Unplug the washer, let the water cool, and put down towels and a shallow pan. With a full tub, a lot of water can come out, so use the small drain hose first if yours has one. Then open the filter slowly and clear what's caught in it.",
    "Check that the washer is level and all four feet sit firmly on the floor.",
    "Write down any error code on the display before calling.",
  ],
  stop:
    "If the tub is still full of water after the filter and hose are clear, the pump likely needs replacing. Don't force open a front-loader door that's still locked with water inside.",
  },

  "washer-noisy": {
  tldr:
    "Before assuming the worst, check for leftover shipping bolts and make sure the washer is level; both are common causes of a new or newly moved machine banging or shaking. When parts were needed in our records, worn suspension (dampers) was the most common repair, followed by drive parts like the gearcase, clutch or belt.",
  n: 50,
  repaired: 50,
  pace: 150,
  causes: [
    {
      name: "Suspension (dampers)",
      share: 0.63,
      note: "These cushion the tub. Worn ones let it bang against the cabinet, especially during spin.",
    },
    {
      name: "Drive parts (gearcase, clutch, belt, motor)",
      share: 0.53,
      note: "More common on top-loaders. A grinding or rumbling noise, or oil under the machine, usually points here.",
    },
    {
      name: "Drain pump",
      share: 0.37,
      note: "A failing pump can hum, grind or howl, usually near the end of the cycle.",
    },
    {
      name: "Control board or electronics",
      share: 0.28,
      note: "Less often the direct cause of noise, but usually checked alongside the mechanical parts to rule out a miscommunication.",
    },
  ],
  notBroken: [
    "Shipping bolts left in place from delivery. Removing them stopped the banging.",
    "A crooked pedestal under the washer, not the washer itself.",
    "A washer that wasn't level.",
    "Water moving inside the balance ring, which is how that washer is built to work.",
  ],
  checks: [
    "If the washer was just installed or moved, unplug it and check the back panel for shipping bolts or a lock bar. Take them out the way the manual shows, and keep them for the next move.",
    "Check that all four feet sit level and firm on the floor, and adjust them if the machine rocks.",
    "Redistribute or reduce a heavy, unbalanced load and run the spin cycle again.",
    "If it's a stacked washer and dryer, run the dryer alone to see if the noise is actually coming from it.",
  ],
  stop:
    "Metal-on-metal grinding during spin, or grease or oil visible under the machine, means stop and call. That's usually the tub bearing, gearcase or suspension inside the cabinet.",
  },

  "washer-wont-start": {
  tldr:
    "Make sure the door or lid is fully closed and try a full unplug-and-reset before assuming a part has failed; both are common fixes for a washer that won't start. In our 2025 sample, when parts were needed, the control board or user interface was replaced most often, with the drain pump and the door lock or latch next.",
  n: 50,
  repaired: 50,
  pace: 90,
  causes: [
    {
      name: "Control board or user interface",
      share: 0.75,
      note: "Covers the main board, display and button panel. If the washer doesn't respond at all, this is usually where it starts.",
    },
    {
      name: "Drain pump",
      share: 0.43,
      note: "Some models won't start a new cycle if they think water is still in the tub from the last one.",
    },
    {
      name: "Door lock or latch",
      share: 0.30,
      note: "Most washers refuse to start if the door sensor doesn't confirm the door is closed and locked.",
    },
    {
      name: "Thermal or sensor part",
      share: 0.15,
      note: "A tripped thermistor or limiter can hold the cycle from beginning as a safety measure.",
    },
  ],
  notBroken: [
    "Bad power at the wall outlet. That one needed an electrician, not a washer part.",
    "A lid-lock error after several cycles were run without opening the lid. A reset cleared it.",
  ],
  checks: [
    "Make sure the door or lid is fully closed and latches; many washers won't start with it even slightly open.",
    "Check the breaker, and test the outlet with a lamp. Reset a tripped breaker once only, and don't run a washer from an extension cord.",
    "Unplug the washer for a full minute, then plug it back in to reset the control board.",
    "Write down any error code or blinking light pattern before calling.",
    "Make sure a previous cycle actually finished; a paused cycle can block a new one from starting.",
  ],
  stop:
    "If the washer has power but the door won't lock, or the display doesn't respond even after a reset, that's usually the control board or the door latch assembly, and both sit inside the cabinet. That's a job for a technician.",
  },

  "washer-leaking": {
  tldr:
    "Check the water hoses and the detergent drawer first; a leak often starts there rather than inside the machine. In our 2025 sample, when parts were needed, the drain pump or its hose came up most, then the water inlet valve, with the detergent dispenser and the door boot behind them.",
  n: 50,
  repaired: 20,
  pace: 80,
  causes: [
    {
      name: "Drain pump or hose",
      share: 0.56,
      note: "A cracked pump housing or a split hose leaks steadily during the drain part of the cycle.",
    },
    {
      name: "Water inlet valve",
      share: 0.46,
      note: "A valve that doesn't seat fully can let water trickle in and overflow the tub even when the washer is off.",
    },
    {
      name: "Detergent dispenser or drawer",
      share: 0.34,
      note: "Buildup or a cracked housing here can drip long before anyone notices, especially with fabric softener.",
    },
    {
      name: "Door boot or bellow (diaphragm)",
      share: 0.29,
      note: "The rubber seal on front-loaders can tear or trap debris in its fold, letting water past on every load.",
    },
  ],
  notBroken: [
    "A drain hose or clamp that had come loose at the connection and just needed reseating.",
    "A slow household drain that backed up and looked like a washer leak. That's plumbing, not the machine.",
    "Clogged holes under the detergent dispenser. Clearing them stopped the drip.",
    "Plugged drain holes in the rubber door gasket on a front-loader.",
  ],
  checks: [
    "Look at the floor before you step in. If water is near an outlet or a cord, stay out of it and switch the power off at the breaker. If you'd have to stand in water to reach the breaker, call your electric company instead.",
    "Check the water inlet hoses at the wall and at the back of the machine for a loose connection or a worn washer.",
    "Pull out the detergent drawer and check for buildup or a crack around the housing.",
    "Look at the rubber door boot on front-loaders for a tear or debris caught in the fold.",
    "Run the washer empty and watch where the water first appears; that narrows down which end to check.",
    "Make sure the washer is level and the drain hose isn't overflowing the standpipe.",
  ],
  stop:
    "If water is near the outlet or the cord, don't step in it: switch the power off at the breaker. If you'd have to stand in water to reach the breaker, call your electric company instead. If the leak is coming from underneath and you can't trace it to a hose or the dispenser, close the two water valves and stop using the washer. A cracked tub seal, drain pump or door boot needs a technician, and running it further risks water damage.",
  },

  "dryer-wont-start": {
  tldr:
    "Make sure the door is fully closed and try a full unplug-and-reset before assuming a part has failed. In our 2025 sample, when parts were needed, the control board, timer or user interface was replaced most often, with the door latch or start button and the drive parts next.",
  n: 20,
  repaired: 20,
  pace: 30,
  causes: [
    {
      name: "Control board, timer, or UI",
      share: 0.75,
      note: "If the dryer doesn't respond at all when you press start, this is usually where it starts.",
    },
    {
      name: "Switches (door latch or start button)",
      share: 0.45,
      note: "A worn door switch or start button can look exactly like a dead dryer from the outside.",
    },
    {
      name: "Belt, motor, or idler (drive)",
      share: 0.45,
      note: "If the drum can't turn, some dryers refuse to start the cycle at all rather than run without tumbling.",
    },
    {
      name: "Thermal safety part (fuse, thermostat, thermistor)",
      share: 0.30,
      note: "These are safety parts. When one trips, it can hold the whole cycle from beginning, not just the heat.",
    },
  ],
  notBroken: [
    "A loose motor connection and a belt out of place. Both were put right with no new part.",
  ],
  checks: [
    "Make sure the door is fully closed; most dryers won't start if the door switch isn't engaged.",
    "Check the breaker. Electric dryers use a double breaker, and either half tripping can stop it from starting. Reset it once. If it trips again, leave it off and call.",
    "Unplug the dryer for a full minute, then plug it back in.",
    "Press and hold the start button firmly, once or twice. If the motor hums but the drum doesn't turn, stop and unplug it.",
    "Write down any error code before calling.",
  ],
  stop:
    "If the dryer has power but won't start even with the door firmly latched, stop and call. If you smell anything burning, unplug it first. Inside the cabinet there is live power, 240 volts on most electric dryers, and a gas valve on gas models. Neither is a DIY job.",
  },

  "dryer-noisy": {
  tldr:
    "Clean the lint screen and run the dryer empty for a minute to hear whether the noise needs a load to happen. In our records, when parts were needed, the idler, rollers or belt that support the drum were replaced by far the most often, with the rear drum bearing and duct trap next.",
  n: 50,
  repaired: 50,
  pace: 100,
  causes: [
    {
      name: "Idler, rollers, or belt",
      share: 0.83,
      note: "These support and turn the drum. A squeal, thump or rhythmic scraping usually traces here first.",
    },
    {
      name: "Rear drum bearing, shaft, or duct trap",
      share: 0.46,
      note: "Often replaced alongside the rollers and belt as a set when the drum's rear support has worn.",
    },
    {
      name: "Blower or drive motor",
      share: 0.25,
      note: "A grinding or rattling motor or blower wheel is less common but usually louder and more constant.",
    },
    {
      name: "Heater or thermal parts",
      share: 0.22,
      note: "Less often the source of noise on its own, but sometimes replaced with the drum-support parts during the same repair.",
    },
  ],
  notBroken: [
    "A loose ground wire rubbing against the spinning drum was reattached with no new part needed.",
    "A stray screw or other debris caught in the drum path was removed, clearing a scratching sound.",
    "A loose heat duct or mounting bracket was rattling and just needed tightening.",
  ],
  checks: [
    "Clean the lint screen, then run the dryer empty for a minute and listen; that tells you whether the noise needs a load to happen.",
    "Check for a coin, button, or other small object caught in the drum seam or the lint trap opening.",
    "Make sure the dryer is level and that nothing is resting against the cabinet.",
    "If the noise showed up along with weak drying, check the outside vent hood too. If the air is weak, stop using the dryer until the vent is cleared: a blocked vent is a fire risk.",
  ],
  stop:
    "A loud metal-on-metal grinding, a burning smell, or scorch marks means stop, unplug it and call. The drum support and heater sit under the outer cabinet, and reaching them safely with the power fully disconnected is a technician's job.",
  },

  // ---- Kitchen (written from ticket packs, see DECISIONS.md 2026-09-23) ----
  "fridge-leaking": {
  tldr:
    "In our 2025 sample, when a leaking refrigerator needed parts, it was most often the ice maker or the water route that feeds it. Defrost parts, the water valve and the control board came next. A clogged drain can also leak, and clearing it may be the whole repair.",
  n: 50,
  repaired: 20,
  pace: 90,
  causes: [
    {
      name: "Ice maker assembly and its water route",
      share: 0.66,
      note: "Leaks here usually start as overflow or frost around the ice maker's fill tube or delivery chute, which then drips into the fridge or freezer below.",
    },
    {
      name: "Defrost system (evaporator cover, thermostat, sensor)",
      share: 0.31,
      note: "A defrost failure lets frost build up until it melts faster than the drain can carry it away.",
    },
    {
      name: "Water inlet valve",
      share: 0.28,
      note: "A valve that doesn't fully close lets water dribble in behind the walls of the fridge and freezer, which then finds its way out somewhere visible.",
    },
    {
      name: "Control board",
      share: 0.25,
      note: "The board tells the defrost heater and water valve when to run. When it misfires, water ends up someplace it shouldn't.",
    },
  ],
  notBroken: [
    "Debris in the drain at the back of the freezer. Clearing it stopped the leak.",
    "Some frost in the first week after delivery, with no fault found.",
    "A leak that never came back while we were there, with every connection we checked dry.",
  ],
  checks: [
    "Look at the floor before you step in. If water is near an outlet or a cord, stay out of it and switch the power off at the breaker. If you'd have to stand in water to reach the breaker, call your electric company instead.",
    "If the fridge has ice or water, find the small valve that feeds it, usually under the sink, behind the fridge or in the basement. Closing it is the fastest way to limit the damage.",
    "Open the freezer and look at the floor and the back wall behind the ice maker for ice buildup or standing water.",
    "Check that the fridge is sitting level. A tilt toward the front can make normal condensation pool and run out instead of draining away.",
    "Look under the fridge for water pooling near the front, which can point to a clogged drain rather than the ice maker.",
  ],
  stop:
    "If water is near an outlet or cord, stay out of it and switch the power off at the breaker, not at the plug. If you'd have to stand in water to reach the breaker, call your electric company instead. If the leak keeps coming back, close the water valve to the fridge and call. A cracked water line behind the fridge or a sealed-system leak both need a technician, and that side of the fridge is never a DIY repair.",
  },

  "fridge-noisy": {
  tldr:
    "When a noisy refrigerator needed parts in our 2025 sample, it was most often the ice maker's motor and gears, or a fan. Some clicks, hums and ticks are normal. A rattle that stops when you open the door is usually a fan.",
  n: 50,
  repaired: 20,
  pace: 100,
  causes: [
    {
      name: "Ice maker (motor, auger, gears)",
      share: 0.55,
      note: "Auger-style ice makers are a common source of knocking or grinding noise, especially when water from the fill tube splashes and refreezes where it shouldn't.",
    },
    {
      name: "Evaporator or condenser fan",
      share: 0.52,
      note: "A fan that's noisy, rattling or catching on ice usually comes before it fails outright. It's often the first sign that something nearby is icing up.",
    },
    {
      name: "Control board",
      share: 0.21,
      note: "Far less often the cause than people expect. We check the fan and ice maker circuits first.",
    },
  ],
  notBroken: [
    "The noise was coming from another apartment, not the fridge.",
    "Ticking as the cabinet warmed and cooled. That's normal.",
    "A thin line vibrating inside the fridge. Securing it made it quieter.",
  ],
  checks: [
    "Note when the noise happens: constantly, only during a defrost cycle, or only when the door is closed. That narrows things down a lot.",
    "Open the door while the noise is happening. If it stops, a fan is a likely source.",
    "Check that nothing (a box, a shelf, packaging) is touching the back wall of the freezer, which can rattle against a fan or coil.",
    "If it's a new delivery, some ticking is normal as the cabinet and lines settle. If the noise is loud or worries you, tell the store right away. Some give you only a short time to return a major appliance.",
  ],
  stop:
    "If the noise is a loud grinding, or you smell anything burning, unplug it, move your food, and call. Inside the cabinet are refrigerant lines and a compressor, and that side of the fridge is never a DIY repair.",
  },

  "ice-maker-not-working": {
  tldr:
    "Most ice makers that stop producing in our records need a part inside the ice maker itself: the motor, ejector arm or gears that make and drop the cubes. Slow or small ice, though, is often just weak water pressure or an old water filter, not a broken machine.",
  n: 50,
  repaired: 50,
  pace: 320,
  causes: [
    {
      name: "Ice maker head assembly (motor, mold, ejector arm)",
      share: 0.84,
      note: "This is the part that actually forms and ejects the cubes. It wears out or jams with age, especially on auger-style ice makers that push cubes through a chute.",
    },
    {
      name: "Water inlet valve",
      share: 0.32,
      note: "A weak or stuck valve means not enough water reaches the ice maker to fill it, which can look identical to a dead ice maker from the outside.",
    },
    {
      name: "Control board",
      share: 0.27,
      note: "The board tells the ice maker when to fill, freeze and dump. Reading it directly often clears a part the symptom seemed to blame.",
    },
    {
      name: "Ice tray, bucket or delivery chute",
      share: 0.22,
      note: "Even when the ice maker itself is fine, ice can jam or freeze together on its way to the bin, especially if it's been left full for a while.",
    },
  ],
  notBroken: [
    "Weak water pressure from the house. The ice maker itself was fine.",
    "A wire that a sliding drawer had pulled loose. We reconnected it and routed it out of the way.",
    "Mineral deposits inside the ice maker. Descaling and cleaning got it making ice again.",
  ],
  checks: [
    "Confirm the water line to the fridge is turned on, and check for a kink in the line behind it.",
    "Look for ice jammed in the chute, tray or bin. Switch the ice maker off first, and never use a knife or anything sharp to chip it.",
    "Check that nothing in the freezer is blocking the ice maker or crowding its airflow.",
    "If the ice maker has an on/off switch or arm, confirm it's actually turned on.",
    "Replace the water filter if it hasn't been changed recently. A clogged filter can starve the ice maker of water.",
  ],
  stop:
    "If you hear the motor running but nothing happens, or the ice is frozen into one solid block, stop trying to chip it out and call. Forcing it can crack the housing, and a technician can tell a jam from a failed motor.",
  },

  "dishwasher-wont-start": {
  tldr:
    "Check the breaker and any GFCI outlet first: a tripped one looks just like a dead dishwasher. In our 2025 sample, when a dishwasher that wouldn't start needed parts, it was usually the control board or the button panel.",
  n: 20,
  repaired: 20,
  pace: 60,
  causes: [
    {
      name: "Control board or user interface",
      share: 0.82,
      note: "This is the most common fix in our records. A stuck key or a board that isn't sending the start signal looks identical to total failure from the outside.",
    },
    {
      name: "Drain pump or motor",
      share: 0.42,
      note: "Sometimes what looks like 'won't start' is actually a cycle that starts, tries to drain first, and stalls there.",
    },
    {
      name: "Door latch or switch",
      share: 0.21,
      note: "The dishwasher won't start a cycle at all if it can't confirm the door is latched shut.",
    },
  ],
  notBroken: [
    "A broken power line inside the cabinet. The dishwasher had no power to start with.",
    "A machine stuck in its pump-out mode. Pressing Cancel reset it.",
  ],
  checks: [
    "Check the breaker and any GFCI outlet under the sink or nearby. Reset it once. If it trips again, leave it off: it's doing its job, and something needs a look.",
    "Make sure the door latches fully and look for anything blocking it from closing all the way.",
    "Look for a control lock icon lit on the panel, and check whether a delay-start option is set.",
    "Confirm the dishwasher is level. Set a level on the top rack's edge with the door open.",
    "If the breaker hasn't tripped, try a full power cycle: turn it off for a minute, then back on.",
  ],
  stop:
    "If the breaker keeps tripping, or you smell anything burning, stop and call. That points to a wiring or electrical fault, and resetting a breaker that keeps tripping is a fire risk, not a fix.",
  },

  "dishwasher-leaking": {
  tldr:
    "Check that the dishwasher is sitting level and that the door gasket is free of trapped food before assuming a part failed. When parts were needed in our 2025 sample, the door seal was the most common one, followed closely by the spray arm, dispenser or diverter.",
  n: 50,
  repaired: 20,
  pace: 80,
  causes: [
    {
      name: "Door gasket or seal",
      share: 0.65,
      note: "A torn, warped or dirty door seal lets water past the door edge during the wash, usually showing up as a puddle at the front.",
    },
    {
      name: "Spray arm, dispenser or diverter",
      share: 0.62,
      note: "A cracked spray arm or a stuck diverter can send water somewhere it isn't supposed to go.",
    },
    {
      name: "Sump or drain pump seal",
      share: 0.41,
      note: "The pump housing at the bottom of the tub is a common leak point once its seal wears.",
    },
    {
      name: "Water inlet valve",
      share: 0.14,
      note: "A valve that doesn't fully shut lets water trickle in between cycles until it overflows.",
    },
  ],
  notBroken: [
    "Debris on the door where it meets the seal. Keeping it clean stopped the leak.",
    "A dishwasher that wasn't sitting level.",
    "A problem with how it was installed, not with a part inside it.",
  ],
  checks: [
    "Look at the floor before you step in. If water is near an outlet or a cord, stay out of it and switch the power off at the breaker. If you'd have to stand in water to reach the breaker, call your electric company instead.",
    "Run a hand along the door gasket for trapped food or debris, and wipe it clean.",
    "Check that the dishwasher is level side to side and front to back.",
    "Look under the sink for a kinked, loose or disconnected water line or drain hose.",
    "Make sure the filter is fully seated after cleaning.",
    "Check the floor under and around the dishwasher right after a cycle to narrow down where the water is actually coming from.",
  ],
  stop:
    "If water is near an outlet or cord, stay out of it and switch the power off at the breaker. If you'd have to stand in water to reach the breaker, call your electric company instead. If the leak seems to come from inside the machine rather than around the door, stop running it, close the water valve under the sink, and call. A leaking dishwasher can also damage the cabinet and floor underneath it the longer it runs.",
  },

  "range-not-heating": {
  tldr:
    "Start with the basics: on electric ranges, check the breaker (it's a double one), and on gas ranges, confirm the burner cap and head are seated correctly after cleaning. Beyond that, the heating element led in our 2025 sample, followed by the burner switch and the control board.",
  n: 50,
  repaired: 50,
  pace: 140,
  causes: [
    {
      name: "Heating element (surface or bake)",
      share: 0.65,
      note: "Elements burn out with age on electric ranges. A visibly warped, blistered or split element is a clear sign, and a reason to stop using it.",
    },
    {
      name: "Burner or infinite switch",
      share: 0.48,
      note: "This is the dial-controlled switch that regulates how much power reaches an electric burner. A failed one can leave a burner stuck on high, low or off.",
    },
    {
      name: "Control board",
      share: 0.42,
      note: "The board reads which burner or oven function you selected and switches power to it. When it misreads, the burner or oven acts like it's dead.",
    },
    {
      name: "Temperature sensor or thermostat",
      share: 0.16,
      note: "This tells the oven how hot it actually is. A drifting sensor can make the oven run too hot or too cold without ever showing an error.",
    },
    {
      name: "Igniter or gas valve (gas ranges)",
      share: 0.09,
      note: "Gas parts are never a DIY repair. A weak igniter or a valve that won't fully open is the usual reason a burner clicks but won't light, or lights with a weak flame.",
    },
  ],
  notBroken: [
    "A range moved from natural gas to propane without being converted, so none of the burners would light.",
    "Two surface burners that had been wired backward. Correcting the wires fixed it.",
    "Heat that tested normal. The range was working as designed.",
  ],
  checks: [
    "On an electric range, check the breaker. It uses a double breaker, and if only one side trips, some burners or the oven can go dead while others still work. Reset it once. If it trips again, leave it off.",
    "On a gas range, smell first. If you smell gas, don't try to light it: get everyone out, then call 911 or the gas company from outside. If there's no smell, turn everything off, let it cool, and make sure the burner cap and head sit flat, especially after cleaning.",
    "Look for a control lock or child-lock setting active on the display.",
    "If the home changed between natural gas and propane, stop using the range until a technician confirms it was converted. The wrong setup can burn badly and make carbon monoxide.",
    "Check that oven racks and any drip pans aren't blocking a vent or sensor.",
  ],
  stop:
    "If you smell gas, don't try to light it, don't touch switches or the gas valve, and don't use a phone inside. Get everyone out, then call 911 or the gas company from outside. If an electric burner won't turn off, switch the range off at the breaker and leave it off. Never work on gas lines, valves or igniters yourself.",
  },

  "appliance-error-code": {
  tldr:
    "A code narrows down what to check, but it rarely names the exact part. In our 2025 sample, a code was cleared most often by a new control board, with the drain pump close behind and the water valve next. Unplugging the appliance can clear the code from the display without fixing what caused it, so a code that comes back after a reset still needs a look.",
  n: 50,
  repaired: 50,
  pace: 210,
  causes: [
    {
      name: "Control board",
      share: 0.58,
      note: "The board is what generates the code in the first place, so it's often the actual point of failure, not just the messenger.",
    },
    {
      name: "Drain pump",
      share: 0.49,
      note: "Drain and fill-related codes on washers and dishwashers point here more than anywhere else in our records.",
    },
    {
      name: "Water inlet valve",
      share: 0.23,
      note: "Fill and water-level codes often trace back to a valve that isn't opening or closing fully.",
    },
    {
      name: "Door lock or latch",
      share: 0.16,
      note: "Washers and dishwashers won't run a cycle if they can't confirm the door or lid is secured, and that shows up as its own code.",
    },
  ],
  notBroken: [
    "A washer drain code from a filter that was completely full. Clearing the filter cleared the problem.",
    "A lid-lock error after several cycles without opening the lid. A reset cleared it.",
    "A dryer sensor that had come unplugged. Reconnecting it was the repair.",
  ],
  checks: [
    "Write down the exact code before doing anything else, letters and numbers both. It's the single most useful thing you can hand a technician.",
    "Look up the code in your model's manual or on the manufacturer's site. Codes vary by brand, and the same letters can mean different things on different machines.",
    "Try a full power cycle: unplug or switch off the breaker for a minute, then restart. This often clears the code but not the fault behind it, so watch for it coming back.",
    "Check the obvious physical causes the code points to, like a door or lid not latching or a kinked hose or clogged filter, before assuming a part failed.",
  ],
  stop:
    "If the code returns right after a reset, or it's paired with a burning smell, water where it shouldn't be, or the appliance tripping a breaker, stop using it and call. Don't keep resetting and restarting an appliance that immediately throws the same code; that can run a bad part harder rather than fix it.",
  },

  // ---- TV and microwave (written from ticket packs, see DECISIONS.md 2026-09-23) ----
  // Batch: screens-microwaves
  // Paste these as properties into the FIELD_NOTES record in lib/field-notes.ts.

  "tv-no-power": {
  tldr:
    "In our records, when a TV that won't turn on needed parts, the power supply board and the main board were about equally likely culprits, with backlight or LED failures showing up less often. Before assuming the worst, plug the TV straight into a wall outlet, not a power strip, and rule out the outlet itself.",
  causes: [
    {
      name: "Power supply board",
      note: "This is the board that turns wall power into everything else the TV needs. When it fails, the set can look completely dead or blink a code on the standby light.",
    },
    {
      name: "Main board",
      note: "Handles the TV's processing and often the connection to the panel and inputs. A bad one can leave the set stuck on a logo or blinking with no picture at all.",
    },
    {
      name: "Backlight (LED strips)",
      note: "Sometimes the set actually powers on but the backlight never lights, which looks identical to no power from across the room.",
    },
  ],
  notBroken: [],
  checks: [
    "Unplug the TV from the wall for a full minute, then plug it directly into a wall outlet rather than a power strip or surge protector. That's only for this test. Put it back on the surge protector afterward.",
    "Test the outlet with another device, like a lamp or phone charger, to rule out a dead outlet or tripped breaker.",
    "If the standby light blinks rather than staying dark, count the blinks. That pattern often matches a code in the manual and can save a trip.",
    "If the set powers on partway (a logo, then goes dark), try a different HDMI cable and input before assuming it's the TV itself.",
  ],
  stop:
    "If there's no light at all even on a known-good outlet, or you notice any burning smell, stop there and unplug it. A TV's power supply can hold a charge after it's unplugged, so getting past the back cover isn't a homeowner job.",
  },

  "tv-sound-no-picture": {
  tldr:
    "If you can hear the TV but the screen stays black, check the backlight and picture settings first, since an energy-saving mode or a bumped setting can make it very dark. In our records, when the picture didn't come back on its own, it was usually the backlight or power supply, sometimes the main board or the panel itself.",
  causes: [
    {
      name: "Backlight or LED strips",
      note: "The most common finding when there's sound but no picture at all. The backlight is a separate circuit from the panel, so it can fail while everything else keeps working.",
    },
    {
      name: "Panel",
      note: "When the backlight and power supply test fine, the picture panel itself can be the fault, and it's often the most expensive part to replace.",
    },
    {
      name: "Main board",
      note: "Sometimes paired with a power supply issue on sets that combine the two onto one board.",
    },
  ],
  notBroken: [],
  checks: [
    "Check the backlight or picture setting, and turn off any energy-saving or ambient light mode that could be dimming the screen.",
    "In a dark room, hold a flashlight close to the screen. If you can faintly see a picture, that points to the backlight.",
    "Unplug the TV for a full minute, plug it straight into a wall outlet, and see whether the picture comes back with the sound.",
    "Try a different HDMI input and cable. Sound-only can sometimes trace to a bad video connection rather than the TV.",
  ],
  stop:
    "If the screen stays black after a fresh power cycle and a settings check, that's usually a backlight, power supply, main board or panel problem inside the TV, and it needs a technician to open the chassis.",
  },

  "tv-no-sound": {
  tldr:
    "Some no-sound calls in our records tested fine: the cable box, its cable or a weak signal was the likelier cause. When a repair was actually needed, it was usually the main board.",
  causes: [
    {
      name: "Main board",
      note: "Audio circuits typically live on the main board, so when sound fails but picture is fine, this is usually where it traces to.",
    },
    {
      name: "Power supply or panel",
      note: "Less common, but a power issue can mute sound intermittently before it ever affects the picture.",
    },
  ],
  notBroken: [
    "Sets that played sound the whole time in our shop. The cable box, its cable or a weak signal was the likelier cause.",
  ],
  checks: [
    "Check the volume and mute status, and try the TV's own remote rather than a universal one.",
    "If a soundbar or external speakers are connected, unplug them and test the TV's built-in speakers directly.",
    "Try another input, or an app on the TV itself. If the sound works there, look at the cable box or its cable, not the TV.",
    "Unplug the TV for a full minute and plug it straight into a wall outlet, then test the sound with the TV's own speakers before any soundbar.",
  ],
  stop:
    "If switching inputs, checking the volume, and testing without a soundbar doesn't bring sound back, that's usually a board-level issue inside the TV and needs a technician.",
  },

  "tv-lines-on-screen": {
  tldr:
    "Lines or bars across the screen usually point to the display panel in our records, sometimes along with the main board. No setting fixes a failing panel. A new panel can cost more than the TV is worth, so call with the model number and ask before you bring it in.",
  causes: [
    {
      name: "Panel",
      note: "By far the most common finding. Lines, jumping sections, or a shifting picture usually mean the panel or its ribbon connections have failed.",
    },
    {
      name: "Main board",
      note: "Occasionally replaced alongside the panel when the board driving it is also at fault.",
    },
  ],
  notBroken: [],
  checks: [
    "Unplug the TV for a full minute and plug it straight into a wall outlet. Note whether the lines are still there on the TV's own menu screen.",
    "Look for a software update in the settings menu; if the lines show up on the menu itself, an update is less likely to clear them.",
    "Try a different HDMI input and cable to rule out a bad video connection rather than the panel.",
    "Note whether the lines move, change color, or stay fixed in place. That detail is useful to tell a technician.",
  ],
  stop:
    "If the lines stay put or spread after a power cycle and a cable check, that's most likely the panel. Replacing it means opening the TV, which isn't a homeowner repair.",
  },

  "tv-half-dark": {
  tldr:
    "When one side of a screen looks dim, dark, or shows a shadow while the rest looks fine, our records point to failing backlight LED strips most often, with a full panel replacement needed less often. There's no setting that fixes uneven backlight failure.",
  causes: [
    {
      name: "Backlight (LED strips)",
      note: "Individual LED strips behind the screen can fail one at a time, which is why only part of the screen goes dim or dark while the rest stays normal.",
    },
    {
      name: "Panel",
      note: "When more than the backlight is affected, the panel itself sometimes needs replacing.",
    },
  ],
  notBroken: [],
  checks: [
    "Check the picture and energy-saving or ambient light settings, since some TVs dim automatically in certain modes.",
    "Unplug the TV for a full minute and plug it straight into a wall outlet, then check whether the same part of the screen stays dark.",
    "Check the settings menu for a software update before assuming the backlight has failed.",
    "Shine a flashlight close to the dark area. If you can faintly see a picture, that points to the backlight rather than the panel, which is useful to tell a technician.",
  ],
  stop:
    "If one side stays dark after a power cycle and a settings check, that's usually a backlight or panel problem inside the TV chassis, and it needs a technician to open it up.",
  },

  "tv-flickering": {
  tldr:
    "Flickering usually traces to the backlight or power supply in our records, with the panel itself needing replacement in some cases. A power cycle is worth trying first, since it's quick and safe.",
  causes: [
    {
      name: "Backlight or power supply",
      note: "These two circuits are closely linked, and a fault in one often causes the flicker while the other tests fine.",
    },
    {
      name: "Panel",
      note: "When the backlight and power supply check out, the panel itself can be the cause, especially if the flicker only happens in part of the screen.",
    },
  ],
  notBroken: [
    "Some sets never flickered in our shop, even after a long test.",
  ],
  checks: [
    "Unplug the TV for a full minute and plug it into a wall outlet rather than a power strip, then watch whether the flicker comes back.",
    "Look for a software update in the settings menu, and turn off any energy-saving or auto-brightness setting to see if the flicker stops.",
    "Try a different HDMI input and cable.",
    "Note whether the flicker happens on every input or just one, since that detail helps narrow down the cause.",
  ],
  stop:
    "If the flicker continues across every input after a power cycle, that's usually a hardware issue inside the TV and needs a technician.",
  },

  "tv-color-distorted": {
  tldr:
    "In our records, color problems (an overall tint, colors that shift, or a discolored picture) usually traced to failing backlight LED strips, with the display panel the next most common cause. There's no user setting that reliably fixes a hardware color shift.",
  causes: [
    {
      name: "Backlight (LED strips)",
      note: "The most common finding for an overall color cast or tint across the whole screen.",
    },
    {
      name: "Panel",
      note: "When the color shift is confined to part of the screen or shows lines along with the discoloration, the panel itself is more often the cause.",
    },
    {
      name: "Main board",
      note: "Less common, and usually only confirmed once the backlight and panel check out.",
    },
  ],
  notBroken: [
    "Burn-in: a faint image left behind by something that stayed on screen too long. That's wear, not a failed part.",
  ],
  checks: [
    "Check the picture mode and color or temperature settings for anything changed by accident.",
    "Try a different HDMI input and cable. A bad video connection can look like a color problem.",
    "Unplug the TV for a full minute and plug it straight into a wall outlet, then compare the colors on two different inputs.",
    "Check the settings menu for a software update, then reset the picture settings to their defaults.",
  ],
  stop:
    "If the color problem stays the same across every input and after a power cycle, that's usually the backlight or panel inside the TV, and it needs a technician. A fixed dot or shape that never changes may be burn-in or a panel fault. If the TV has a pixel or panel refresh in its menu, try it once. If the mark stays, the fix may be a new panel, and warranties often leave burn-in out.",
  },

  "tv-keeps-restarting": {
  tldr:
    "A TV that keeps shutting itself off usually points to the power supply or main board in our records, though a failing panel was suspected in a few cases too. A power cycle and a check of the outlet are worth trying before assuming the worst.",
  causes: [
    {
      name: "Power supply or main board",
      note: "These circuits control whether the set stays running, and a fault in either can cause it to restart or shut down on its own.",
    },
    {
      name: "Panel",
      note: "Suspected in a few records, usually once the power supply and main board tested fine.",
    },
  ],
  notBroken: [],
  checks: [
    "Unplug the TV for a full minute and plug it into a wall outlet rather than a power strip, then leave it on one input to see if it still restarts.",
    "Check for a software update in the settings menu, since some restart loops are tied to a stuck update.",
    "Test the outlet with another device to rule out a power issue that isn't the TV at all.",
    "Note how long it runs before restarting and whether it happens on every input. That detail helps narrow down the cause.",
  ],
  stop:
    "If it keeps restarting after a power cycle and a software update check, that's usually a hardware fault inside the TV and needs a technician.",
  },

  "microwave-no-power": {
  tldr:
    "Before assuming the worst, check the outlet, breaker, and GFCI (a tripped GFCI is a common cause: reset it once, and stop if it trips again), and make sure the door is closing and latching fully, since the door switches have to confirm that before the unit will run. In our records, when a commercial microwave that wouldn't turn on needed parts, it was usually more than one: a high-voltage part, a blown fuse, a door interlock switch or the control board, often replaced together.",
  causes: [
    {
      name: "High-voltage circuit (magnetron, capacitor, diode)",
      note: "When one of these fails, it can take out a fuse or interlock at the same time, which is why they're often replaced together.",
    },
    {
      name: "Fuse (line or high-voltage)",
      note: "A fuse usually blows to protect the unit when something else shorts, so a fresh fuse on its own doesn't always mean the problem is solved.",
    },
    {
      name: "Door interlock switches",
      note: "These confirm the door is fully closed before the unit is allowed to run. Worn or shorted interlocks are a common cause of a dead unit.",
    },
    {
      name: "Control board",
      note: "Often replaced alongside the high-voltage parts, but only after the fuse, interlocks and high-voltage circuit are tested, so a good board isn't swapped by mistake.",
    },
  ],
  notBroken: [
    "Some units ran normally every time we tested them in the shop, with no part needed.",
  ],
  checks: [
    "Check the outlet, breaker, and GFCI. Reset a tripped one once. If it trips again, leave the microwave unplugged.",
    "Make sure the door closes and latches fully. The door switches won't let the microwave run if they don't sense the door is completely shut. If the door is bent, warped or won't close firmly, don't use it.",
    "Look for anything blocking the door from closing all the way.",
    "Only try another outlet if it matches the plug and the rating on the microwave's label. Never use an adapter or an extension cord.",
  ],
  stop:
    "If the outlet and breaker check out and the door latches fine but the unit still won't turn on, stop there. The high-voltage capacitor can hold a lethal charge even after the microwave is unplugged, so nobody but a technician should open the cabinet.",
  },

  "microwave-not-heating": {
  tldr:
    "When a commercial microwave runs but won't heat, our records point to the magnetron itself as the single most common part replaced, often along with the high-voltage diode, capacitor, or transformer that feeds it. Worn door interlock switches came up often too, since they have to confirm the door is shut before the unit is allowed to heat.",
  causes: [
    {
      name: "Magnetron",
      note: "This is the tube that actually generates the microwaves. It wears out or burns out over time, and arcing often damages the parts around it too.",
    },
    {
      name: "Door interlock switches",
      note: "These have to confirm the door is closed before the high-voltage circuit is allowed to power up. A worn or shorted interlock can stop the unit from heating even though it still runs.",
    },
    {
      name: "High-voltage capacitor, diode, or transformer",
      note: "These step up and convert power for the magnetron. When one fails, it often takes the magnetron or a fuse with it.",
    },
    {
      name: "Fuse (line or high-voltage)",
      note: "Usually blows to protect the unit after another part shorts, so a fresh fuse alone doesn't always solve it.",
    },
  ],
  notBroken: [
    "Loose internal connections, a missing or clogged air filter, or grease built up in the cavity.",
    "Units that heated within their rated power when we measured them.",
  ],
  checks: [
    "Make sure the door closes and latches completely. The door interlock switches have to confirm this before the unit will heat. If the door is bent, warped or won't close firmly, don't use it.",
    "With the microwave unplugged, wipe down visible food splatter from inside the cavity and off the cover over the small vent opening (the waveguide cover). Buildup there is linked to several of the failures in our records.",
    "Check the outlet, breaker, and GFCI to rule out a power issue before assuming it's the microwave.",
    "Check that the turntable and its roller ring are seated correctly and turn freely, since a jammed turntable is easy to mistake for a heating problem.",
  ],
  stop:
    "If the display lights up, the fan runs, and the turntable turns but food still comes out cold after those checks, it's usually the magnetron, the high-voltage circuit or a door switch, and it needs a technician. The capacitor inside can hold a lethal charge even after the microwave is unplugged, so nobody but a technician should open the cabinet. If it ever runs with the door open, unplug it and don't use it again until it's repaired.",
  },

  "microwave-sparking": {
  tldr:
    "Sparking or arcing inside a microwave means stop using it right away. In our records, it was usually the magnetron or the antenna and waveguide cover arcing against grease and food buildup, sometimes along with a high-voltage part that failed at the same time.",
  causes: [
    {
      name: "Magnetron",
      note: "When it arcs or shorts, the damage often spreads to the antenna and waveguide area around it.",
    },
    {
      name: "Antenna (mode stirrer) and waveguide cover",
      note: "Grease and food buildup on this cover is a common trigger for arcing, which is why keeping it clean matters.",
    },
    {
      name: "High-voltage capacitor, diode, or transformer",
      note: "These can short and arc on their own, independent of the magnetron.",
    },
  ],
  notBroken: [
    "Burned-on food and grease, not a failed part. The unit ran normally once it was cleaned.",
  ],
  checks: [
    "Press stop and unplug it. If there's a fire inside, keep the door shut. If it doesn't go out, get everyone out and call 911. If metal, foil or a gold-rimmed dish was in there, take it out once everything is cool.",
    "If there's visible food splatter on the cavity walls or the cover over the small vent opening, wipe it down from inside the cavity once it's unplugged. Grease and food buildup there is a common trigger for arcing.",
    "Check the tray. If it's cracked or chipped, don't use it again, even if the sparking stops.",
    "If there was no metal inside, don't run it again just to see if the sparking has stopped.",
  ],
  stop:
    "Stop it right away and unplug it. If there's a fire inside, keep the door shut. If it doesn't go out, get everyone out and call 911. If metal, foil or a gold-rimmed dish was inside, that's a likely cause. If it sparks with only food in a microwave-safe dish, unplug it and call. Continuing to run a microwave that has arced risks a fire and can damage the magnetron beyond repair. Never open the cabinet: the high-voltage capacitor inside stays dangerous even after it's unplugged.",
  },

  "microwave-keypad-dead": {
  tldr:
    "When the buttons or touchpad stop responding, our records usually point to the control panel or touchpad, and sometimes to the main control board behind it.",
  causes: [
    {
      name: "Control panel or touchpad assembly",
      note: "By far the most common cause. The buttons and the small circuit board behind them wear out with heavy use.",
    },
    {
      name: "Main control board",
      note: "Less common, and usually only replaced once the panel itself tests fine.",
    },
  ],
  notBroken: [
    "Controls that worked differently from what the owner was used to. Nothing had failed.",
  ],
  checks: [
    "Check the outlet, breaker, and GFCI to rule out a power problem rather than a keypad problem.",
    "Make sure the door is closing and latching fully. Some units won't accept keypad input if they don't sense the door is shut. If the door is bent, warped or won't close firmly, don't use it.",
    "If the microwave is new to your kitchen, check the manual for how the touch controls work. Some need a longer press or a different order than an older unit.",
    "Try pressing one button firmly at a time rather than several in a row, in case a stuck or double-pressed key is confusing the input.",
  ],
  stop:
    "If the keypad still doesn't respond after a power check and a full door latch check, that's usually the control panel or the board behind it, and it needs a technician. Don't try to remove the control panel yourself. It sits right next to the high-voltage circuit, which stays dangerous even unplugged.",
  },

  "microwave-uneven-heating": {
  tldr:
    "Cold spots or a turntable that won't turn usually point to the turntable drive motor or its coupler in our records, not the heating circuit itself. A door interlock switch caused it less often.",
  causes: [
    {
      name: "Turntable drive motor or coupler",
      note: "This small motor and the plastic coupler that connects it to the turntable wear out with use. When it fails, the turntable stops turning and food heats unevenly because it isn't rotating through the microwaves.",
    },
    {
      name: "Door interlock switches",
      note: "Less often, a failing interlock affected both the turntable and the heating.",
    },
  ],
  notBroken: [
    "A turntable that seemed dead. On that model it can be switched off and on.",
  ],
  checks: [
    "If yours has a turntable, make sure it and its roller ring are seated correctly and turn freely by hand with the door open.",
    "Use microwave-safe containers only. Metal or foil can spark and start a fire.",
    "Check that the tray is centered and nothing is blocking it from turning.",
    "Until it's repaired, stir or turn the food and check it with a food thermometer in several places. Cold spots can leave food unsafe to serve.",
  ],
  stop:
    "If the turntable doesn't turn freely by hand, or it still won't turn with a clean roller ring and a properly seated tray, that's usually the drive motor or coupler, and it needs a technician.",
  },

  // ---- Audio (written from ticket packs, see DECISIONS.md 2026-09-23) ----
  "receiver-no-power": {
    tldr:
      "Check the speaker wiring before assuming the receiver has failed. A short or a stray strand of bare speaker wire can put a receiver into protect mode, and testing with the speakers disconnected helps tell wiring apart from a real fault. When it is the receiver itself, our records point most often to the power supply or the output stage, and parts for older or discontinued models aren't always available.",
    causes: [
      {
        name: "Power supply",
        note: "A failed capacitor or other supply-side fault is a common reason a unit won't power on, or powers on and immediately shuts back off. Swollen capacitors are sometimes visible, but confirming the fault takes bench testing.",
      },
      {
        name: "Output stage transistors or amplifier board",
        note: "When a unit trips into protect mode and stays there, our records often point to the output transistors or the amplifier board behind them. On older or discontinued models, that board isn't always available from the manufacturer, which can mean the unit isn't repairable.",
      },
      {
        name: "Loose connection or a cold solder joint",
        note: "Reseating a connector or resoldering a joint has fixed units that looked like a bigger failure. It's worth ruling out before assuming a part needs replacing.",
      },
    ],
    notBroken: [],
    checks: [
      "If it's a tube amp, skip this test. Running one without speakers can damage it. Otherwise, unplug the receiver and disconnect every speaker wire. Wait a full minute, then plug it in and try it with no speakers connected.",
      "With it unplugged again, look at each speaker wire for a stray strand of bare wire touching the wrong terminal or the cabinet.",
      "If it runs without speakers, switch it off and add them back one at a time, unplugging it before you touch each wire. If it trips again, the last speaker or cable is the suspect.",
      "Confirm the outlet is actually powered, and try a different outlet.",
    ],
    stop:
      "If it still won't power on with the speakers disconnected, or it powers on and shuts off again within a few seconds, stop there. The inside of a receiver carries mains voltage and capacitors that can hold a charge after it's unplugged, so that part is for a technician.",
  },

  "receiver-one-channel": {
    tldr:
      "Before assuming a channel has failed, unplug the receiver and swap the left and right speaker wires at the back. If the same speaker stays silent, it's that speaker or its wire. If the silence moves to the other speaker, it's the receiver or the source. In our records, some of these units played fine on both sides once they were on the bench. When a channel really is out, it's usually a blown fuse, a cracked solder joint, or a worn switch on that channel's circuit.",
    causes: [
      {
        name: "Blown fuse or cracked solder joint",
        note: "A fuse on one channel's output, sometimes paired with a solder joint cracked by heat and vibration, is one of the more repairable causes we see. Testing catches both.",
      },
      {
        name: "Speaker selector switch or volume control",
        note: "A worn switch or control on one channel's path can cut or weaken that side. On older units, the exact replacement part isn't always available.",
      },
      {
        name: "Failing capacitors",
        note: "Aging capacitors on one channel's board can make it drop out or sound distorted before it fails completely.",
      },
      {
        name: "Speaker wiring outside the receiver",
        note: "A short or a stray strand of bare speaker wire touching the wrong terminal can look exactly like a dead channel from the front of the unit.",
      },
    ],
    notBroken: [
      "Units that played clean from every speaker once they were on the bench.",
    ],
    checks: [
      "With the receiver unplugged, swap the left and right speaker wires at the back, then try again. If the same speaker is still silent, that speaker or its wire is at fault. If the other speaker goes silent instead, it's the receiver or the source.",
      "Check the balance control is centered and the speaker A/B or stereo/mono mode is set the way you expect.",
      "While it's unplugged, check each speaker wire for a loose strand touching the wrong terminal or the metal case.",
      "Try a different input source on the same channel to rule out the source itself.",
    ],
    stop:
      "If a cable swap and a settings check still point to the receiver itself, stop there. Finding which part failed means testing inside a chassis that can hold a dangerous charge even unplugged, so that part is for a technician.",
  },

  "receiver-intermittent-sound": {
    tldr:
      "Check every cable connection first, speaker wires and input cables both, since a loose connection is one of the most common causes of sound that cuts in and out. In our records, a number of these complaints never reproduced even after we ran the unit for a full day or more on the bench. When we do find something, it's usually a worn switch or control, a cold solder joint, or a failing capacitor on the amplifier board.",
    causes: [
      {
        name: "Worn switches or controls",
        note: "Volume, tuning and power switches wear internally and can make an intermittent connection before they fail completely. Cleaning or refurbishing them is often enough.",
      },
      {
        name: "Cold solder joint",
        note: "A joint that cracked from years of heat and vibration can cause a connection that comes and goes. Resoldering it is a common fix.",
      },
      {
        name: "Failing capacitor",
        note: "An aging capacitor on the amplifier or tuner board can cause static or dropouts, especially as the unit warms up.",
      },
      {
        name: "Worn disc or tape mechanism",
        note: "On units with a CD or tape transport, a worn mechanism can cause the audio to cut in and out during playback, separate from the amplifier circuit itself.",
      },
    ],
    notBroken: [
      "Units that ran for a day or more on the bench without a single dropout.",
    ],
    checks: [
      "With the unit unplugged, check every speaker wire and input cable, and reseat anything that isn't fully plugged in.",
      "Try a different input source and a different input jack to see if the problem follows the source or the receiver.",
      "Start with the volume low. Gently work the volume, tuning and power controls while listening. If the sound cuts with the movement, that points to the control itself.",
      "If a turntable is involved, check its ground wire is attached to the ground post, not left loose.",
    ],
    stop:
      "If the problem is inside the unit rather than the cables or controls, stop there. Testing capacitors and solder joints means opening the case, and the capacitors inside can hold a dangerous charge even after it's unplugged.",
  },

  "phono-hum": {
    tldr:
      "Hum or buzz from a phono setup is very often the ground: check that the turntable's ground wire is attached to the receiver, amp or preamp's ground post, not left loose. In the smaller number of phono repairs in our records, a failing capacitor was the most common part-level cause we found, usually in the preamp stage itself. If the grounding and cables check out, the phono preamp may need to be looked at.",
    causes: [
      {
        name: "Failing capacitors in the phono preamp",
        note: "A capacitor going bad in the preamp stage is the clearest part-level cause we've seen for a hum or buzz that shows up specifically in the phono input.",
      },
      {
        name: "Preamp or input circuit board",
        note: "In our records, a fault in the input or amplifier board itself has also turned up, though on older or less common models the part isn't always available.",
      },
      {
        name: "Impedance or cable mismatch",
        note: "A mismatch between the turntable's output and the preamp's input has been suspected as a contributor in at least one case, alongside worn or poorly shielded interconnect cables.",
      },
    ],
    notBroken: [],
    checks: [
      "Check that the turntable's ground wire is connected to the receiver, amp or preamp's ground post, not dangling loose.",
      "Match the input to the turntable. If it has its own built-in preamp switched on, use a line or aux input. If it doesn't, it needs the phono input.",
      "Switch everything off first, then reseat the RCA cables at both ends. A loose or corroded connection is a common source of hum.",
      "Try a different set of interconnect cables if you have them, to rule out a bad cable.",
    ],
    stop:
      "If the hum is still there with a solid ground connection and the right input selected, stop there. Testing the preamp board means opening the case, and parts inside can hold a charge even after it's unplugged.",
  },

  "amp-distortion": {
    tldr:
      "Distortion that only shows up above a certain volume, or crackling that comes and goes, often traces to a dirty or worn control rather than a bad part; several of these complaints in our records cleared up after cleaning the controls, or never reproduced on an extended test at all. When a part is involved, we most often find capacitors, a worn selector switch, or a cold solder joint.",
    causes: [
      {
        name: "Dirty or worn volume, tone or selector controls",
        note: "Cleaning the controls resolved more than one distortion complaint outright, with no part needed. A scratchy or noisy control is often the first sign.",
      },
      {
        name: "Failing capacitors",
        note: "Aging capacitors are a common cause of distortion and static, especially at higher volumes where the circuit is working harder.",
      },
      {
        name: "Cold solder joint",
        note: "A joint cracked by heat and vibration can cause distortion that comes and goes. Resoldering it is a common fix.",
      },
      {
        name: "Speaker selector switch",
        note: "A worn switch on the speaker output path can make a channel sound low or distorted before it fails completely.",
      },
    ],
    notBroken: [
      "Dirty controls. Cleaning them cleared up the sound.",
      "A unit that ran for two days straight with no distortion at all.",
    ],
    checks: [
      "With the amp switched off, turn the volume, tone and input controls through their whole range several times. Dirt and oxidation on the contacts is a common cause. Set the volume back to low before you switch it on. Don't spray anything inside.",
      "Try a different input source and a different set of cables to see if the distortion follows the source.",
      "With the amp unplugged, check the speaker wires for a loose strand touching anything it shouldn't.",
      "Note the volume level where the distortion starts, and turn it down. Playing distorted sound loud can damage the speakers.",
    ],
    stop:
      "If cleaning the controls and swapping sources and cables doesn't clear it up, stop there. The output stage is inside the case, and its capacitors can hold a dangerous charge even after it's unplugged.",
  },

  "turntable-speed": {
    tldr:
      "A turntable that runs fast, slow, or with wavering pitch is usually a belt, motor, or lubrication issue rather than anything wrong with the records or cartridge. In our records this was fixed with a speed adjustment or a cleaning and relubrication of the motor and drive mechanism at least as often as with a new part, though a stretched or worn belt is a common replacement on belt-drive models.",
    causes: [
      {
        name: "Worn or stretched drive belt",
        note: "On belt-drive turntables, a belt that's stretched, glazed or slipping is one of the most common reasons speed drifts or wavers.",
      },
      {
        name: "Dirty or dried motor and mechanism lubrication",
        note: "Old grease or dirt in the motor or drive mechanism can drag the platter down to the wrong speed. Cleaning and relubricating restores correct speed without replacing anything.",
      },
      {
        name: "Speed calibration drifted out of adjustment",
        note: "Both belt and idler-drive turntables have a speed adjustment that can drift with age or after servicing. Recalibrating it is often enough on its own.",
      },
    ],
    notBroken: [],
    checks: [
      "Check the belt is seated correctly on both the motor pulley and the platter, and isn't stretched, cracked or slipping.",
      "Confirm the speed selector is set correctly for the record you're playing.",
      "Make sure the turntable is level. An uneven turntable can affect how smoothly the platter turns.",
      "Check for anything, like dust or a dropped object, restricting the platter or sub-platter from turning freely.",
    ],
    stop:
      "If the belt looks fine and the settings are correct but the speed is still off, stop there. Adjusting the motor speed and servicing the drive mechanism is technician work.",
  },

  "turntable-skipping": {
    tldr:
      "Skipping or mistracking is most often the stylus or the tracking setup, not the record. In our records, a worn or missing stylus and a tonearm that wasn't cueing or setting down correctly were the most common causes we found, ahead of anything wrong with the motor or platter.",
    causes: [
      {
        name: "Worn, damaged or missing stylus",
        note: "A worn or damaged stylus is one of the most direct causes of skipping and mistracking. Replacing it is a common, straightforward fix.",
      },
      {
        name: "Tonearm cueing or drop mechanism",
        note: "When the tonearm doesn't cue up or set down correctly, it can skate across the record instead of tracking the groove. We've repaired this at the mechanism and switch level.",
      },
      {
        name: "Dirty or worn controls",
        note: "Dirty controls near the tonearm and cueing lever have shown up alongside tracking problems in our records, separate from the stylus itself.",
      },
    ],
    notBroken: [],
    checks: [
      "Check the stylus for visible wear, damage or dust buildup, and replace it if it's worn or the wrong one for your cartridge. A worn tip is hard to see, so if you don't know its age, have it checked before you play a record you care about.",
      "Check the tracking force is set to what the cartridge manufacturer recommends in the manual. Too light a tracking force is a common cause of skipping.",
      "Make sure the turntable is level. An unlevel platter can cause the tonearm to drift toward one side.",
      "Clean the record itself. Dust and debris in the groove can cause skipping that has nothing to do with the turntable.",
    ],
    stop:
      "If the stylus is in good shape, the tracking force is correct per the manual, and it still skips, stop there. Adjusting or repairing the tonearm mechanism itself is technician work.",
  },

  "turntable-wont-spin": {
    tldr:
      "A platter that won't turn at all is usually the belt or idler wheel, or dried-out lubrication in the motor and drive mechanism, rather than the motor itself failing outright. In our records, cleaning and relubricating the mechanism, alone or together with a new idler wheel, tire or belt, fixed most of these.",
    causes: [
      {
        name: "Worn idler wheel or tire",
        note: "On idler-drive turntables, a glazed or worn idler wheel is a common reason the platter won't turn, or slips instead of spinning.",
      },
      {
        name: "Dried-out lubrication in the motor or mechanism",
        note: "Old grease and dirt can bind the motor or drive train enough that the platter won't start turning. Cleaning and relubricating often solves it without a new part.",
      },
      {
        name: "Worn or broken drive belt",
        note: "On belt-drive models, a stretched, broken or gummy belt is a common reason the platter won't spin.",
      },
      {
        name: "Tonearm interlock or cue switch",
        note: "Some turntables won't run unless a tonearm switch is in the right position. A failed switch here can look exactly like a dead motor, and the part isn't always available on older units.",
      },
    ],
    notBroken: [],
    checks: [
      "Check the belt, if it has one, is seated on the motor pulley and platter, and isn't broken, stretched or slipped off.",
      "Turn the platter by hand with the power off. It should spin freely; heavy resistance points to a mechanism that needs cleaning, not a dead motor.",
      "Check the tonearm is fully seated in its rest, since some turntables won't start unless a cue or interlock switch is engaged.",
      "Confirm the power switch and speed selector are actually set to run.",
    ],
    stop:
      "If the platter still won't turn after checking the belt and the tonearm rest, stop there. Cleaning and relubricating the drive mechanism, or replacing an idler wheel or belt, is technician work.",
  },
};

export const fieldNoteFor = (slug: string): FieldNote | undefined => FIELD_NOTES[slug];
