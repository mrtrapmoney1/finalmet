"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BUSINESS, NAV_LINKS } from "@/lib/business";
import type { ServiceMenuColumn } from "@/lib/services-menu";
import { BrandMark } from "@/components/ui/BrandMark";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ServicesMenu } from "./ServicesMenu";
import styles from "./Header.module.css";

interface HeaderBarProps {
  /** Built on the server by `servicesMenu()`; see ./Header.tsx. */
  menu: readonly ServiceMenuColumn[];
}

/** The interactive half of the site header: mobile disclosure, active link, theme. */
export function HeaderBar({ menu }: HeaderBarProps) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Close the mobile menu on Escape and return focus to the toggle (expected
  // disclosure behavior). Only listens while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            <BrandMark size={28} />
          </span>
          <span className={styles.brandText}>
            Metro TV <span className={styles.brandAmp}>&amp;</span> Appliances
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) =>
              link.href === "/services" ? (
                <ServicesMenu key={link.href} columns={menu} triggerClassName={styles.navLink!} />
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={styles.navLink}
                    aria-current={pathname === link.href ? "page" : undefined}
                    data-active={pathname === link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className={styles.desktopCta}>
          <a
            href={BUSINESS.phoneHref}
            className={styles.phone}
            aria-label={`Call ${BUSINESS.phone}`}
          >
            <Icon name="phone" size={18} />
            {/* Icon-only between the desktop breakpoint and ~1180px, where six
                nav items plus the full number don't fit on one line. */}
            <span className={styles.phoneText}>{BUSINESS.phone}</span>
          </a>
          <ThemeToggle />
        </div>

        {/* Phones: one tap to call from every page, without opening the menu. */}
        <a href={BUSINESS.phoneHref} className={styles.callNow} aria-label={`Call ${BUSINESS.phone}`}>
          <Icon name="phone" size={20} />
        </a>

        <button
          ref={toggleRef}
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>

      {/* Always laid out, invisible until asked for: laying it out on the first
          tap doubled the wait on a slow phone. Closed, it doesn't prefetch. */}
      <nav id="mobile-menu" className={styles.mobileNav} aria-label="Primary mobile" data-open={open}>
        {NAV_LINKS.map((link) =>
          link.href === "/services" ? (
            <div key={link.href} className={styles.mobileServices}>
              <div className={styles.mobileServicesRow}>
                <Link
                  href={link.href}
                  className={styles.mobileLink}
                  aria-current={pathname === link.href ? "page" : undefined}
                  data-active={pathname === link.href}
                  prefetch={open ? null : false}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
                <button
                  type="button"
                  className={styles.mobileServicesToggle}
                  aria-expanded={servicesOpen}
                  aria-controls="mobile-services-panel"
                  aria-label={servicesOpen ? "Hide service categories" : "Show service categories"}
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  <Icon name="arrow" size={14} className={styles.mobileServicesIcon} />
                </button>
              </div>
              {servicesOpen && (
                <ul id="mobile-services-panel" className={styles.mobileServicesPanel}>
                  {menu.map((column) => (
                    <li key={column.slug}>
                      <Link
                        href={`/${column.slug}`}
                        className={styles.mobileServicesLink}
                        prefetch={open ? null : false}
                        onClick={() => setOpen(false)}
                      >
                        {column.title}
                        <span className={styles.mobileServicesCount}>
                          {column.total} issues
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              aria-current={pathname === link.href ? "page" : undefined}
              data-active={pathname === link.href}
              prefetch={open ? null : false}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ),
        )}
        <div className={styles.mobileCta}>
          <div className={styles.mobileThemeRow}>
            <span>Appearance</span>
            <ThemeToggle />
          </div>
          <a href={BUSINESS.phoneHref} className={styles.mobilePhone}>
            <Icon name="phone" size={18} />
            {BUSINESS.phone}
          </a>
        </div>
      </nav>
    </header>
  );
}
