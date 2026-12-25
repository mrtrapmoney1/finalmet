"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { answersSoFar, progress, START, startFor, stepOf, type HelperData, type HelperState } from "@/lib/helper-flow";
import type { ShopHours } from "@/lib/shop-hours";
import { track } from "@/lib/track";
import { Icon } from "@/components/ui/Icon";
import { ASK_ID, CurrentStep, DANGER_ID } from "./HelperSteps";
import { loadHelperData } from "./load-helper";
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

/** Same width as the phone styles in Helper.module.css. */
const PHONE = "(max-width: 599px)";

function useHelperData() {
  const [data, setData] = useState<HelperData | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let gone = false;
    loadHelperData().then(
      (d) => {
        if (!gone) setData(d);
      },
      (error: unknown) => {
        if (gone) return;
        console.error(error);
        setFailed(true);
      },
    );
    return () => {
      gone = true;
    };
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
  const answers = data ? answersSoFar(state, data) : [];
  const where = data ? progress(state) : null;
  const step = stepOf(state);

  useEffect(() => {
    const el = dialog.current;
    if (!el || el.open === open) return;
    if (!open) el.close();
    else if (window.matchMedia(PHONE).matches) el.showModal();
    else el.show();
  }, [open]);

  // Each answer replaces the buttons that had focus, so focus moves to the new
  // question, and a screen reader reads that question out.
  useEffect(() => {
    if (!open || !log.current || !live.current) return;
    live.current.focus({ preventScroll: true });
    log.current.scrollTop = 0;
    // On a very short screen the whole panel scrolls instead (Helper.module.css).
    if (dialog.current) dialog.current.scrollTop = 0;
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
            <p className={styles.tagline}>Automatic answers, written by our shop</p>
          </div>
          <button type="button" className={styles.close} onClick={() => onClose(true)} aria-label="Close repair helper">
            <Icon name="close" size={22} />
          </button>
        </div>

        {where && (
          <ol className={styles.stages} aria-label="Progress">
            {where.stages.map((stage, i) => (
              <li key={stage} data-done={i < where.at} aria-current={i === where.at ? "step" : undefined}>
                {stage}
              </li>
            ))}
          </ol>
        )}

        <div ref={log} className={styles.log}>
          {answers.length > 0 && (
            <ul className={styles.answers} aria-label="Your answers so far">
              {answers.map((answer) => (
                <li key={answer}>{answer}</li>
              ))}
            </ul>
          )}
          <div
            ref={live}
            key={`${past.length}-${step}`}
            tabIndex={-1}
            role="group"
            aria-labelledby={data ? ASK_ID : "helper-title"}
            aria-describedby={step === "danger" ? DANGER_ID : undefined}
            className={styles.live}
          >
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
          {past.length > 0 && (
            <button type="button" className={styles.back} onClick={() => setPast(past.slice(0, -1))}>
              <Icon name="chevron" size={18} />
              Back
            </button>
          )}
          {step !== "item" && (
            <button type="button" className={styles.quiet} onClick={() => setPast([...past, START])}>
              Start over
            </button>
          )}
          <a href={contact.phoneHref} className={styles.phone}>
            <Icon name="phone" size={18} />
            <span className="sr-only">Call </span>
            {contact.phone}
          </a>
        </div>
      </div>
    </dialog>
  );
}
