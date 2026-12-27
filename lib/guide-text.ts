// What a search result and the page heading say for a repair guide.
//
// `label` in lib/symptoms.ts is short because the menus, the homepage search and the repair helper
// show it under a machine's name. On its own page or in a search result, "Heating unevenly" says
// nothing about what is heating, so those guides get a heading here that names the machine.
//
// `description` is only for guides whose opening answer doesn't fit in a search result (160
// characters). It must be a whole sentence or two that says the same as the guide's short answer.
// The build fails on a description that is cut short (tools/google-errors.mjs).

import type { Symptom } from "@/lib/symptoms";

interface GuideText {
  heading?: string;
  description?: string;
}

const GUIDE_TEXT: Record<string, GuideText> = {
  "dishwasher-not-cleaning": { heading: "Dishwasher leaves dishes dirty" },
  "dryer-not-heating": {
    description:
      "Dryer tumbles but won't heat? Check the vent first. When parts are needed, it's usually the heating element, often along with the thermal fuse.",
  },
  "washer-noisy": {
    description:
      "Washer banging or shaking? Check for shipping bolts and make sure it's level. When parts are needed, worn suspension is the most common repair.",
  },
  "washer-wont-start": {
    description:
      "Washer won't start? Close the door fully and try a reset first. When parts are needed, it's most often the control board or the user interface.",
  },
  "range-not-heating": {
    description:
      "Range or oven won't heat? What to check first on electric and gas models. When parts are needed, the heating element is the most common one.",
  },
  "tv-sound-no-picture": {
    heading: "TV has sound but no picture",
    description:
      "TV has sound but a black screen? Check the backlight and picture settings first. Common causes are the backlight, power supply, panel or main board.",
  },
  "tv-no-sound": { heading: "TV has a picture but no sound" },
  "tv-lines-on-screen": { heading: "Lines or bars on a TV screen" },
  "tv-half-dark": {
    heading: "Half the TV screen is dark",
    description:
      "One side of the TV screen dim or dark? Common causes are failing backlight strips and sometimes the panel. No setting fixes it. Here is what to do.",
  },
  "tv-flickering": { heading: "TV screen is flickering" },
  "tv-color-distorted": { heading: "TV colors look wrong" },
  "microwave-no-power": {
    description:
      "Commercial microwave dead? Check the outlet, breaker and door latch first. Common causes: a high-voltage part, a fuse, a door switch or the control board.",
  },
  "microwave-not-heating": {
    description:
      "Commercial microwave runs but won't heat? Common causes are the magnetron, the high-voltage parts that feed it, and worn door switches.",
  },
  "microwave-sparking": {
    heading: "Commercial microwave is sparking",
    description:
      "Microwave sparking or arcing? Stop using it right away. Common causes are the magnetron, or arcing against grease and food at the waveguide cover.",
  },
  "microwave-keypad-dead": { heading: "Commercial microwave keypad won't respond" },
  "microwave-uneven-heating": { heading: "Commercial microwave heats unevenly" },
  "receiver-no-power": {
    description:
      "Receiver won't power on, or goes into protect mode? Check the speaker wiring first. Common causes are the power supply and the output stage.",
  },
  "receiver-one-channel": { heading: "One receiver channel is dead" },
  "receiver-intermittent-sound": { heading: "Receiver sound cuts in and out" },
  "phono-hum": {
    heading: "Turntable hum or buzz",
    description:
      "Turntable hum or buzz is very often a loose ground wire. How to check the ground and the cables, and when the phono preamp needs a repair.",
  },
  "amp-distortion": {
    heading: "Amplifier distorts at higher volume",
    description:
      "Amplifier or receiver distorting when you turn it up? It often traces to a dirty or worn control. What to check, and the parts that can cause it.",
  },
  "turntable-wont-spin": {
    description:
      "Turntable platter won't turn? It's often the belt, the idler wheel or dried-out lubrication, not the motor. What to check before you bring it in.",
  },
};

export const guideHeading = (s: Pick<Symptom, "slug" | "label">): string => GUIDE_TEXT[s.slug]?.heading ?? s.label;

export const guideDescription = (slug: string, tldr: string): string => GUIDE_TEXT[slug]?.description ?? tldr;

/** Slugs with an entry here, for the build check that each one is a real guide. */
export const GUIDE_TEXT_SLUGS = Object.keys(GUIDE_TEXT);
