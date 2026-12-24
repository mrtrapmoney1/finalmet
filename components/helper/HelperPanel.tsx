"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { START, startFor, stepOf, transcript, type HelperData, type HelperState } from "@/lib/helper-flow";
import type { ShopHours } from "@/lib/shop-hours";
import { track } from "@/lib/track";
import { Icon } from "@/components/ui/Icon";
import { CurrentStep } from "./HelperSteps";
import styles from "./Helper.module.css";

export interface HelperContact extends ShopHours {
  hours: string;
  phone: string;
  phoneHref: string;
  email: string;
  directionsUrl: string;
}

interface HelperPanelProps {
  open: boolean;
  path: string;
  contact: HelperContact;
  onClose: (returnFocus: boolean) => void;
}

const DATA_URL = "/helper-data";
/** Same width as the phone styles in Helper.module.css. */
const PHONE = "(max-width: 599px)";

/** The repair notes, fetched once. */
function useHelperData() {
  const [data, setData] = useState<HelperData | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const abort = new AbortController();
    fetch(DATA_URL, { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`helper data: ${r.status}`))))
      .then((d: HelperData) => setData(d))
      .catch((error: unknown) => {
        if (abort.signal.aborted) return;
        console.error(error);
        setFailed(true);
      });
    return () => abort.abort();
  }, []);
  return { data, failed };
}

/** Which answers get counted. Never what someone typed. */
function report(next: HelperState, before: HelperState) {
  const step = stepOf(next);
  if (next.problem && next.problem !== before.problem) track("helper_problem", { problem: next.problem });
  if (step !== "fixed" && step !== "result") return;
  track("helper_done", {
    outcome: step === "fixed" ? "fixed" : "repair",
    problem: next.problem ?? "none",
    coverage: next.coverage?.join("+") || "none",
  });
}

/**
 * The conversation. Phones get a modal sheet; larger screens get a corner
 * panel that leaves the page usable. Closing keeps your place.
 */
export function HelperPanel({ open, path, contact, onClose }: HelperPanelProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const { data, failed } = useHelperData();
  /** Every state so far, so Back is just the one before. Empty: nothing answered yet. */
  const [past, setPast] = useState<HelperState[]>([]);

  const first = useMemo(() => (data ? startFor(path, data) : START), [data, path]);
  const state = past.at(-1) ?? first;
  const lines = data ? transcript(state, data) : [];

  useEffect(() => {
    const el = dialog.current;
    if (!el || el.open === open) return;
    if (!open) el.close();
    else if (window.matchMedia(PHONE).matches) el.showModal();
    else el.show();
  }, [open]);

  // Each answer replaces the buttons that had focus, so focus moves to what's
  // new, and the visitor's own last reply goes to the top of the panel.
  useEffect(() => {
    const box = log.current;
    const now = live.current;
    if (!open || !box || !now) return;
    now.focus({ preventScroll: true });
    const reply = now.previousElementSibling as HTMLElement | null;
    box.scrollTop = Math.max(0, (reply ?? now).offsetTop - box.offsetTop);
  }, [state, open, data]);

  const go = (next: HelperState) => {
    if (next === state) return;
    report(next, state);
    setPast([...past, next]);
  };

  return (
    <dialog
      ref={dialog}
      className={styles.panel}
      aria-labelledby="helper-title"
      // Escape on the phone sheet arrives as "cancel"; on the corner panel, as a key.
      onCancel={(e) => {
        e.preventDefault();
        onClose(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose(true);
      }}
      // The dialog has no padding, so a click on the element itself is the backdrop.
      onClick={(e) => {
        if (e.target === dialog.current) onClose(true);
      }}
    >
      <div className={styles.frame}>
        <div className={styles.head}>
          <div>
            <h2 id="helper-title" className={styles.title}>Repair helper</h2>
            <p className={styles.sub}>Automatic answers from our repair notes</p>
          </div>
          <button type="button" className={styles.close} onClick={() => onClose(true)} aria-label="Close repair helper">
            <Icon name="close" size={22} />
          </button>
        </div>

        <div ref={log} className={styles.log}>
          {lines.map((line) => (
            <div key={line.key} className={styles.past}>
              <p className={styles.asked}>{line.asked}</p>
              <p className={styles.you}>
                <span className="sr-only">You said: </span>
                {line.you}
              </p>
            </div>
          ))}
          <div ref={live} key={`${past.length}-${stepOf(state)}`} tabIndex={-1} className={styles.live}>
            {data ? (
              <CurrentStep state={state} data={data} contact={contact} go={go} leave={() => onClose(false)} />
            ) : failed ? (
              <p>
                The helper didn&apos;t load. The same answers are in our <Link href="/fix">repair guides</Link>, or call{" "}
                <a href={contact.phoneHref}>{contact.phone}</a>.
              </p>
            ) : (
              <p role="status">Getting our repair notes.</p>
            )}
          </div>
        </div>

        <div className={styles.foot}>
          <button type="button" className={styles.quiet} onClick={() => setPast(past.slice(0, -1))} disabled={!past.length}>
            Back
          </button>
          <button
            type="button"
            className={styles.quiet}
            onClick={() => setPast([...past, START])}
            disabled={stepOf(state) === "item"}
          >
            Start over
          </button>
          <a href={contact.phoneHref} className={styles.quiet}>
            Call {contact.phone}
          </a>
        </div>
      </div>
    </dialog>
  );
}
