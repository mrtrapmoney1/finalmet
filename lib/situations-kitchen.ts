import type { Situation } from "@/lib/situations";

/** Refrigerator, dishwasher and range. Rules are in lib/situations.ts. */

const KEEPS_TRIPPING =
  "Don't keep resetting it, don't move the plug to another outlet to get around it, and don't use an extension cord.";

const FRIDGE: readonly Situation[] = [
  {
    slug: "fridge-dead", item: "refrigerator", label: "Refrigerator is completely dead",
    aka: ["fridge won't turn on", "refrigerator has no power", "fridge died", "no lights in the fridge and not running", "freezer stopped working", "refrigerator stopped working", "not running at all"],
    answer: "Start with the power, and with the food. A closed fridge keeps food cold for about four hours.",
    checks: [
      "Check that the plug is tight in the outlet, then test that outlet with a lamp.",
      "Look at the breaker. If it tripped, reset it once.",
      "Look for a power, cooling-off or demo setting on the panel. Your manual shows where.",
    ],
    stop: "If the breaker trips again, leave it off. Throw out meat, milk, eggs and leftovers that have been above 40°F for two hours or more, or that you can't be sure about. Move the rest to a cooler with ice.",
    look: ["Power at the outlet and cord", "Control board", "Compressor start parts"],
    link: { label: "What food to keep and what to throw out (FDA)", href: "https://www.fda.gov/food/food-safety-during-emergencies/power-outages-key-tips-consumers-about-food-safety" },
  },
  {
    slug: "fridge-door", item: "refrigerator", label: "Refrigerator door won't close or seal",
    aka: ["door won't stay shut", "fridge door won't close", "gasket is torn", "seal is loose", "door pops open", "gap in the door", "door hinge broken", "door is sagging", "freezer door won't close", "doors not lined up"],
    answer: "A door that doesn't seal lets warm air in. That brings frost, and food that isn't cold enough.",
    checks: [
      "Look for a box, bin or drawer that keeps the door from closing.",
      "Wipe the gasket and the frame with warm, soapy water, then dry them. Sticky spots stop it from sealing.",
      "Check that the fridge isn't leaning forward.",
    ],
    stop: "Don't drive screws into the door or the cabinet. There can be wires and refrigerant lines behind the surface. If the hinge is broken or the door sags, stop opening it. It's heavy and can fall.",
    look: ["Door gasket", "Hinges and door closer", "Door alignment"],
  },
  {
    slug: "fridge-frost", item: "refrigerator", label: "Frost or ice keeps building up",
    aka: ["ice buildup in freezer", "frost in the freezer", "freezer icing up", "ice on the back wall", "freezer full of ice", "frosted over", "ice building up on the bottom", "coils are frozen"],
    answer: "On a frost-free model, frost means warm air is getting in, or the machine isn't clearing its own ice. A manual-defrost freezer builds some frost by design.",
    checks: [
      "Check that the doors close fully and nothing sticks out of a drawer.",
      "Make sure food isn't pushed against the vents.",
      "To clear it safely, move the food to a cooler, unplug the fridge, open the doors, and let the ice melt onto towels.",
    ],
    stop: "Never chip ice with a knife, and never use a heater or hair dryer on it. You can puncture a refrigerant line, and many newer fridges use a flammable refrigerant.",
    look: ["Defrost heater and sensor", "Door gasket", "Drain and fan"],
  },
  {
    slug: "fridge-too-cold", item: "refrigerator", label: "Food is freezing in the fridge",
    aka: ["fridge too cold", "freezing food", "vegetables are freezing", "milk is frozen", "crisper is freezing", "everything is frozen in the refrigerator", "refrigerator freezing everything"],
    answer: "It can be the setting, food sitting in the cold airflow, or a part that isn't shutting the cold off.",
    checks: [
      "Set the fridge to 37°F, then check it with a thermometer the next day. It should stay at 40°F or below.",
      "Move food away from the vents at the back.",
    ],
    stop: "Don't turn it so warm that the fridge goes above 40°F. Food safety comes first.",
    look: ["Temperature sensor", "Air damper", "Control board"],
  },
  {
    slug: "fridge-dispenser", item: "refrigerator", machine: "icewater", label: "Water or ice dispenser isn't working",
    aka: ["no water from the dispenser", "water dispenser not working", "water won't come out", "dispenser is slow", "dispenser drips", "ice won't come out", "won't dispense ice", "water only trickles", "dispenser keeps running", "crushed ice not working"],
    answer: "Start with the lock, the filter and the water supply. They stop a dispenser as completely as a broken part does.",
    checks: [
      "Look for a lock on the dispenser panel and turn it off.",
      "Check that the water valve feeding the fridge is fully open.",
      "Check that the filter is the right one, fully seated, and not overdue.",
    ],
    stop: "If the dispenser won't stop, look for water near a plug or outlet. If there is any, stay out of it. If you'd have to stand in water to reach the breaker, call your electric company. If not, switch the power off there, close the water valve to the fridge and call us.",
    look: ["Water valve", "Dispenser switch or door", "A frozen water line"],
  },
  {
    slug: "fridge-ice-overflow", item: "refrigerator", machine: "icewater", label: "Ice maker overfills or won't stop",
    aka: ["ice maker won't stop making ice", "ice everywhere", "ice maker overflowing", "too much ice", "ice maker leaking water into the bin", "ice maker keeps filling"],
    answer: "If water has reached a plug or an outlet, stay out of it. If you'd have to stand in water to reach the breaker, call your electric company. If not, switch the power off there. Once the power is off, close the water valve that feeds the fridge. If everything near the plug is dry, leave the fridge on, switch the ice maker off and close that valve.",
    stop: "Leave the water valve closed until the ice maker has been looked at, and don't switch the power back on while anything near the plug is wet.",
    look: ["Water valve", "Shutoff arm or ice sensor", "Ice maker"], off: true,
  },
  {
    slug: "fridge-ice-taste", item: "refrigerator", machine: "icewater", label: "Ice or water tastes or looks bad",
    aka: ["water tastes bad", "ice tastes bad", "ice smells", "black specks in the ice", "cloudy ice", "water smells", "water tastes like plastic"],
    answer: "An old filter, old ice or a new water line can all do this.",
    checks: [
      "Throw out the ice, wash the bin with warm, soapy water, and dry it.",
      "Replace the filter if it's due, then run water through it for as long as its instructions say.",
      "Taste the water at the kitchen tap. If it's the same there, it's the house water, not the fridge.",
    ],
    stop: "If it still looks or smells wrong, don't drink it until you know why.",
    look: ["Filter and housing", "Water line", "Ice bin and ice maker"],
  },
  {
    slug: "fridge-light", item: "refrigerator", label: "Refrigerator light is out",
    aka: ["light won't come on", "fridge light not working", "light stays on", "bulb burned out", "light flickers", "led light out in refrigerator"],
    answer: "It may only be a bulb. Many newer fridges have built-in LEDs that aren't meant to be changed by hand.",
    checks: [
      "Press the door switch in the frame by hand. If the light changes, the door may not be reaching it.",
      "If your manual says the bulb is yours to replace, unplug the fridge first and use only the type it lists.",
    ],
    stop: "If the light cover is melted or brown, unplug the fridge, move the food to a cooler and call. If a new bulb blows right away, leave it out and call.",
    look: ["LED or bulb socket", "Door switch", "Control board"],
  },
  {
    slug: "fridge-panel", item: "refrigerator", label: "Refrigerator display or buttons don't work",
    aka: ["control panel not working", "screen is blank", "buttons don't respond", "touch screen not working", "display flashing", "panel is locked", "settings change by themselves", "family hub screen black"],
    answer: "A locked panel looks the same as a dead one, so rule that out first.",
    checks: [
      "Look for a lock symbol, and hold that button for a few seconds.",
      "Unplug the fridge for one minute, then plug it back in. Keep the doors closed while you wait.",
    ],
    stop: "Check the food temperature with a thermometer while the display is wrong. A blank screen can't warn you.",
    look: ["Display or touch panel", "Wiring in the door hinge", "Control board"],
  },
  {
    slug: "fridge-beeping", item: "refrigerator", label: "Refrigerator keeps beeping",
    aka: ["alarm going off", "beeps constantly", "fridge beeping", "door alarm", "chiming", "keeps dinging", "high temp alarm"],
    answer: "Two common reasons a fridge beeps: a door isn't closed, or the inside is too warm.",
    checks: [
      "Open and firmly close every door and drawer.",
      "Put a thermometer in the fridge. If it's above 40°F, treat it as not cooling.",
      "Read the display for a code or a temperature warning, and write it down.",
    ],
    stop: "If it's a temperature alarm, take care of the food before anything else.",
    look: ["Door switches", "Temperature sensors", "Door gasket"],
  },
  {
    slug: "fridge-runs", item: "refrigerator", label: "Refrigerator never stops running",
    aka: ["runs constantly", "never shuts off", "runs all the time", "motor always running", "compressor won't shut off", "fridge runs nonstop"],
    answer: "Newer fridges run for long stretches, more so in hot weather. Running all day with warm food is different.",
    checks: [
      "Check that the doors seal and nothing holds them open.",
      "Unplug it and vacuum the coils you can reach behind the bottom grille or on the back.",
      "Check that air can move around the fridge.",
    ],
    stop: "If it runs nonstop and the food is getting warm, move food that is still at 40°F or below to a cooler, and call.",
    look: ["Condenser coils and fan", "Door gasket", "Temperature sensor"],
  },
  {
    slug: "fridge-breaker", item: "refrigerator", label: "Refrigerator trips the breaker",
    aka: ["trips the gfci", "breaker keeps tripping", "blows a fuse", "fridge trips breaker", "outlet keeps tripping"],
    answer: "A breaker that keeps tripping is protecting you. Leave it off, and move food that is still at 40°F or below to a cooler with ice or another fridge.",
    stop: KEEPS_TRIPPING, off: true,
    look: ["Power cord and outlet", "Defrost heater", "Compressor"],
  },
  {
    slug: "fridge-chemical", item: "refrigerator", label: "Chemical smell from the fridge",
    aka: ["chemical smell", "oily smell", "refrigerant leak", "freon leak", "smells like chemicals"],
    answer: "It could be leaking refrigerant, and many newer fridges use a kind that can burn. Don't touch the fridge, its plug or any switch near it. Keep flames away, open a window and leave the room. Don't use a fan. Call before you go near it again.",
    stop: "If someone feels dizzy or sick, get everyone out and call 911. Refrigerant work is never a home repair.",
    look: ["Sealed refrigerant system"],
  },
  {
    slug: "fridge-smell", item: "refrigerator", label: "Bad smell inside the fridge",
    aka: ["fridge stinks", "refrigerator smells bad", "odor in the freezer", "smells rotten in the refrigerator"],
    answer: "Food or a spill is more likely than a part.",
    checks: [
      "Take the food out, throw away anything spoiled, and wash the shelves and drawers with warm, soapy water.",
      "Check under the drawers and around the door gasket, where spills hide.",
      "Put a thermometer in it. If it's above 40°F, the smell may be food that got warm.",
    ],
    stop: "If the smell is hot or electrical, unplug it and call. If it smells of chemicals, don't touch the plug or any switch. Open a window and leave the room.",
    look: ["Drain and drain pan", "Fan", "Cooling"],
  },
  {
    slug: "fridge-broken-part", item: "refrigerator", label: "Fridge shelf, drawer or handle is broken",
    aka: ["broken drawer", "crisper drawer broken", "shelf cracked", "handle came off", "door bin broken", "drawer rail broken", "broken handle on fridge", "freezer drawer off track"],
    answer: "This often comes down to one part, ordered by model number. Look for the label inside the fridge, on a side wall.",
    stop: "Take out cracked glass shelves carefully, and don't stand anything heavy on them.",
    look: ["The broken part", "The rail or hinge that holds it"],
  },
];

