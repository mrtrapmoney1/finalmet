import type { Situation } from "@/lib/situations";

/** Washer and dryer. Rules are in lib/situations.ts. */

const WASHER: readonly Situation[] = [
  {
    slug: "washer-wont-fill", item: "washer", label: "Washer won't fill or fills slowly",
    aka: ["no water coming in", "washer not getting water", "washer won't fill", "won't fill with water", "slow to fill", "takes forever to fill", "no cold water", "no hot water", "water is not hot"],
    answer: "Check the water getting to the washer first. A closed valve or a kinked hose stops it completely.",
    checks: [
      "Check that both water valves behind the washer are fully open. If a dryer is stacked on top, don't move the washer to reach them.",
      "Look for a kink in either hose.",
      "Run water at the nearest sink. If it's weak there too, it's the house supply.",
    ],
    stop: "Don't take the hoses off unless both valves are closed and the washer is unplugged.",
    look: ["Water inlet valve", "Inlet screens", "Water level sensor"],
  },
  {
    slug: "washer-overfills", item: "washer", label: "Washer keeps filling or overflows",
    aka: ["won't stop filling", "overflowing", "fills when it's off", "too much water", "washer overflows", "water keeps running", "fills by itself"],
    answer: "Look at the floor first. If water is near an outlet or a cord, stay out of it. If you'd have to stand in water to reach the breaker, call your electric company. If not, switch the power off there. Then close both water valves behind the washer. If you can't reach them without moving the washer or stepping in water, shut off the water to the house. Unplugging it may not stop the water.",
    stop: "Leave the water valves closed, and don't run the washer again until it has been looked at.", off: true,
    look: ["Water inlet valve", "Water level sensor", "Control board"],
  },
  {
    slug: "washer-locked", item: "washer", label: "Washer door or lid won't open",
    aka: ["door is locked", "lid lock stuck", "clothes locked inside", "door won't unlock", "lid won't unlock", "lid locked", "washer door stuck", "won't unlock"],
    answer: "The lock stays on while there's water, heat or motion inside. Give it time before you give it force.",
    checks: [
      "Wait ten minutes after the cycle ends, then try the door again.",
      "Run a Drain and Spin cycle.",
      "If you can see water behind the glass, leave the door shut and call. If not, unplug the washer for five minutes, then try the door.",
    ],
    stop: "Never pry it. Water behind the door can come out fast, and it may be hot.",
    look: ["Door or lid lock", "Drain pump", "Control board"],
  },
  {
    slug: "washer-stops", item: "washer", label: "Washer stops mid-cycle",
    aka: ["washer stops in the middle", "stops mid cycle", "shuts off during the cycle", "won't finish the cycle", "washer keeps pausing", "stuck on one cycle", "time keeps adding", "won't advance", "timer stuck", "won't complete a cycle", "takes too long to wash"],
    answer: "Washers pause when they can't drain, can't balance the load, or don't see the lid closed.",
    checks: [
      "Spread the load out, or take some out, and try a Drain and Spin cycle.",
      "Press the lid or door firmly closed.",
      "Check the drain hose behind the washer for a kink, if you can see it without moving a stacked pair.",
      "Write down any code on the display.",
    ],
    stop: "If it stops full of water, or trips the breaker, don't keep restarting it.",
    look: ["Drain pump and filter", "Lid lock", "Control board"],
  },
  {
    slug: "washer-wont-agitate", item: "washer", label: "Washer fills but won't wash",
    aka: ["won't agitate", "agitator not turning", "drum won't move", "tub won't turn", "hums but doesn't move", "fills but doesn't do anything", "washer not agitating"],
    answer: "It has power and water, so the question is what turns the drum.",
    checks: ["Close the lid firmly and listen for the lock to click.", "Take half the load out and try again."],
    stop: "If it hums, smells hot or trips the breaker, unplug it.",
    look: ["Lid lock", "Belt, clutch or drive parts", "Motor and its control"],
  },
  {
    slug: "washer-dispenser", item: "washer", label: "Detergent or softener isn't dispensing",
    aka: ["softener not dispensing", "detergent left in the drawer", "soap stays in the dispenser", "bleach dispenser not working", "drawer full of water", "won't use the softener"],
    answer: "Buildup is the first thing to rule out. Softener is thick, and it dries hard.",
    checks: [
      "Pull the drawer out, rinse it in warm water, and clear the small holes and siphon caps.",
      "Fill softener only to the line, and thin it if the bottle says you can.",
      "Check that the water valves are fully open. The drawer needs flow to empty.",
    ],
    stop: "Never mix bleach with vinegar, ammonia or another cleaner. The fumes are dangerous.",
    look: ["Dispenser and its valve", "Water pressure"],
  },
  {
    slug: "washer-smells", item: "washer", label: "Washer smells bad or has mold",
    aka: ["musty smell", "moldy gasket", "washer stinks", "mildew smell", "clothes smell after washing", "mold in the washer", "smells like sewer"],
    answer: "Think moisture and leftover soap first. Cleaning may be all it needs.",
    checks: [
      "Wipe the rubber door seal, including inside the fold, and dry it.",
      "Run the tub-clean cycle your manual describes.",
      "Use less detergent, and only the HE kind if your washer calls for it.",
      "Leave the door open a little between loads, unless children or pets can get in.",
    ],
    stop: "Never mix bleach with vinegar, ammonia or another cleaner. If the smell is hot or electrical, unplug the washer.",
    look: ["Drain hose and standpipe", "Drain filter", "Door seal"],
  },
  {
    slug: "washer-damages-clothes", item: "washer", label: "Clothes come out dirty, stained or torn",
    aka: ["washer rips clothes", "holes in clothes", "grease stains on clothes", "washer not cleaning", "lint on clothes", "detergent residue", "tears clothes", "rust stains", "clothes still dirty"],
    answer: "Look at the load and the soap first, then at the inside of the drum.",
    checks: [
      "With the washer unplugged and empty, look for a coin, wire or sharp edge in the drum. Use a flashlight, not your fingers.",
      "Try a smaller load with less detergent.",
    ],
    stop: "If you see oil or grease in the drum, or an edge that can cut, stop using it.",
    look: ["Drum and agitator", "Drive seals", "Water level"],
  },
  {
    slug: "washer-broken-part", item: "washer", label: "Washer lid, handle or knob is broken",
    aka: ["washer lid broken", "door handle broke", "knob fell off", "washer hinge broken", "button broken off", "washer glass cracked"],
    answer: "This often comes down to one part, ordered by model number. Look for the label inside the door or lid.",
    stop: "Don't run it with a cracked door glass, or with a lid that won't stay closed.",
    look: ["The broken part", "The lock or switch behind it"],
  },
  {
    slug: "washer-breaker", item: "washer", label: "Washer trips the breaker",
    aka: ["washer trips gfci", "breaker trips when it spins", "washer keeps tripping the breaker", "blows the fuse"],
    answer: "A breaker or GFCI that keeps tripping is protecting you. Leave it off and call.",
    stop: "Don't keep resetting it, don't move the plug to another outlet to get around it, and don't use an extension cord.", off: true,
    look: ["Motor and wiring", "Heater, if it has one", "Power cord and outlet"],
  },
];

