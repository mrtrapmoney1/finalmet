"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { launcherLabel } from "@/lib/helper-label";
import { track } from "@/lib/track";
import { Icon } from "@/components/ui/Icon";
import type { HelperContact } from "./HelperPanel";
import { loadHelperPanel, warmHelper } from "./load-helper";
import { OPEN_HELPER } from "./open-helper";
import styles from "./Helper.module.css";

// Nobody pays for the panel until they ask for it.
const HelperPanel = dynamic(() => loadHelperPanel().then((m) => m.HelperPanel), { ssr: false });

/** /contact already asks these questions; the legal pages aren't about a repair. */
const QUIET_PAGES = ["/contact", "/privacy-policy", "/terms"];

/**
 * The button in the corner. It waits: no pop-up, no badge, no sound, no
 * pretend person. Its label says what it does on the page you're on.
 */
export function Helper({ contact }: { contact: HelperContact }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState(false);
  /** Bumped by an in-page button, to start again from that page's problem. */
  const [fresh, setFresh] = useState(0);
  const launcher = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const show = useCallback((from: string) => {
    warmHelper();
    opener.current = document.activeElement as HTMLElement | null;
    setAsked(true);
    setOpen(true);
    track("helper_open", { from });
  }, []);

  useEffect(() => {
    const onAsk = () => {
      setFresh((n) => n + 1);
      show("page");
    };
    window.addEventListener(OPEN_HELPER, onAsk);
    return () => window.removeEventListener(OPEN_HELPER, onAsk);
  }, [show]);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (!returnFocus) return;
    // The launcher is hidden while the panel is open, so wait for it to come back.
    requestAnimationFrame(() => {
      const from = opener.current;
      const target = from?.isConnected && from !== document.body ? from : launcher.current;
      target?.focus();
    });
  }, []);

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className={`js-only ${styles.launcher}`}
        onPointerDown={warmHelper}
        onClick={() => show("corner")}
        hidden={open || QUIET_PAGES.includes(path)}
        aria-haspopup="dialog"
      >
        <Icon name="wrench" size={20} />
        <span className={styles.launcherLabel}>{launcherLabel(path)}</span>
      </button>
      {asked && <HelperPanel key={fresh} open={open} path={path} contact={contact} onClose={close} />}
    </>
  );
}