const DISHWASHER: readonly Situation[] = [
  {
    slug: "dishwasher-not-drying", item: "dishwasher", label: "Dishes come out wet",
    aka: ["not drying dishes", "dishwasher doesn't dry", "dishes still wet", "won't dry", "dishwasher not drying"],
    answer: "Many newer dishwashers dry with leftover heat instead of a heating element, so rinse aid and settings matter.",
    checks: [
      "Fill the rinse aid.",
      "Turn on the heated dry or extra dry setting, if yours has one.",
      "Unload the bottom rack first. Plastic holds water even when everything works.",
    ],
    stop: "If the dishwasher still washes cold when the kitchen tap runs hot, call.",
    look: ["Heater", "Rinse aid dispenser", "Vent or drying fan"],
  },
  {
    slug: "dishwasher-noisy", item: "dishwasher", label: "Dishwasher is noisy",
    aka: ["dishwasher loud", "grinding noise", "squealing", "banging in the dishwasher", "humming noise", "dishwasher making noise", "rattling"],
    answer: "Some swishing and humming is normal. Grinding, squealing or a new loud noise isn't.",
    checks: [
      "Turn each spray arm by hand and check that it doesn't hit a dish.",
      "Switch the breaker off, lift out the filter, and look for glass, a pit or a bone. Don't reach in bare-handed.",
    ],
    stop: "If it grinds or screeches after that, stop running it.",
    look: ["Wash pump and motor", "Drain pump", "Spray arms"],
  },
  {
    slug: "dishwasher-stops", item: "dishwasher", label: "Dishwasher stops mid-cycle, or never ends",
    aka: ["stops in the middle", "shuts off during the cycle", "won't finish", "keeps stopping", "turns itself off", "dishwasher quits mid cycle", "stuck on one cycle", "keeps running", "won't stop running"],
    answer: "It may be a door that isn't latched, a leak sensor doing its job, or a part that lost power.",
    checks: [
      "Look at the floor under the front edge. If there's water, stay out of it. If you'd have to stand in water to reach the breaker, call your electric company. If not, switch the dishwasher off there. Once the power is off, close the valve under the sink and call.",
      "Close the door until it clicks, and check that nothing in the rack pushes on it.",
      "Switch it off at the breaker for one minute, then try again.",
    ],
    stop: "If it stops again, or water shows up later, leave it off at the breaker and call.",
    look: ["Door latch", "Leak sensor", "Control board"],
  },
  {
    slug: "dishwasher-rack", item: "dishwasher", label: "Dishwasher rack or wheel is broken",
    aka: ["rack broken", "wheels came off", "rack won't roll", "rusty rack", "tines broken", "top rack fell", "rack off the track", "upper rack won't stay up"],
    answer: "This often comes down to one part, ordered by model number. Look for the label on the edge of the door.",
    stop: "Stop using a rack that has lost its coating. The rust can cut hands and stain dishes.",
    look: ["Wheels and clips", "Rack or rail"],
  },
  {
    slug: "dishwasher-door", item: "dishwasher", label: "Dishwasher door won't latch or drops open",
    aka: ["door won't close", "door falls open", "door drops", "latch broken", "door spring broken", "hinge broken", "dishwasher door won't stay closed", "door won't lock"],
    answer: "A dishwasher won't run until the door latches. If the door drops fast, a spring or cable may have let go.",
    checks: [
      "Push the racks all the way in, and look for a utensil that blocks the door.",
      "Check that the soap door isn't hanging open into the rack.",
    ],
    stop: "If the door drops, keep hands and children away from it, and don't work on the springs yourself.",
    look: ["Door latch", "Hinges, springs and cables", "Alignment in the cabinet"],
  },
  {
    slug: "dishwasher-soap", item: "dishwasher", label: "Soap dispenser won't open or close",
    aka: ["soap not dispensing", "detergent door won't open", "pod still there after cycle", "soap dispenser broken", "dispenser won't close", "detergent left over", "soap door"],
    answer: "Something in the rack may be blocking it, or the latch may be worn.",
    checks: [
      "Move large plates and pans away from the front of the bottom rack.",
      "Dry the cup before you put a pod in. A wet pod can stick.",
      "Wipe old soap from the latch and the hinge.",
    ],
    stop: "Use only dishwasher detergent. Dish soap foams, and it can leak onto the floor.",
    look: ["Dispenser", "Control board", "Wiring in the door"],
  },
  {
    slug: "dishwasher-smell", item: "dishwasher", label: "Dishwasher smells bad",
    aka: ["dishwasher stinks", "bad odor", "smells like sewage", "smells rotten", "musty dishwasher"],
    answer: "Food in the filter is the first place to look.",
    checks: [
      "Switch it off at the breaker, lift out the filter and wash it with warm, soapy water. Don't feel underneath bare-handed: there can be broken glass.",
      "Wipe the door gasket and the bottom edge of the door.",
      "Check for water left in the bottom. If it stays there, treat it as a drain problem.",
    ],
    stop: "If the smell is hot, burnt or like plastic, switch it off at the breaker and leave it off.",
    look: ["Filter and sump", "Drain hose and high loop"],
  },
  {
    slug: "dishwasher-wont-fill", item: "dishwasher", label: "Dishwasher won't fill with water",
    aka: ["no water in the dishwasher", "not getting water", "won't fill", "runs dry", "fills slowly"],
    answer: "Check that water can reach it before you suspect a part.",
    checks: [
      "Check that the valve under the sink is fully open.",
      "Look for a kink in the supply line.",
      "Lift the float in the bottom of the tub, if yours has one. It should move up and down freely.",
    ],
    stop: "Don't loosen the water line yourself. It's under pressure while the valve is open.",
    look: ["Water inlet valve", "Float and switch", "Leak sensor"],
  },
  {
    slug: "dishwasher-panel", item: "dishwasher", label: "Dishwasher buttons or lights don't work",
    aka: ["panel not working", "buttons don't respond", "lights blinking", "display blank", "touch panel dead", "can't select a cycle", "control lock"],
    answer: "Rule out the control lock and a delay start before anything else.",
    checks: [
      "Look for a lock symbol, and hold that button for a few seconds.",
      "Switch the breaker off for one minute, then back on.",
    ],
    stop: "If the panel is warm or smells burnt, leave the breaker off.",
    look: ["Button panel", "Control board", "Wiring in the door"],
  },
  {
    slug: "dishwasher-breaker", item: "dishwasher", label: "Dishwasher trips the breaker",
    aka: ["trips the gfci", "dishwasher keeps tripping the breaker", "breaker trips when it runs", "dishwasher trips gfci outlet"],
    answer: "A breaker or GFCI that keeps tripping is protecting you. Leave it off and call.",
    stop: KEEPS_TRIPPING, off: true,
    look: ["Heater", "Pump and motor", "Wiring and connections"],
  },
];

