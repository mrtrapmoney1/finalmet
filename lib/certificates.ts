// The framed certificates shown on /about ("Walk along our wall").
//
// RULES:
//  - Say only what the certificate itself says. `year` is left out when the paper
//    shows none or it can't be read for certain.
//  - These are history, not a list of current authorizations: the section says so and
//    links to /brands. Never use one to claim a brand that isn't in lib/business.ts.
//  - Staff names are taken off the pictures and never written here.

import type { ImageName } from "@/lib/images";

export interface Certificate {
  photo: ImageName;
  title: string;
  year?: number;
  /** One sentence, shown when the certificate is opened. */
  detail: string;
  /** The frame it hangs in at the shop. */
  frame: "black" | "red" | "gilt";
  /** Hung at full height. The others hang in pairs, one above the other. */
  large?: boolean;
}

/** In hanging order, left to right. Small ones must come in pairs. */
export const CERTIFICATES: readonly Certificate[] = [
  {
    photo: "cert-yamaha-1987",
    title: "Yamaha Home Audio Service Specialist",
    year: 1987,
    detail: "Our technician took Yamaha's course and passed its exam in audio servicing, on August 15, 1987.",
    frame: "gilt",
    large: true,
  },
  {
    photo: "cert-toshiba-1993",
    title: "Toshiba Certificate of Excellence",
    year: 1993,
    detail: "Given on April 16, 1993, after an independent customer survey and an audit of our repair history.",
    frame: "red",
    large: true,
  },
  {
    photo: "cert-sharp",
    title: "Sharp color television course",
    detail: "Training in servicing Sharp televisions. The year on this one is too faint to read for certain.",
    frame: "black",
  },
  {
    photo: "cert-toshiba-1994",
    title: "Toshiba projection TV training",
    year: 1994,
    detail: "Our technical staff finished Toshiba's course on projection TVs on April 21, 1994.",
    frame: "gilt",
  },
  {
    photo: "cert-jvc-1996",
    title: "JVC surround sound seminar",
    year: 1996,
    detail: "A JVC service seminar on surround sound, completed on October 16, 1996.",
    frame: "red",
    large: true,
  },
  {
    photo: "cert-zenith-1996",
    title: "Zenith TV and VCR training",
    year: 1996,
    detail: "Zenith's course on its color televisions and video cassette recorders, completed in November 1996.",
    frame: "gilt",
  },
  {
    photo: "cert-yamaha-1999",
    title: "Yamaha Full-Line Service Specialist",
    year: 1999,
    detail: "The same technician's second Yamaha award, for the full line, on July 28, 1999.",
    frame: "gilt",
  },
  {
    photo: "cert-toshiba-1997",
    title: "Toshiba Certificate of Excellence",
    year: 1997,
    detail: "The same Toshiba award again, in October 1997, when the shop was called Metro TV & VCR Service Center.",
    frame: "gilt",
    large: true,
  },
  {
    photo: "cert-panasonic-quasar",
    title: "Panasonic and Quasar appointment",
    detail: "From Matsushita, then the maker of both brands: Metro T.V. could do their warranty repairs. It carries no date.",
    frame: "black",
    large: true,
  },
];
