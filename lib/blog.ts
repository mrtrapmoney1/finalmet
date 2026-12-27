// Blog posts (/blog and /blog/[slug]).
//
// RULES:
//  - Short: about 200-300 words. One question per post.
//  - Every outside fact links, in the sentence, to the page it came from. Read
//    that page before you write or change the sentence, then update `checked`.
//    Prefer an official source: a government agency or the company itself.
//  - Links use [words in the sentence](/path) or [words](https://...). Link the
//    words that say what the page is about, never "click here".
//  - Never tell a reader to open a machine, move a gas appliance, or defeat a
//    safety part. No dollar figures, no brand rankings, no promises on coverage.
//  - No writer's name and no publish date we can't stand behind: the byline is
//    the shop, and `checked` is the day the sources were read.
//
// lib/content-rules.ts checks the syntax and wording, and tools/check-output.mjs
// fails the build if an internal link has no page or no matching #anchor.

import type { ImageName } from "@/lib/images";

export type BlogBlock = { p: string } | { h: string } | { list: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  /** One or two plain sentences: the index, the page's opening line and the search snippet. */
  dek: string;
  photo: ImageName;
  /** Preselects "Start my repair" (a REPAIR_ITEMS slug), when the post is about one machine. */
  item?: string;
  blocks: BlogBlock[];
  /** Date the outside sources were last read (YYYY-MM-DD). */
  checked: string;
  /** The day it went live (YYYY-MM-DD). Leave it out only on the launch-day posts. */
  published?: string;
}

/** The day the first posts went live. A later post sets its own `published`. */
export const FIRST_PUBLISHED = "2026-12-24";

/** The publish date Google and the reader see, so it has to be true. */
export const publishedOn = (post: BlogPost): string => post.published ?? FIRST_PUBLISHED;

const CHECKED = "2026-12-24";