const RANGE: readonly Situation[] = [
  {
    slug: "range-temperature", item: "range", label: "Oven temperature is off",
    aka: ["oven too hot", "oven runs cold", "temperature not accurate", "burns food", "undercooks food", "uneven baking", "takes forever to preheat", "won't get up to temperature", "oven not holding temperature", "oven won't stay hot"],
    answer: "Every oven swings up and down around its setting. What matters is the average, once it settles.",
    checks: [
      "With the oven off and cool, take out foil and extra pans. They block the heat.",
      "Put an oven thermometer in the middle. Wait 20 minutes after the preheat signal, then read it a few times.",
      "If it's off by a steady amount, look for a calibration setting in your manual.",
    ],
    stop: "If it keeps getting hotter and won't turn down, stop using it. Electric: switch it off at the breaker. Gas: turn the control to Off. If the flame stays lit, get everyone out and call the gas company or 911 from outside.",
    look: ["Temperature sensor", "Heating elements or igniter", "Control board"],
  },
  {
    slug: "range-stuck-on", item: "range", label: "Burner or oven won't turn off",
    aka: ["burner stuck on", "burner won't turn off", "burner stays on high", "burner only works on high", "burner too hot", "oven won't shut off", "stove won't turn off", "won't turn down", "turns on by itself"],
    answer: "Electric: switch the range off at the breaker and leave it off. Gas: turn the knob to Off. If the flame stays lit, get everyone out and call the gas company or 911 from outside.",
    stop: "Don't use any part of it until it's repaired. If something is on fire, get everyone out and call 911 from outside. If you can't reach the breaker safely, call 911.", off: true,
    look: ["Burner switch", "Control board", "Gas valve"],
  },
  {
    slug: "range-yellow-flame", item: "range", label: "Gas flame is yellow or uneven",
    aka: ["yellow flame", "orange flame", "flame is yellow", "flame is low", "uneven flame", "weak flame", "flame too high", "soot on pans", "burner flame small"],
    answer: "A healthy gas flame is mostly blue and steady. A yellow or orange one can mean the gas isn't burning cleanly, and that can make carbon monoxide. Turn it off.",
    stop: "If a carbon monoxide alarm sounds, or anyone has a headache or feels dizzy or sick, get everyone out and call 911.", off: true,
    look: ["Burner head and ports", "Air and gas adjustment", "Gas type the range is set for"],
    link: { label: "Carbon monoxide facts from CPSC", href: "https://www.cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet" },
  },
  {
    slug: "range-shuts-off", item: "range", label: "Range or oven shuts itself off",
    aka: ["oven turns itself off", "shuts off while baking", "oven stops heating", "burner goes out", "stove cuts out", "oven keeps shutting off"],
    answer: "Rule out a timer or an automatic shutoff first. Many ovens switch off after a set number of hours.",
    checks: [
      "Check for a cook-time or automatic-shutoff setting.",
      "Look at the clock. If it's flashing, the range lost power.",
    ],
    stop: "If a gas burner goes out, turn the knob off and don't relight it. If you smell gas, get everyone out, then call 911 or the gas company from outside.",
    look: ["Temperature sensor", "Control board", "Power connection"],
  },
  {
    slug: "range-gas-light", item: "range", label: "Gas burner clicks or won't light",
    aka: ["burner won't ignite", "igniter keeps clicking", "clicks but won't light", "no spark", "constant clicking", "gas burner won't light", "clicking won't stop", "takes a long time to light"],
    answer: "If you smell gas, don't try to light it. Get everyone out, then call 911 or the gas company from outside. If there's no smell, look for water after cleaning or a spill, or a burner cap that was set down wrong.",
    checks: [
      "With everything off and cool, check that the burner cap and head sit flat.",
      "Dry the burner parts completely after cleaning or a spill.",
      "Wait five minutes with the knob off, then try it once more. If it doesn't light within a few seconds, turn it off.",
    ],
    stop: "If you smell gas at any point, don't try again. Get everyone out, then call 911 or the gas company from outside.",
    look: ["Igniter and spark parts", "Burner head", "Gas valve"],
  },
  {
    slug: "range-cracked-top", item: "range", label: "Glass cooktop is cracked",
    aka: ["cracked cooktop", "glass top broke", "stove top shattered", "chipped cooktop", "broken glass top", "cracked glass stove"],
    answer: "Don't cook on it, not even on the burners that still work. Liquid can get through a crack to live parts.",
    stop: "Switch the range off at the breaker, and let the glass cool before you clean around it.", off: true,
    look: ["Glass top", "Burners and wiring underneath"],
  },
  {
    slug: "range-door", item: "range", label: "Oven door won't close, or its glass broke",
    aka: ["oven door won't close", "oven door broken", "hinge broken", "oven glass shattered", "oven door glass broke", "door fell off", "oven handle broken"],
    answer: "An oven that doesn't close leaks heat onto the controls and into the room.",
    checks: ["With the oven cool, check that a rack isn't pushed out against the door."],
    stop: "Don't use an oven with broken glass or a door that hangs. The hinges are under strong spring tension, so keep fingers out.",
    look: ["Hinges and springs", "Door glass", "Gasket"],
  },
  {
    slug: "range-locked", item: "range", label: "Oven door is locked",
    aka: ["oven door locked", "oven door won't open", "stuck after self clean", "won't unlock", "self cleaning won't work", "locked after cleaning cycle", "self clean stuck"],
    answer: "After self-clean, the door stays locked until the oven cools. That can take more than an hour.",
    checks: [
      "Wait until the oven is fully cool, then press Cancel or Clear.",
      "Switch the breaker off for one minute, then back on, and wait for the lock to move.",
    ],
    stop: "Don't force the door or pry the latch.",
    look: ["Door lock motor", "Temperature sensor", "Control board"],
  },
  {
    slug: "range-panel", item: "range", label: "Range display, buttons or knob don't work",
    aka: ["clock is blank", "buttons don't work", "touchpad not responding", "oven beeping", "display out", "knob broken", "control panel not working", "knob won't turn"],
    answer: "Look for a control lock first. If the display went blank, check the power.",
    checks: [
      "Look for a lock symbol, and hold that button for a few seconds.",
      "Switch the breaker off for one minute, then back on, once.",
    ],
    stop: "If you can't tell whether an electric burner is on, switch the range off at the breaker. On gas, turn every knob to Off and check for a flame.",
    look: ["Touch panel", "Control board", "Knob and switch"],
  },
  {
    slug: "range-fan", item: "range", label: "Oven fan is noisy or won't stop",
    aka: ["fan won't shut off", "loud fan", "oven making noise", "fan noise", "convection fan loud", "rattling fan", "humming oven"],
    answer: "On many ovens, a cooling fan keeps running for a while after you cook. That protects the controls.",
    checks: ["Let the oven cool for an hour, then listen again.", "Check that nothing blocks the vent."],
    stop: "If it grinds, or never stops once the oven is cold, call.",
    look: ["Cooling fan", "Convection fan", "Thermostat"],
  },
  {
    slug: "range-breaker", item: "range", label: "Range trips the breaker",
    aka: ["oven trips the breaker", "stove keeps tripping breaker", "breaker trips when baking", "element arcing", "element sparked"],
    answer: "A breaker that keeps tripping is protecting you. Leave it off and call.",
    stop: "Don't keep resetting it. If you saw a spark or an element split, leave the breaker off.", off: true,
    look: ["Heating elements", "Wiring", "Outlet and cord"],
  },
  {
    slug: "range-small-part", item: "range", label: "Oven light, drawer or rack problem",
    aka: ["oven light out", "drawer won't close", "drawer broken", "oven rack stuck", "warming drawer not working"],
    answer: "If the oven heats and shuts off normally, this can wait for a visit.",
    checks: ["For a light, switch the breaker off, let the oven cool, and use only a bulb rated for ovens."],
    stop: "Don't store paper, plastic or anything that burns in the drawer under an oven.",
    look: ["Bulb and socket", "Drawer slides", "Warming element"],
  },
];

export const KITCHEN_SITUATIONS: readonly Situation[] = [...FRIDGE, ...DISHWASHER, ...RANGE];
