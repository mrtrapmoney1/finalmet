// Filled appliance pictograms for the infographics (Icon.tsx holds the outline
// UI icons). Glyphs: Material Design Icons by Pictogrammers,
// github.com/Templarian/MaterialDesign-SVG, Apache License 2.0.

import type { ApplianceSlug } from "@/lib/brands";

export type PictogramName = ApplianceSlug | "tv" | "audio" | "commercial";

const PATHS: Record<PictogramName, string> = {
  // The first three are drawn here, on the same 24px grid, to match the set.
  tv: "M4,4H20A2,2 0 0,1 22,6V16A2,2 0 0,1 20,18H15V20H17V22H7V20H9V18H4A2,2 0 0,1 2,16V6A2,2 0 0,1 4,4M4,6V16H20V6H4Z",
  audio:
    "M4,3H20A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5A2,2 0 0,1 4,3M10,6A6,6 0 0,0 4,12A6,6 0 0,0 10,18A6,6 0 0,0 16,12A6,6 0 0,0 10,6ZM10,9.5A2.5,2.5 0 0,1 12.5,12A2.5,2.5 0 0,1 10,14.5A2.5,2.5 0 0,1 7.5,12A2.5,2.5 0 0,1 10,9.5ZM17.5,6V13.2L15.4,16.3L16.7,17.2L19,13.7V6H17.5Z",
  commercial:
    "M4,5H20A2,2 0 0,1 22,7V17A2,2 0 0,1 20,19V20.5H17V19H7V20.5H4V19A2,2 0 0,1 2,17V7A2,2 0 0,1 4,5M4,7.5V16.5H15.5V7.5H4ZM18.7,8.2A1.3,1.3 0 0,0 17.4,9.5A1.3,1.3 0 0,0 18.7,10.8A1.3,1.3 0 0,0 20,9.5A1.3,1.3 0 0,0 18.7,8.2ZM18.7,12.2A1.3,1.3 0 0,0 17.4,13.5A1.3,1.3 0 0,0 18.7,14.8A1.3,1.3 0 0,0 20,13.5A1.3,1.3 0 0,0 18.7,12.2Z",
  refrigerator:
    "M7,2H17A2,2 0 0,1 19,4V9H5V4A2,2 0 0,1 7,2M19,19A2,2 0 0,1 17,21V22H15V21H9V22H7V21A2,2 0 0,1 5,19V10H19V19M8,5V7H10V5H8M8,12V15H10V12H8Z",
  washer:
    "M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z",
  dryer:
    "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8M8.11,10.5H10C9.76,11.88 10,12.67 10.58,13.29C11.68,14.36 12.16,15.71 11.89,17.5H10C10.24,16.12 10,15.33 9.42,14.71C8.32,13.64 7.85,12.29 8.11,10.5M12.11,10.5H14C13.76,11.88 14,12.67 14.58,13.29C15.68,14.36 16.16,15.71 15.89,17.5H14C14.24,16.12 14,15.33 13.42,14.71C12.32,13.64 11.85,12.29 12.11,10.5Z",
  dishwasher:
    "M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M10,4A1,1 0 0,1 11,5A1,1 0 0,1 10,6A1,1 0 0,1 9,5A1,1 0 0,1 10,4M7,4A1,1 0 0,1 8,5A1,1 0 0,1 7,6A1,1 0 0,1 6,5A1,1 0 0,1 7,4M18,20H6V8H18V20M14.67,15.33C14.69,16.03 14.41,16.71 13.91,17.21C12.86,18.26 11.15,18.27 10.09,17.21C9.59,16.71 9.31,16.03 9.33,15.33C9.4,14.62 9.63,13.94 10,13.33C10.37,12.5 10.81,11.73 11.33,11L12,10C13.79,12.59 14.67,14.36 14.67,15.33",
  range:
    "M6,14H8L11,17H9L6,14M4,4H5V3A1,1 0 0,1 6,2H10A1,1 0 0,1 11,3V4H13V3A1,1 0 0,1 14,2H18A1,1 0 0,1 19,3V4H20A2,2 0 0,1 22,6V19A2,2 0 0,1 20,21V22H17V21H7V22H4V21A2,2 0 0,1 2,19V6A2,2 0 0,1 4,4M18,7A1,1 0 0,1 19,8A1,1 0 0,1 18,9A1,1 0 0,1 17,8A1,1 0 0,1 18,7M14,7A1,1 0 0,1 15,8A1,1 0 0,1 14,9A1,1 0 0,1 13,8A1,1 0 0,1 14,7M20,6H4V10H20V6M4,19H20V12H4V19M6,7A1,1 0 0,1 7,8A1,1 0 0,1 6,9A1,1 0 0,1 5,8A1,1 0 0,1 6,7M13,14H15L18,17H16L13,14Z",
};

/** True when an item has a picture of its own. */
export const hasPictogram = (name: string): name is PictogramName => Object.hasOwn(PATHS, name);

/** Always decorative: the words beside it say the same thing. */
export function Pictogram({ name, className }: { name: PictogramName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={PATHS[name]} />
    </svg>
  );
}
