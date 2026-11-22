"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { cssVars } from "@/lib/css-vars";
import styles from "./Hero.module.css";

const REST_X = 0.78;
const REST_Y = 0.26;

/**
 * The hero's signature interaction: the oscilloscope graticule's radial focus
 * and a live vertical "cursor readout" line track the pointer across the hero.
 * The layer stays pointer-events:none (so it never blocks the CTAs) and listens
 * on the window, mapping coordinates into its own rect. Under reduced motion or a
 * coarse/touch pointer it never attaches — the grid simply renders at its rest
 * position with the one-shot power-on sweep.
 *
 * Pointer positions are written straight to the element's custom properties in
 * a rAF, not through React state: a pointermove fires dozens of times a second
 * and nothing else in the tree depends on it, so a re-render per frame was pure
 * overhead.
 */
export function HeroGraticule() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let active = false;
    const paint = (x: number, y: number, on: boolean) => {
      el.style.setProperty("--mask-x", `${(on ? x : REST_X) * 100}%`);
      el.style.setProperty("--mask-y", `${(on ? y : REST_Y) * 100}%`);
      el.style.setProperty("--sweep-x", `${x * 100}%`);
      el.style.setProperty("--cursor-op", on ? "1" : "0");
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      if (!inside && !active) return;
      cancelAnimationFrame(raf);
      active = inside;
      raf = requestAnimationFrame(() => (inside ? paint(x, y, true) : paint(REST_X, REST_Y, false)));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  const rest = cssVars({
    "--mask-x": `${REST_X * 100}%`,
    "--mask-y": `${REST_Y * 100}%`,
    "--sweep-x": `${REST_X * 100}%`,
    "--cursor-op": "0",
  });

  return <div ref={ref} className={styles.graticule} style={rest} aria-hidden="true" />;
}
