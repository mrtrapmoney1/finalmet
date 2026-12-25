// TV brands with their own page (/tv/[brand]): authorized TV brands whose
// warranty-repair process we could read on the manufacturer's own US page.
//
// RULES (same as lib/brands.ts):
//  - Only brands on the authorized TV list (SERVICES tv brands; content-rules).
//  - Every step comes from the pages in `sources`, read on `checked`. Re-read
//    them before changing a step. Never write a coverage length or phone number
//    from memory; only what the source page shows.
//  - TVs are never repaired in the home by us. A manufacturer may route its own
//    warranty service however it likes; say that it decides, never promise
//    where the repair happens.
//
// Not here yet: Sony. Its steps have been read; the page waits on the owner.

import type { WarrantyContact } from "@/lib/brands";

export interface TvBrand {
  slug: string;
  /** Must match a SERVICES tv brand exactly. */
  name: string;
  warranty: {
    summary: string;
    steps: string[];
    contacts: WarrantyContact[];
    sources: string[];
    checked: string;
  };
}

const CHECKED = "2026-12-24";

export const TV_BRANDS: TvBrand[] = [
  {
    slug: "samsung",
    name: "Samsung",
    warranty: {
      summary:
        "Samsung starts TV warranty repairs from a registered product in your Samsung account, and it decides how the repair is handled.",
      steps: [
        "Register the TV on Samsung's site. Samsung asks for registration before it starts a warranty repair.",
        "In My Page & Products, open the TV's product details and choose Request Service.",
        "Have the model and serial number from the label on the back of the TV handy.",
        "Samsung sets how the repair happens. Ask who pays for transport: if in-home service isn't available, getting the TV there may be up to you.",
      ],
      contacts: [
        { label: "Request a Samsung repair", href: "https://www.samsung.com/us/support/service/" },
        { label: "Check Samsung warranty", href: "https://www.samsung.com/us/support/warranty/" },
      ],
      sources: ["https://www.samsung.com/us/support/service/", "https://www.samsung.com/us/support/warranty/"],
      checked: CHECKED,
    },
  },
  {
    slug: "lg",
    name: "LG",
    warranty: {
      summary:
        "LG takes TV warranty repair requests online: you pick the TV and the symptom, then a date and time.",
      steps: [
        "On LG's repair page, choose Start Warranty Repair, then the TV and what it's doing.",
        "Have the model number and your receipt ready.",
        "Enter your address, then choose a date and time.",
        "On LG Premium Care? LG gives Premium Care customers their own line to start a repair: 1-855-549-0540.",
      ],
      contacts: [{ label: "Start an LG warranty repair", href: "https://www.lg.com/us/support/repair-service/schedule-repair" }],
      sources: ["https://www.lg.com/us/support/repair-service/schedule-repair"],
      checked: CHECKED,
    },
  },
  {
    slug: "vizio",
    name: "Vizio",
    warranty: {
      summary:
        "Vizio wants to hear from you before anything is shipped: its support team pre-authorizes TV warranty service and decides where it happens.",
      steps: [
        "Contact Vizio Customer Support: support.vizio.com, then Contact Us, or call (855) 209-4106.",
        "Get pre-authorization before sending the TV anywhere. Vizio may ask for the purchase receipt.",
        "Vizio says displays 30 inches and larger are usually serviced in the home, and other products go to a Vizio service center. You pay to ship it there; Vizio pays to send it back.",
        "Note your apps and settings first: Vizio warns that some service deletes user data and downloaded apps.",
      ],
      contacts: [{ label: "Vizio warranty and returns", href: "https://www.vizio.com/en/terms/warranty-and-returns" }],
      sources: ["https://www.vizio.com/en/terms/warranty-and-returns"],
      checked: CHECKED,
    },
  },
  {
    slug: "tcl",
    name: "TCL",
    warranty: {
      summary:
        "TCL troubleshoots first: a TCL representative has to work through the problem with you and approve service before the TV goes anywhere.",
      steps: [
        "Check support.tcl.com, then contact TCL through support.tcl.com/contact-us.",
        "Have the model number, serial number, your ZIP code and the receipt from the store ready.",
        "A TCL representative troubleshoots by phone, chat or email and approves service. If the TV is being replaced, TCL may ask for photos of the label and the problem.",
        "TCL chooses the fix: a service center, an exchange, or possibly in-home service for screens of 44 inches and up. You pay to ship a TV to the service center.",
      ],
      contacts: [{ label: "TCL limited warranty", href: "https://us.tcl.com/pages/tcl-north-america-limited-product-warranty" }],
      sources: ["https://us.tcl.com/pages/tcl-north-america-limited-product-warranty"],
      checked: CHECKED,
    },
  },
  {
    slug: "hisense",
    name: "Hisense",
    warranty: {
      summary:
        "Hisense takes TV warranty claims through its care center: call or email first, and Hisense decides whether the set is serviced at your home or shipped to its warehouse.",
      steps: [
        "Before you move the TV, call Hisense at 1-888-935-8880 or email service@hisense-usa.com. An agent works through the fault with you.",
        "Find your proof of purchase: the original bill of sale or a receipted invoice. Hisense requires one with a purchase date it can read.",
        "Check the warranty card that came with your TV. How long you are covered depends on the model.",
        "Ask where the work will happen. Home visits are up to Hisense and may not be offered more than 50 miles from one of its service providers. A visit doesn't include taking the TV off a wall or putting it back. Panel repairs go to its warehouse.",
        "If the TV has to be shipped, getting it to the shipper is up to you, so ask who pays before you agree. Use the original box or equivalent packaging: Hisense says damage from poor packing voids the warranty. If you have neither, ask whether Hisense will send some.",
      ],
      contacts: [
        { label: "Hisense TV support", href: "https://www.hisense.com/us/en/support/tv" },
        { label: "Hisense warranty periods", href: "https://www.hisense.com/us/en/support/warranty-information" },
      ],
      sources: [
        "https://files.hisense-usa.com/download/f2565e0d62cd0586",
        "https://www.hisense.com/us/en/support/warranty-information",
        "https://www.hisense.com/us/en/support/tv",
      ],
      checked: CHECKED,
    },
  },
];

export const tvBrandBySlug = (slug: string) => TV_BRANDS.find((b) => b.slug === slug);