const COMBO: readonly Situation[] = [
  {
    slug: "combo-not-drying", item: "washer", label: "Washer-dryer combo isn't drying well",
    aka: ["washer dryer combo not drying", "combo not drying", "all in one not drying", "combo takes forever to dry", "clothes damp in the combo", "combo dryer not heating"],
    answer: "Try the easy things first. Clothes from some ventless combos can feel a little damp until you shake them out.",
    checks: [
      "Don't overload it. Try drying about half a load.",
      "Clean the lint filter, if yours has one, and check the manual for how often.",
      "Check that both water taps are fully open and the drain hose isn't kinked.",
      "If yours has an outside vent, check that the air at the vent is strong. If it's weak, stop using it until the vent is cleared.",
    ],
    stop: "If you smell burning, or water is near an outlet or a cord, don't run it. Stay out of the water, and switch off the breaker only if you can stay dry.",
    look: ["Drain pump", "Control board", "Heating parts"],
    link: { label: "LG: long dry times on a combo", href: "https://www.lg.com/us/support/help-library/long-dry-time-washer-dryer-combo-unit--1337785583277" },
  },
];

const DRYER: readonly Situation[] = [
  {
    slug: "dryer-stops", item: "dryer", label: "Dryer stops mid-cycle",
    aka: ["shuts off after a few minutes", "dryer stops in the middle", "keeps shutting off", "stops early", "turns off by itself", "dryer won't stay running", "stops after ten minutes"],
    answer: "A dryer that stops early may be overheating, and a blocked vent is the first thing to rule out.",
    checks: [
      "Clean the lint screen.",
      "Check the vent hood outside while it runs. The flap should open and the air should be strong. If it's weak, stop here and have the vent cleared before you run the dryer again.",
      "Try a timed cycle instead of an automatic one. If that finishes, the moisture sensor or a small load may be the reason.",
    ],
    stop: "If the cabinet is very hot, or you smell burning, unplug it and don't run it again.",
    look: ["Vent and airflow", "Motor", "Thermostat and sensor"],
  },
  {
    slug: "dryer-drum", item: "dryer", label: "Dryer drum won't turn",
    aka: ["drum not spinning", "won't tumble", "not tumbling", "hums but doesn't turn", "belt broke", "motor runs but drum doesn't", "dryer won't spin", "drum stuck"],
    answer: "Stop running it. Heat on clothes that aren't moving can scorch them. Tell us whether the motor hums.",
    stop: "Don't keep pressing Start. If it hums or smells hot, unplug it.", off: true,
    look: ["Belt and idler", "Motor", "Drum rollers"],
  },
  {
    slug: "dryer-damp", item: "dryer", label: "Clothes come out damp or take too long",
    aka: ["takes too long to dry", "dryer not drying", "clothes still damp", "takes two cycles", "not drying all the way", "have to run it twice", "takes multiple cycles", "dryer takes forever"],
    answer: "Think airflow first. A blocked vent makes a dryer slow, and it's also a fire risk.",
    checks: [
      "Clean the lint screen before or after every load.",
      "Check the vent hood outside while the dryer runs. You should feel strong, warm air.",
      "Check for a low-heat or eco setting, and try a normal-size load.",
    ],
    stop: "If the airflow outside is weak, have the vent cleaned before you keep using the dryer.",
    look: ["Vent and ducting", "Heating element", "Moisture sensor"],
  },
  {
    slug: "dryer-too-hot", item: "dryer", label: "Dryer gets too hot",
    aka: ["dryer overheating", "clothes too hot", "scorching clothes", "dryer burns clothes", "very hot to touch", "overheats"],
    answer: "Stop using it and unplug it. Too much heat with lint nearby is a fire risk.",
    stop: "Don't run it again until the vent and the safety parts have been checked.", off: true,
    look: ["Vent and airflow", "Thermostats and thermal fuse", "Heating element"],
    link: { label: "Overheated dryers and fire (CPSC)", href: "https://www.cpsc.gov/s3fs-public/5022.pdf" },
  },
  {
    slug: "dryer-wont-stop", item: "dryer", label: "Dryer won't stop running",
    aka: ["dryer won't shut off", "keeps running", "runs with the door open", "won't turn off", "timer doesn't move", "never ends the cycle"],
    answer: "Open the door to stop the drum. Then unplug the dryer or switch it off at the breaker, and leave it off.",
    stop: "Never leave a dryer running when you're out or asleep, least of all this one.", off: true,
    look: ["Door switch", "Timer or control board", "Moisture sensor"],
  },
  {
    slug: "dryer-door", item: "dryer", label: "Dryer door won't stay closed",
    aka: ["door won't latch", "door pops open", "dryer door won't close", "latch broken", "door catch broken", "door keeps opening"],
    answer: "The dryer won't run without a closed door, so this can look like a dead machine.",
    checks: [
      "Look for lint or a bent catch where the door meets the frame.",
      "Check that nothing in the drum pushes the door.",
    ],
    stop: "Don't tape the door shut or hold the switch down to make it run.",
    look: ["Latch and strike", "Hinge", "Door switch"],
  },
  {
    slug: "dryer-marks", item: "dryer", label: "Dryer marks or tears clothes",
    aka: ["black marks on clothes", "leaves marks", "snags clothes", "tears clothes in the dryer", "stains from the dryer", "clothes getting caught"],
    answer: "Something in the drum may be touching the clothes: a melted item, a gap in the seal, or a loose part.",
    checks: ["With the dryer off and cool, look around the drum with a flashlight for crayon, gum, a screw or a gap at the edge."],
    stop: "Don't use a flammable cleaner in the drum. If fabric is getting pulled into a gap, stop using it.",
    look: ["Drum seals", "Drum glides and rollers", "Baffles"],
  },
  {
    slug: "dryer-controls", item: "dryer", label: "Dryer knob, buttons or light don't work",
    aka: ["knob broken", "panel is blank", "buttons don't work", "dryer light out", "display not working", "start knob broken", "handle broken"],
    answer: "If the dryer still starts and stops normally, this can wait for a visit.",
    checks: [
      "Look for a control lock, and hold that button for a few seconds.",
      "Unplug it for one minute, then try again.",
    ],
    stop: "If you can't turn the dryer off with its own controls, unplug it and don't use it.",
    look: ["Knob or button panel", "Control board", "Light and door switch"],
  },
  {
    slug: "dryer-breaker", item: "dryer", label: "Dryer trips the breaker",
    aka: ["dryer keeps tripping the breaker", "breaker trips when dryer heats", "blows the fuse", "dryer trips breaker"],
    answer: "A breaker that keeps tripping is protecting you. Leave it off and call.",
    stop: "Don't keep resetting it. If the plug or outlet is brown, melted or warm, that needs an electrician.", off: true,
    look: ["Heating element", "Motor", "Power cord and outlet"],
  },
];

const ANY_APPLIANCE: readonly Situation[] = [
  {
    slug: "appliance-recall", item: null, label: "Appliance is under a recall",
    aka: ["recall", "washer recall", "is there a recall", "got a recall letter", "recall notice", "recalled appliance", "safety recall"],
    answer: "Go to the manufacturer first. A recall usually comes with a remedy from them, such as a repair, a part or a refund, so don't pay anyone before you ask. Have the model and serial number ready.",
    stop: "If the notice says to stop using it, stop now, even if it seems to work fine.",
    look: ["The model and serial number against the recall", "What the manufacturer has approved"],
    link: { label: "Search recalls at CPSC.gov", href: "https://www.cpsc.gov/Recalls" },
  },
];

export const LAUNDRY_SITUATIONS: readonly Situation[] = [...WASHER, ...COMBO, ...DRYER, ...ANY_APPLIANCE];
