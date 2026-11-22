// "Is this normal?" answers, rendered at /is-this-normal.
//
// Written from the ~220 tickets in our repair records where the technician found
// no fault, couldn't reproduce the problem, or explained normal behavior (see
// DECISIONS.md 2026-09-23 for the source and its privacy rules). Every entry
// must carry `notNormalIf`, so this page can never talk anyone out of a real
// fault. `seen` is honest frequency in our tickets, never an invented number.
// Same content rules as lib/field-notes.ts: no brands, prices, quotes or names.

export interface NormalQ {
  slug: string;
  appliance: "Washer" | "Dryer" | "Refrigerator" | "Dishwasher" | "Range & oven" | "Microwave" | "TV" | "Audio";
  question: string;
  answer: string;
  tryThis?: string;
  notNormalIf: string;
  seen: "often" | "a few times";
  symptom?: string;
}

export const NORMAL: NormalQ[] = [
  // ---- Washer ----
  {
    slug: "washer-water-and-cycle-length",
    appliance: "Washer",
    question: "Is it normal for my washer to use less water or run a longer cycle than my old machine?",
    answer:
      "Often, yes. Newer washers use sensors to add only as much water as a load needs and run a longer, gentler spin for a better rinse, so a load can look like it used less water and take longer than an old top loader did. If it still fills, agitates, and finishes on its own, it is usually working as designed rather than being broken.",
    tryThis:
      "Check which cycle and soil level you selected, since heavier settings use more water and time, and confirm your home's water supply valves are fully open.",
    notNormalIf:
      "the tub barely fills at all, filling never finishes, or the machine stops partway through the cycle and needs to be restarted.",
    seen: "a few times",
  },
  {
    slug: "washer-spin-start-noise",
    appliance: "Washer",
    question: "Is it normal for my washer to bang or thump right as it starts to spin?",
    answer:
      "Often, yes. Many washers make a brief thumping or banging sound as the drum first speeds up and the load settles into balance, and the noise usually stops once the spin gets going. A stacked washer and dryer can also carry vibration from one unit into the other, which can sound worse than it is.",
    tryThis:
      "Try a smaller or more evenly arranged load to see if the noise lessens, and make sure the machine sits level and firmly on the floor.",
    notNormalIf:
      "the noise continues through the whole spin, gets worse over time, or sounds like grinding metal rather than a brief thump.",
    seen: "a few times",
    symptom: "washer-noisy",
  },
  {
    slug: "washer-leaking-standpipe",
    appliance: "Washer",
    question: "Is it normal for water to show up on the floor around my washer?",
    answer:
      "It can be, and it is not always the washer's fault. In our records this has traced back to the home's drain standpipe being partially clogged and overflowing during the drain part of the cycle, rather than anything wrong inside the machine.",
    tryThis:
      "Check that the drain hose is not kinked and that the standpipe or drain it empties into is clear, and have a plumber look at slow household drains.",
    notNormalIf:
      "water is coming from under the machine itself, from a hose connection, or from the door or dispenser drawer during the cycle.",
    seen: "a few times",
    symptom: "washer-leaking",
  },

  // ---- Dryer ----
  {
    slug: "dryer-vent-restricted-drying",
    appliance: "Dryer",
    question: "Is it normal for my dryer to take more than one cycle to dry a load?",
    answer:
      "Often, yes, and the most common reason in our records is not the dryer itself but a partially blocked exhaust vent, a kinked vent hose, or a low heat or eco setting left on from a previous load. Once airflow is restored or the setting is adjusted, drying time usually goes back to normal.",
    tryThis:
      "Clean the lint filter before every load, check that the exhaust vent hood outside opens and closes freely, and check your heat level or eco setting against the size of the load.",
    notNormalIf:
      "the dryer runs a full cycle with no heat at all, shuts off on its own, or you smell burning.",
    seen: "often",
    symptom: "dryer-not-heating",
  },
  {
    slug: "dryer-new-install-power",
    appliance: "Dryer",
    question: "Is it normal for a newly installed dryer to not start or only buzz?",
    answer:
      "It can be, and in our records this has come down to the home's outlet or power cord rather than the dryer. Electric dryers need a properly matched 240 volt cord and outlet, and a mismatched or older-style plug will keep the dryer from starting correctly.",
    tryThis:
      "Confirm the dryer's power cord matches your outlet type and that an electrician or installer has verified the outlet is supplying the correct voltage.",
    notNormalIf: "the outlet and cord are both confirmed correct and the dryer still won't start.",
    seen: "a few times",
    symptom: "dryer-wont-start",
  },

  // ---- Refrigerator ----
  {
    slug: "fridge-warm-on-thermometer",
    appliance: "Refrigerator",
    question: "Is it normal for my fridge to read warmer on my own thermometer than I expect?",
    answer:
      "Often, yes. A thermometer sitting near the door, up front, or surrounded by open air reads warmer than the average temperature inside, because that spot swings the most every time the door opens. In our records, fridges that measured warm on a customer's own thermometer were usually within a normal range once measured correctly.",
    tryThis:
      "Take the reading from the middle of the fridge, away from the door and vents, ideally with a glass of water instead of open air, and let it settle for a few hours.",
    notNormalIf:
      "food is visibly spoiling, the fridge side stays above 40°F for more than two hours (the food-safety line), or the fridge feels warm throughout rather than just near the door.",
    seen: "a few times",
    symptom: "fridge-not-cooling",
  },
  {
    slug: "fridge-freezing-food-airflow",
    appliance: "Refrigerator",
    question: "Is it normal for food to freeze in my refrigerator or crisper drawers?",
    answer:
      "It can be. Cold air needs room to circulate, and food packed tightly against the back wall or vents sits directly in the coldest airflow and can freeze even though the rest of the compartment reads normal.",
    tryThis:
      "Leave a small gap between food and the back wall or vents, and keep produce inside its drawer rather than stacked on the shelf above it.",
    notNormalIf:
      "food freezes even with clear airflow and gaps left around it, or the whole compartment is running unusually cold.",
    seen: "a few times",
  },
  {
    slug: "fridge-normal-operating-noise",
    appliance: "Refrigerator",
    question: "Is it normal for my fridge to click, hum, or buzz sometimes?",
    answer:
      "Often, yes. The compressor, fans, and water valve all make brief sounds as they cycle on and off, and metal parts can also tick or pop slightly as they expand and contract with temperature changes. Many of the noise calls in our records turned out to be normal cycling sounds rather than a fault.",
    tryThis:
      "Note when the noise happens (right after the door closes, during ice or water dispensing, or at random times), since that can point to which normal part is making it.",
    notNormalIf:
      "the noise is a loud grinding, squealing, or banging that repeats constantly, or gets noticeably louder over time.",
    seen: "often",
    symptom: "fridge-noisy",
  },
  {
    slug: "fridge-ice-maker-slow-or-low",
    appliance: "Refrigerator",
    question: "Is it normal for my ice maker to seem slow or run low on ice?",
    answer:
      "Often, yes. Ice makers only produce ice at a fixed rate, so heavy use can outpace it, and a clogged, wrong, or non-factory water filter can restrict water flow enough to look like the ice maker itself is at fault. Low household water pressure can cause the same symptoms.",
    tryThis:
      "Check that you are using the correct filter for your model and that it is seated fully, and confirm your home's water pressure is adequate.",
    notNormalIf:
      "the ice maker makes no ice at all over more than a day or two with a good filter and normal water pressure, or you can hear it trying and failing to cycle.",
    seen: "often",
    symptom: "ice-maker-not-working",
  },
  {
    slug: "fridge-protective-film-looks-like-damage",
    appliance: "Refrigerator",
    question: "Is it normal for my new fridge's display or panel to have a strange bubble or film on it?",
    answer:
      "Often, yes. New appliances ship with a clear protective film over the display or control panel, and it can look like a bubble, scratch, or defect in the finish until it is peeled off. The same thing shows up on new dishwashers' control panels.",
    tryThis: "Look closely at the edge of the marked area for a peel tab or film edge before assuming it is damage.",
    notNormalIf:
      "the surface underneath is actually scratched, cracked, or discolored once the film is fully removed.",
    seen: "a few times",
  },

  // ---- Dishwasher ----
  {
    slug: "dishwasher-gfci-nuisance-trip",
    appliance: "Dishwasher",
    question: "Is it normal for my dishwasher to trip a GFCI outlet or breaker?",
    answer:
      "It can be. GFCI outlets and breakers are sensitive to small amounts of current leakage, and a dishwasher on a GFCI protected circuit can trip it even when the dishwasher itself is fine, especially right after it is first installed.",
    tryThis: "Reset the GFCI outlet or breaker and see if the dishwasher can run a full cycle without tripping it again.",
    notNormalIf:
      "it trips every single time you run it, also trips on a non GFCI circuit, or you notice any burning smell.",
    seen: "a few times",
    symptom: "dishwasher-wont-start",
  },
  {
    slug: "dishwasher-not-drying-without-rinse-aid",
    appliance: "Dishwasher",
    question: "Is it normal for my dishes to come out of the dishwasher wet?",
    answer:
      "Often, yes, if you are not using rinse aid. Rinse aid breaks the surface tension of water so it sheets off dishes instead of beading up, and without it, plastic items especially can come out visibly wet even when the heating element is working fine.",
    tryThis: "Fill the rinse aid dispenser and run a full cycle before judging drying performance again.",
    notNormalIf: "dishes still come out wet with rinse aid topped off and the heating element confirmed working.",
    seen: "a few times",
  },
  {
    slug: "dishwasher-slow-drain-hose-routing",
    appliance: "Dishwasher",
    question: "Is it normal for my dishwasher to drain slowly or leave some water in it?",
    answer:
      "It can be, and the cause is often the drain hose path rather than the dishwasher itself. A hose that loses its high loop, gets kinked, or runs through several tight bends on its way to the disposal can slow or block draining even when the pump is fine.",
    tryThis:
      "Check that the drain hose keeps a high loop before it reaches the disposal or drain, and clear any debris from the drain filter and garbage disposal.",
    notNormalIf: "the drain path is clear and properly looped and the dishwasher still won't drain.",
    seen: "a few times",
    symptom: "dishwasher-not-draining",
  },
  {
    slug: "dishwasher-normal-operating-sounds",
    appliance: "Dishwasher",
    question: "Is it normal for my dishwasher to make noise while it runs?",
    answer:
      "Often, yes. Water striking the spray arms and jets, and a drying fan that some models run partway through the cycle, both make sounds that can seem alarming but are part of normal operation.",
    tryThis:
      "Check that dishes and utensils are loaded so nothing sits close enough to the spray arms or side jets to be struck during the cycle.",
    notNormalIf:
      "the noise is a grinding, squealing, or loud banging that was not there before, or something visibly comes loose inside the tub.",
    seen: "a few times",
  },
  {
    slug: "dishwasher-water-around-base",
    appliance: "Dishwasher",
    question: "Is it normal for a little water to show up around the base of my dishwasher?",
    answer:
      "It can be. A door vent cover that was removed for cleaning and not fully reseated, or a dishwasher that isn't sitting level, can both let a small amount of water escape without anything inside the dishwasher being broken.",
    tryThis: "Make sure the door vent cover is fully seated and check that the dishwasher is level front to back and side to side.",
    notNormalIf: "water is pooling under the dishwasher every cycle, or you can see it coming from a hose or fitting.",
    seen: "a few times",
    symptom: "dishwasher-leaking",
  },

  // ---- Range & oven ----
  {
    slug: "range-new-oven-burn-in-smell",
    appliance: "Range & oven",
    question: "Is it normal for a new oven to smell like burning plastic or paint the first few times I use it?",
    answer:
      "Yes, this is common on a new range or oven. Manufacturing oils and coatings need to burn off the first several times it heats up, which can create a noticeable smell or light smoke along with some discoloration on the racks or oven floor.",
    tryThis:
      "Run the oven empty at a moderate temperature with the kitchen vented (open a window, run the range hood) until the smell clears, which is usually within the first few uses.",
    notNormalIf:
      "the smell persists well past the first several uses, smells like gas rather than burn in, or comes with visible flame or heavy smoke.",
    seen: "a few times",
  },
  {
    slug: "range-preheat-temperature-stabilize",
    appliance: "Range & oven",
    question: "Is it normal for food to bake unevenly or seem off temperature right after preheating?",
    answer:
      "It can be. The oven's temperature can overshoot and swing for several minutes right after it signals that preheating is done, so food put in immediately can bake differently than food put in once the oven has settled.",
    tryThis:
      "Wait about 10 to 15 minutes after the preheat signal before putting food in, and adjust cook times based on results rather than the recipe's estimate alone.",
    notNormalIf:
      "an independent oven thermometer shows the oven running well outside its set temperature, or food consistently comes out under or overdone even after waiting.",
    seen: "a few times",
  },
  {
    slug: "range-cooktop-slow-boil-cycling",
    appliance: "Range & oven",
    question: "Is it normal for my cooktop to seem slow to boil water or for a burner to cycle on and off?",
    answer:
      "It can be. Boil time ratings assume a flat-bottomed pan with a lid, so an uneven or curved pan bottom will boil noticeably slower. Induction and some radiant burners also cycle power on and off by design to hold a chosen heat level, especially with a pan smaller than the burner.",
    tryThis: "Use a flat, full sized pan with a lid, and match the pan size to the burner size, especially on an induction cooktop.",
    notNormalIf: "a burner does not heat at all, or shuts off completely rather than cycling.",
    seen: "a few times",
  },

  // ---- Microwave ----
  {
    slug: "microwave-hot-to-touch-and-fan-timing",
    appliance: "Microwave",
    question: "Is it normal for my microwave to feel hot to the touch, or for the fan not to run the whole time?",
    answer:
      "It can be. The magnetron and surrounding housing normally warm up during use, sometimes enough to feel warm or hot on the outside, and the cooling fan on many models only runs during part of the cycle rather than the entire time.",
    tryThis:
      "Confirm the microwave is still heating food fully and that any built in vent fan on an over the range model is not blocked.",
    notNormalIf: "you see sparking, smell burning, or the microwave stops heating food properly.",
    seen: "a few times",
    symptom: "microwave-not-heating",
  },
  {
    slug: "microwave-keypad-behavior-confusing",
    appliance: "Microwave",
    question: "Is it normal for my new microwave's buttons or keypad to work differently than my old one?",
    answer:
      "Often, yes. Newer control panels can need a longer press for some functions, or handle power level and clock settings differently than an older microwave, which can feel like the buttons aren't responding when they actually are.",
    tryThis:
      "Check the manual for how your model handles power level, clock setting, and any long press or secondary functions before assuming the keypad is broken.",
    notNormalIf: "specific buttons never respond no matter how you press them, or the display stays blank.",
    seen: "a few times",
    symptom: "microwave-keypad-dead",
  },
];
