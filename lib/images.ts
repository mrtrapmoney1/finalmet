// Typed access to the self-hosted photo set. The manifest is generated
// outside the repo (intrinsic dimensions + alt + blur placeholder),
// so width/height are always known — `next/image` can size without layout shift.
import manifest from "../public/images/manifest.json";

export interface ImageMeta {
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL: string;
  /** The same photo cut to 16:9, 4:3 and 1:1, for blog posts' search data. */
  shapes?: readonly string[];
}

export type ImageName = keyof typeof manifest;
export const IMAGES = manifest as Record<ImageName, ImageMeta>;

export function img(name: ImageName): ImageMeta {
  const m = IMAGES[name];
  if (!m) throw new Error(`Unknown image "${String(name)}", add it to public/images/manifest.json`);
  return m;
}
