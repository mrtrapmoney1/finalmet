"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ServiceMenuColumn } from "@/lib/services-menu";
import { Icon } from "@/components/ui/Icon";
import styles from "./ServicesMenu.module.css";

const OPEN_DELAY_MS = 120;
const CLOSE_DELAY_MS = 300;

/**
 * Header mega-menu for "Services": what most visitors are actually searching
 * for ("washer not spinning", "fridge loud") is a specific symptom, not a
 * service category — so every page's header now surfaces that vocabulary
 * directly instead of making people find the homepage search first.
 *
 * Hover is debounced on purpose (open after a beat, close after a longer
 * beat) rather than reacting to :hover instantly — a bare CSS :hover panel
 * flickers open on a cursor just passing over the trigger, and slams shut the
 * moment the pointer crosses the gap on its way down into the panel.
 * Focus opens it instantly for keyboard users (a debounce there would just
 * feel like lag), and Escape closes it even while focus is inside, so the
 * panel is dismissible (WCAG 1.4.13).
 *
 * No-JS / crawler contract: the panel's DOM is always present and every link
 * real. Without JS (or before hydration), visibility falls back to plain CSS
 * :hover/:focus-within — same as ZipChecker/Triage elsewhere in this
 * codebase — via the `html:not(.js)` gate in the CSS. The chevron button and
 * the hover debounce are JS-only enhancements on top of that baseline.
 */
interface ServicesMenuProps {
  /** Built on the server by `servicesMenu()`; see lib/services-menu.ts. */
  columns: readonly ServiceMenuColumn[];
  triggerClassName: string;
}

export function ServicesMenu({ columns, triggerClassName }: ServicesMenuProps) {
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const chevronRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const pathname = usePathname();

  const clearTimers = () => {
    if (openTimer.current) {
      clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearTimers();
    openTimer.current = setTimeout(() => setHovering(true), OPEN_DELAY_MS);
  };

  const handleMouseLeave = () => {
    clearTimers();
    closeTimer.current = setTimeout(() => setHovering(false), CLOSE_DELAY_MS);
  };

  useEffect(() => clearTimers, []);

  // Focus alone never opens it: a keyboard user would have to tab through every
  // link inside to get past it. Enter or Space on the chevron opens and closes.
  const open = pinned || hovering;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearTimers();
        setPinned(false);
        setHovering(false);
        // Keep keyboard users in place when the panel they were in disappears.
        if (wrapRef.current?.contains(document.activeElement)) chevronRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        clearTimers();
        setPinned(false);
        setHovering(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // Closed from each Link's own onClick below (the normal way out of this
  // menu) rather than a pathname-watching effect — a route-change effect
  // that calls setState unconditionally on every navigation is exactly the
  // cascading-render pattern react-hooks/set-state-in-effect exists to catch.
  const closeMenu = () => {
    clearTimers();
    setPinned(false);
    setHovering(false);
  };

  return (
    <li
      ref={wrapRef}
      className={styles.wrap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPinned(false);
      }}
    >
      <span className={styles.trigger}>
        <Link
          href="/services"
          className={triggerClassName}
          aria-current={pathname === "/services" ? "page" : undefined}
          data-active={pathname === "/services"}
          onClick={closeMenu}
        >
          Services
        </Link>
        <button
          ref={chevronRef}
          type="button"
          className={styles.chevron}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Services menu"
          onClick={() => {
            clearTimers();
            setHovering(false);
            setPinned(!open);
          }}
        >
          <Icon name="arrow" size={12} className={styles.chevronIcon} />
        </button>
      </span>

      <div id={panelId} className={styles.panel} data-open={open}>
        <div className={styles.grid}>
          {columns.map((column) => {
            const remaining = Math.max(column.total - column.featured.length, 0);
            return (
              <div key={column.slug} className={styles.column}>
                <Link href={`/${column.slug}`} className={styles.columnHead} onClick={closeMenu}>
                  <span>{column.title}</span>
                  <span className={styles.count}>{column.total} issues</span>
                </Link>

                <ul className={styles.issueList}>
                  {column.featured.map((symptom) => (
                    <li key={symptom.slug}>
                      <Link href={`/fix/${symptom.slug}`} className={styles.issueLink} onClick={closeMenu}>
                        {symptom.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {remaining > 0 && (
                  <Link href={`/${column.slug}`} className={styles.seeAll} onClick={closeMenu}>
                    +{remaining} more
                    <Icon name="arrow" size={13} />
                  </Link>
                )}

                <p className={styles.brands}>{column.brandLine}</p>
              </div>
            );
          })}
        </div>
      </div>
    </li>
  );
}
