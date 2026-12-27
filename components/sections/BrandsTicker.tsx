"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/components/motion/useInView";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import styles from "./Brands.module.css";

/**
 * Parts-manifest ticker: the authorized-brand list scrolls continuously, pauses
 * on hover/focus, and can be grabbed and scrubbed by pointer. The brand list is
 * rendered once for assistive tech (the looped copy is aria-hidden). Under reduced
 * motion the auto-scroll is disabled and it becomes a normal horizontally
 * scrollable row, so the content is always reachable without motion. It moves only
 * while it is on screen: off screen, a new layout on every frame slowed the first tap.
 */
export function BrandsTicker({ brands }: { brands: string[] }) {
  const [scroller, inView] = useInView<HTMLDivElement>({ threshold: 0, rootMargin: "0px", repeat: true });
  const reduced = usePrefersReducedMotion();
  // The visitor's own choice (WCAG 2.2.2). Hover and focus only pause it briefly.
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (reduced || stopped || !inView) return;
    const el = scroller.current;
    if (!el) return;

    let raf = 0;
    // Tabbing here can bring it on screen, so focus may already be inside.
    let paused = el.matches(":hover, :focus-within");
    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    const half = () => el.scrollWidth / 2;
    const step = () => {
      if (!paused && !dragging) {
        el.scrollLeft += 0.5;
        if (el.scrollLeft >= half()) el.scrollLeft -= half();
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const pause = () => (paused = true);
    const resume = () => (paused = false);
    const onDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "true";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      el.scrollLeft = startScroll - (e.clientX - startX);
      if (el.scrollLeft < 0) el.scrollLeft += half();
      if (el.scrollLeft >= half()) el.scrollLeft -= half();
    };
    const onUp = () => {
      dragging = false;
      delete el.dataset.dragging;
    };
    const onLeave = () => {
      resume();
      onUp();
    };

    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    // A touch scroll or OS gesture can steal the pointer mid-drag; without this
    // the ticker would stay frozen in its dragging state.
    el.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [reduced, stopped, inView, scroller]);

  return (
    <>
    <div
      className={`${styles.ticker} reveal`}
      ref={scroller}
      tabIndex={0}
      role="group"
      aria-label="Authorized brands we service"
    >
      <ul className={styles.track}>
        {brands.map((b) => (
          <li key={b} className={styles.brand}>
            {b}
          </li>
        ))}
      </ul>
      {!reduced && (
        <ul className={styles.track} aria-hidden="true">
          {brands.map((b) => (
            <li key={`dup-${b}`} className={styles.brand}>
              {b}
            </li>
          ))}
        </ul>
      )}
    </div>
    {!reduced && (
      <div className="container">
        <button type="button" className={styles.pause} onClick={() => setStopped((s) => !s)}>
          {stopped ? "Start scrolling" : "Pause scrolling"}
        </button>
      </div>
    )}
    </>
  );
}
