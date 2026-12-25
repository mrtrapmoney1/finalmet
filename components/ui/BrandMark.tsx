import { BOLT_PATH, MARK_BOX } from "@/lib/brand-mark";

/** The awning's lightning bolt. Decorative: the shop's name always sits beside it. */
export function BrandMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox={`0 0 ${MARK_BOX} ${MARK_BOX}`} fill="currentColor" aria-hidden="true">
      <path d={BOLT_PATH} />
    </svg>
  );
}