export const POSTS: readonly BlogPost[] = [
  {
    slug: "who-pays-for-an-appliance-repair",
    title: "Who pays for the repair? Check five places first",
    dek: "A broken appliance doesn't always mean the whole bill is yours. Here is where to look before you approve a repair.",
    photo: "storefront",
    checked: CHECKED,
    blocks: [
      { p: "Some coverage has deadlines, and some plans won't pay for work they didn't approve. So look before you book, in this order." },
      {
        list: [
          "The manufacturer. If the machine is still under warranty, start there. Our [brand pages](/brands) show how each claim works. On a fridge, ask about the [sealed system](/glossary#sealed-system) even if the main warranty has ended.",
          "The store. Plans are sold under many names, and [where you bought it](/bought-at) often tells you who to call.",
          "Your [home warranty](/home-warranty). The company usually has to approve the repair before work starts, and it may charge its own service fee.",
          "Your credit card. Some cards add to the maker's warranty. One [2021 Visa Infinite benefit guide](https://usa.visa.com/content/dam/VCOM/regional/na/us/pay-with-visa/documents/extended-warranty-infinite.pdf) adds a year to eligible warranties of three years or less, but it wants to hear within 60 days of the failure and leaves out hard-wired or hard-plumbed items. Your card's own terms decide.",
          "Your home insurance. The Nebraska Department of Insurance lists [equipment breakdown](https://doi.nebraska.gov/sites/default/files/doc/Homeowners%20Insurance%20Guide.pdf) as a separate add-on for appliances. It also warns that small claims can cost more in the long run, so ask about the deductible first.",
        ],
      },
      { h: "Nothing covers it" },
      { p: "Then the repair is yours to pay. Ask about the [diagnostic fee](/glossary#diagnostic-fee) when you book. Ours counts toward the repair if you go ahead. You should also see a [written estimate](/glossary#written-estimate) before any repair starts. We take out-of-pocket repairs as well as warranty work. Compare the estimate with the price of a new machine, then decide." },
      { h: "A plan for next time" },
      { p: "We think it usually helps to have a warranty before something breaks. Most home warranty companies [have a 30-day waiting period](https://www.thisoldhouse.com/home-finances/what-to-ask-when-buying-a-home-warranty), and they won't cover a breakdown during it. A plan isn't right for everyone. For extended warranties and service contracts, the Federal Trade Commission says [putting money aside in savings](https://consumer.ftc.gov/articles/extended-warranties-and-service-contracts) may be the better option. We repair under many plans, but we don't sell them." },
    ],
  },
  {
    slug: "all-in-one-washer-dryer-questions",
    title: "Buying an all-in-one washer-dryer? Ask these first",
    dek: "One machine that washes and dries saves space and a step. Check the vent, the filters and the backup plan before you buy.",
    photo: "washer",
    item: "washer",
    checked: "2026-12-26",
    published: "2026-12-27",
    blocks: [
      { p: "An all-in-one, or combo, washes and dries in the same drum, so nobody has to move the load. ENERGY STAR says these units can [wash and dry one load in 1.5 to 2 hours](https://www.energystar.gov/products/holiday/laundry). Big loads can take far longer: Samsung lists [4.5 to 5.5 hours of drying](https://www.samsung.com/us/support/troubleshoot/TSG10006774/) for the heaviest loads in its ventless Bespoke combo." },
      { h: "Does it need a vent?" },
      { p: "Many don't. A heat pump dryer [reuses its air instead of blowing it outside](https://www.energystar.gov/products/clothes_dryers/heat-pump-dryer), but the water it takes out still has to drain somewhere. Other combos are vented, and Samsung tells owners of its vented model to [clean a blocked vent](https://www.samsung.com/us/support/troubleshoot/TSG10006774/). Read the installation guide for the exact model." },
      { h: "Will the clothes feel dry?" },
      { p: "They may not at first. GE says its combo dries at low heat in a sealed drum, so clothes [can feel a little damp until you shake them out](https://products.geappliances.com/appliance/gea-support-search-content?contentId=000063781)." },
      { h: "How often will you clean the filter?" },
      { p: "It depends on the machine. Samsung says to clean the lint filter on its Bespoke combo [after each dry cycle](https://www.samsung.com/us/support/answer/ANS10003206/). GE says [at least every fifth dry cycle](https://products.geappliances.com/appliance/gea-support-search-content?contentId=000063794) for its UltraFast Combo." },
      { h: "What happens when it breaks?" },
      { p: "With two machines, a dead dryer still leaves you a washer. With one, a single fault can stop both jobs. Before you buy, read how long the warranty covers parts and labor, and ask who does the repairs near you. If it has a heat pump, ask how long its sealed refrigerant parts are covered." },
      { p: "Already own one that's acting up? Start with the safe checks for [combo and stacked laundry](/appliance/washer-dryer-combo-repair), then see [who might pay for the repair](/blog/who-pays-for-an-appliance-repair)." },
    ],
  },
  {
    slug: "dryer-takes-two-cycles",
    title: "Dryer needs two cycles? Check the vent first",
    dek: "Damp clothes after a full cycle can mean a blocked vent, and a blocked vent is a fire risk.",
    photo: "washer",
    item: "dryer",
    checked: CHECKED,
    blocks: [
      { p: "When a normal load comes out damp, start with the air. The Consumer Product Safety Commission says clothes that are still damp after a typical cycle [may be a sign of a blocked lint screen or exhaust duct](https://www.cpsc.gov/s3fs-public/5022.pdf)." },
      { p: "The commission says [lint can block the air, let heat build up and start a fire](https://www.cpsc.gov/s3fs-public/5022.pdf). The U.S. Fire Administration says [failure to clean](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/appliance-and-electrical/) was the leading factor in home dryer fires from 2018 to 2020." },
      { p: "If you smell burning, unplug the dryer and don't run it for these checks. If you see smoke or flames, or you smell gas, get everyone out and call 911 from outside." },
      { h: "Four checks" },
      {
        list: [
          "Clean the lint screen before or after every load.",
          "Go outside while the dryer runs. The vent flap should open, and the air should be strong and warm.",
          "If the dryer is stacked on the washer, or they're one tall unit, skip this check: it can tip. Otherwise, turn the dryer off and look behind it for a crushed or loose duct. Before you move an electric dryer, unplug it or switch it off at the breaker. Leave a gas dryer where it is, because moving it can damage the gas line.",
          "Look at the duct. The commission recommends [rigid or semi-rigid metal](https://www.cpsc.gov/s3fs-public/5022.pdf). Plastic and foil trap lint and kink more easily.",
        ],
      },
      { p: "Weak air outside means stop using the dryer until the vent is cleared. On a gas dryer, a blocked vent can also let [carbon monoxide](https://www.epa.gov/indoor-air-quality-iaq/protect-your-family-and-yourself-carbon-monoxide-poisoning) into the house. If a carbon monoxide alarm sounds, [get outside and call 911](https://www.cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet)." },
      { h: "When it is the dryer" },
      { p: "If the air is strong and the clothes are still damp, check for a low-heat or eco setting. Then see [why a dryer won't heat](/fix/dryer-not-heating). A blocked vent is a common reason the thermal fuse, a safety cutoff, blows, so a new fuse without a clear vent can fail again. For anything else, see [dryer repair](/appliance/dryer-repair)." },
    ],
  },
  {
    slug: "fridge-stopped-save-the-food",
    title: "Fridge stopped? Look after the food first",
    dek: "What to keep, what to throw out, and what to look at before you call about the fridge.",
    photo: "kitchen",
    item: "refrigerator",
    checked: CHECKED,
    blocks: [
      { p: "Keep the doors shut. When the power goes out, an unopened refrigerator [stays cold for about four hours](https://www.fda.gov/food/food-safety-during-emergencies/power-outages-key-tips-consumers-about-food-safety), the Food and Drug Administration says. A full freezer holds for [about 48 hours, or 24 if it is half full](https://www.fda.gov/food/buy-store-serve-safe-food/food-and-water-safety-during-power-outages-and-floods)." },
      { p: "A fridge that fails on its own is harder to judge, because you rarely know when it began to warm. Go by a thermometer, not the clock." },
      { h: "Keep it or throw it out" },
      {
        list: [
          "Throw out perishable food, such as meat, poultry, fish, eggs, milk and leftovers, that has been [above 40°F for two hours or more](https://www.fda.gov/food/food-safety-during-emergencies/power-outages-key-tips-consumers-about-food-safety).",
          "Frozen food that still has ice crystals, or reads 40°F or below, is [safe to refreeze or cook](https://www.fda.gov/food/food-safety-during-emergencies/power-outages-key-tips-consumers-about-food-safety).",
          "Don't go by looks or smell. The FDA says [you can't rely on either](https://www.fda.gov/food/food-safety-during-emergencies/power-outages-key-tips-consumers-about-food-safety).",
          "If you can't tell how long it has been warm, throw it out.",
          "For medicine that has to stay cold, ask your pharmacist before you use it.",
        ],
      },
      { h: "Then look at the fridge" },
      { p: "If the lights are out too, test the outlet with a lamp and check the breaker. Reset it once at most. If the freezer is cold but the fridge is warm, frost may be blocking the air between them. Our guide to a [fridge that isn't cooling](/fix/fridge-not-cooling) has the safe checks. If neither side is cold, the fridge needs a technician." },
      { p: "Find the receipt before you book a [refrigerator repair](/appliance/refrigerator-repair). Many brands cover the [sealed system](/glossary#sealed-system) for longer than the rest of the fridge, and some plans, such as [most NFM major-appliance plans](/bought-at/nebraska-furniture-mart), include a spoiled-food benefit. Photograph what you throw out, keep the grocery receipts, and see [who else might pay](/blog/who-pays-for-an-appliance-repair)." },
    ],
  },
  {
    slug: "washer-checks-before-you-book",
    title: "Washer acting up? Rule these out first",
    dek: "Shipping bolts, water valves and a tripped outlet can all look like a broken washer. Check them before you book a visit.",
    photo: "repair-hands",
    item: "washer",
    checked: CHECKED,
    blocks: [
      { p: "Some washer calls turn out to need no parts at all. These are the checks worth making first." },
      { h: "New or just moved" },
      { p: "Front-loaders ship with bolts that hold the drum still. Left in, they make the washer shake and bang. Samsung's test is to [open the door and push on the drum](https://www.samsung.com/us/support/troubleshoot/TSG10007111/). It should give a little. If it feels solid, the bolts are still in. LG also lists [shipping bolts left in place](https://www.lg.com/us/support/help-library/lg-washer-troubleshooting-vibration-issues--1366656981583). If a dryer is stacked on top, leave this to a technician. Otherwise, unplug the washer, take the bolts out as the manual shows, and keep them for the next move." },
      { h: "Shaking or banging" },
      { p: "All four feet should sit firmly on the floor. One bulky item, or a drum packed too full, can throw off the spin. If it still bangs with a normal load, read our guide to a [noisy washer](/fix/washer-noisy)." },
      { h: "Won't start or won't fill" },
      { p: "If there is water near the outlet or the cord, stay out of it. If you would have to stand in water to reach the breaker, call your electric company. If not, switch the power off there." },
      {
        list: [
          "Close the door or lid until it latches.",
          "Open both water valves all the way, and straighten any kinked hose.",
          "Unplug the washer and test the outlet with a lamp. If the lamp doesn't light, reset a tripped breaker or GFCI outlet once. If it trips again, or the lamp still won't light, leave it off and call an electrician. If the breaker trips only when the washer is plugged in, leave the washer unplugged and call for a repair.",
        ],
      },
      { p: "Still stuck? See [won't start](/fix/washer-wont-start), [won't drain](/fix/washer-not-draining) or [is this normal](/is-this-normal), or go to [washer repair](/appliance/washer-repair)." },
    ],
  },
  {
    slug: "costco-appliance-second-year",
    title: "Bought it at Costco? You may have a second year",
    dek: "Costco extends the manufacturer's warranty on major appliances to two years. Here is who to call, and when.",
    photo: "print-vans",
    checked: CHECKED,
    blocks: [
      { p: "Many appliance warranties run for one year. If yours came from Costco, look again. Costco says it [extends the manufacturer's warranty on major appliances to two years](https://customerservice.costco.com/app/answers/answer_view/a_id/1213), whichever brand made it." },
      { p: "Its list includes refrigerators over 10 cubic feet, freezers, washers, dryers, dishwashers, ranges, cooktops and over-the-range microwaves." },
      { h: "Who to call" },
      {
        list: [
          "In the first 90 days after you receive it, you can [return it to Costco](https://customerservice.costco.com/app/answers/answer_view/a_id/1213) instead of having it repaired.",
          "In the first year, call the manufacturer. Our [brand pages](/brands) show how to start.",
          "In the second year, call [Costco Technical and Warranty Services](https://techsupport.costco.com/app/answers/detail/a_id/1001266) at 1-866-861-0450. Costco says [the help is free and the coverage mirrors the manufacturer's](https://customerservice.costco.com/app/answers/answer_view/a_id/1213).",
          "After that, use a protection plan if you bought one. Costco's [protection plan page](https://productsupport.costco.com/customer/article/allstateprotectionplanfaqs) shows how to check whether you have one, and where to file.",
        ],
      },
      { p: "In the second year, Costco decides whether to repair, replace or refund, so call before you pay anyone. That includes us." },
      { p: "Have your Costco membership number, receipt, model number and serial number ready. The full steps are on our [Costco page](/bought-at/costco), and we cover [other stores](/bought-at) too. We aren't affiliated with Costco, and terms can change, so confirm yours before you book." },
    ],
  },
  {
    slug: "cracked-tv-screen",
    title: "Cracked TV screen: fix it or recycle it?",
    dek: "A cracked screen means a new panel. Check your coverage, ask the price, and know where an old set can go in Lincoln.",
    photo: "tv-living",
    item: "tv",
    checked: CHECKED,
    blocks: [
      { p: "A cracked TV screen can't be patched. The glass is part of the display panel, so the repair is a new panel, and that can cost more than a new TV. Call with the model number before you load the set into a car." },
      { h: "Keep it safe" },
      { p: "Unplug it and keep children and pets away from the glass. Leave the back cover on. Parts inside can hold a charge after the TV is unplugged." },
      { h: "Check your coverage" },
      { p: "Manufacturer warranties usually leave out accidental damage, as [this LG TV warranty](https://www.lg.com/us/PDF/warranty/he/oled_G1_G2_Z2_G3_M3_warranty.pdf) does. Some plans include it and some don't. The Federal Trade Commission lists it as [a question to ask before you buy one](https://consumer.ftc.gov/articles/extended-warranties-and-service-contracts). If you have a plan, [where you bought the TV](/bought-at) is a good place to start." },
      { h: "If it isn't worth fixing" },
      { p: "The City of Lincoln says a number of [recyclers, nonprofits and stores take televisions](https://www.lincoln.ne.gov/City/Departments/LTU/Utilities/Solid-Waste-Management/FAQ), and that most charge a fee. Its [recycling search](https://www.lincoln.ne.gov/recycle) lists places under Television. Call before you go. Nebraska doesn't require households to recycle electronics, but the state [encourages recycling them](https://dwee.nebraska.gov/sites/default/files/publications/09-004%20Waste%20Computers%20Ewaste%202021.pdf)." },
      { h: "No crack?" },
      { p: "Then don't write it off yet. [Sound with no picture](/fix/tv-sound-no-picture) can be a picture setting. When it needs a part, common causes are the backlight or power supply, the panel and the main board. [Lines on the screen](/fix/tv-lines-on-screen) often point to the panel, so ask for the price first. [TV repair](/tv) is done at our Lincoln shop, never in the home." },
    ],
  },
  {
    slug: "commercial-microwave-door-damage",
    title: "Damaged microwave door? Take it out of service",
    dek: "A bent door is easy to live with in a busy kitchen. Federal safety advice is to stop using the oven.",
    photo: "commercial-kitchen",
    item: "commercial",
    checked: CHECKED,
    blocks: [
      { p: "The Food and Drug Administration says not to use a microwave oven if the door [doesn't close firmly, or is bent, warped or otherwise damaged](https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens)." },
      { p: "The door is a safety part. Under the [federal standard](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-J/part-1030/section-1030.10), which covers restaurant ovens too, two separate interlocks must stop the microwaves when the door opens, and a monitor must shut the oven down if an interlock it watches fails." },
      { h: "What staff can check" },
      {
        list: [
          "The door closes firmly and opens cleanly.",
          "The hinges, latch and seal look straight and undamaged.",
          "If the door fails either check, stop there and unplug the oven. If it passes, the oven should stop as soon as the door opens. If it keeps running, unplug it and don't use it again until it is repaired.",
          "The door and the edge of the cavity are clean. The FDA suggests water and a mild detergent.",
        ],
      },
      { h: "What to leave alone" },
      { p: "Don't bend, tape or bypass any part of the door, and don't open the cabinet. The [high-voltage circuit](/glossary#hv-circuit) inside stays dangerous after the oven is unplugged." },
      { p: "If the oven is dead, worn door switches are a common cause. See [microwave won't turn on](/fix/microwave-no-power). If it sparked, see [microwave sparking](/fix/microwave-sparking). The FDA says to contact the oven's maker about door damage, so check the warranty first. We repair [commercial microwaves](/commercial) at our Lincoln shop, by drop-off or pickup." },
    ],
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

/** Matches one [words](href) link. A fresh RegExp each time, because /g keeps state. */
const linkPattern = () => /\[([^\]]+)\]\(([^)\s]+)\)/g;

export type TextPart = { text: string; href?: string };

/** "See [this](/that) now" becomes plain and linked parts, in order. */
export function parseLinks(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  for (const m of text.matchAll(linkPattern())) {
    if (m.index > end) parts.push({ text: text.slice(end, m.index) });
    parts.push({ text: m[1]!, href: m[2]! });
    end = m.index + m[0].length;
  }
  if (end < text.length) parts.push({ text: text.slice(end) });
  return parts;
}

const textsOf = (post: BlogPost): string[] =>
  post.blocks.flatMap((b) => ("list" in b ? b.list : "p" in b ? [b.p] : [b.h]));

/** Every link in a post, in reading order. */
export const linksIn = (post: BlogPost): { text: string; href: string }[] =>
  textsOf(post).flatMap((t) => parseLinks(t).filter((p): p is { text: string; href: string } => p.href !== undefined));

/** Posts that already link to a page, so that page can link back. */
export const postsLinkingTo = (path: string): BlogPost[] =>
  POSTS.filter((p) => linksIn(p).some((l) => l.href.split("#")[0] === path));
