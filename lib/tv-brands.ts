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
// Not here yet: Sony (its site blocks automated reading; add it after reading
// the pages by hand) and Hisense (its support page gives a phone line only).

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

const CHECKED = "2026-11-22";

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
        "Samsung sets how the repair happens. Its service page also lists service centers you can drop by.",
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
        "LG takes TV warranty repair requests online: you pick the TV and the symptom, then an LG representative works out the service date with you.",
      steps: [
        "On LG's repair page, choose Start Warranty Repair, then the TV and what it's doing.",
        "Enter your contact information and confirm the request.",
        "Track the request on LG's site. An LG representative goes over available service dates with you.",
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
        "Vizio says displays 30 inches and larger are usually serviced in the home, and other products go to a Vizio service center.",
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
        "A TCL representative troubleshoots by phone, chat or email and approves service. TCL may ask for photos of the model and serial label and of the problem.",
        "TCL chooses the fix: an authorized service center, in-home service for larger screens, or an exchange.",
      ],
      contacts: [{ label: "TCL limited warranty", href: "https://us.tcl.com/pages/tcl-north-america-limited-product-warranty" }],
      sources: ["https://us.tcl.com/pages/tcl-north-america-limited-product-warranty"],
      checked: CHECKED,
    },
  },
];

export const tvBrandBySlug = (slug: string) => TV_BRANDS.find((b) => b.slug === slug);
