import type { CSSProperties } from "react";

/** CSS custom properties set inline (e.g. `--reveal-delay`) aren't part of
 *  React's CSSProperties type. This centralizes the escape hatch in one
 *  typed helper instead of an `as string` cast at every call site. */
export type CSSVars = Record<`--${string}`, string | number>;

export function cssVars(vars: CSSVars): CSSProperties {
  return vars as CSSProperties;
}
