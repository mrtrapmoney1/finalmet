import { ImageResponse } from "next/og";
import { BOLT_IN_TILE_PATH, MARK_BOX } from "@/lib/brand-mark";

// iOS home-screen icon (180x180). Same mark as app/icon.svg: the awning's white
// bolt on brand red. iOS rounds the corners itself, so the square is full-bleed.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const MARK =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_BOX} ${MARK_BOX}">` +
  `<rect width="${MARK_BOX}" height="${MARK_BOX}" fill="#de1f27"/>` +
  `<path d="${BOLT_IN_TILE_PATH}" fill="#fff"/></svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>
      <img
        src={`data:image/svg+xml,${encodeURIComponent(MARK)}`}
        width={180}
        height={180}
        alt=""
      />
    ),
    size,
  );
}
