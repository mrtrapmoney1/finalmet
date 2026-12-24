import { ImageResponse } from "next/og";

// iOS home-screen icon (180x180). Same mark as app/icon.svg: a white "M" with
// the brand's red period on ink. iOS rounds the corners itself, so the square
// is full-bleed with no border.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const MARK =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
  '<rect width="32" height="32" fill="#14171b"/>' +
  '<path d="M5.5 23V9h4.3l3.6 6.9L17 9h4.3v14h-3.8v-7.6l-2.8 5.2h-2.6l-2.8-5.2V23z" fill="#fff"/>' +
  '<circle cx="25.4" cy="20.6" r="2.6" fill="#de1f27"/>' +
  "</svg>";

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
