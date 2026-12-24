"use client";

import Link from "next/link";
import { useState } from "react";
import {
  helperEmail,
  NEXT_TIME,
  OUT_OF_POCKET,
  placesToAsk,
  repairNote,
  type HelperProblem,
} from "@/lib/helper-flow";
import { answerFor } from "@/lib/start-repair";
import { track } from "@/lib/track";
import { useShopOpen } from "@/lib/use-shop-open";
import { OpenStatus } from "@/components/OpenStatus";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { StepProps } from "./HelperSteps";
import styles from "./Helper.module.css";

/** Who to ask first, a note to read to them, and only then how to reach us. */
export function HelperResult({ state, data, contact, leave, problem }: StepProps & { problem?: HelperProblem }) {
  const { phone, phoneHref, email, directionsUrl, hours, ...shop } = contact;
  const open = useShopOpen(shop);
  const item = data.items.find((i) => i.slug === state.item);
  const where = item ? answerFor(item, "unsure") : null;
  const ask = placesToAsk(state);
  const note = repairNote(state, data);
  const report = (method: string) => () =>
    track("repair_request", {
      method,
      item: state.item ?? "unknown",
      payer: state.coverage?.join("+") || "none",
      from: "helper",
    });

  return (
    <>
      {ask && (
        <>
          <p className={styles.ask}>{ask.heading}</p>
          <ol className={styles.places}>
            {ask.places.map((place) => (
              <li key={place.id}>
                <strong>{place.title}</strong>
                <span>{place.body}</span>
                {place.link && (
                  <Link href={place.link.href} onClick={leave}>
                    {place.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </>
      )}
      <p>{OUT_OF_POCKET}</p>
      <p>{NEXT_TIME}</p>
      {note.length > 0 && <RepairNote lines={note} extra={problem?.notes ?? []} />}

      <div className={styles.reach} data-open={open}>
        {where && <p className={styles.where}>{where.headline}</p>}
        <Button
          href={phoneHref}
          variant={open ? "accent" : "outline"}
          className={styles.call}
          onClick={report("call")}
        >
          <Icon name="phone" size={18} />
          Call {phone}
        </Button>
        <Button
          href={helperEmail(email, state, data, where?.inHome ?? false)}
          variant={open ? "outline" : "accent"}
          onClick={report("email")}
        >
          <Icon name="mail" size={18} />
          {note.length > 0 ? "Email us this note" : "Email us"}
        </Button>
      </div>
      <OpenStatus hours={hours} {...shop} className={styles.meta} />
      {where && !where.inHome && (
        <p>
          <a href={directionsUrl}>Get directions</a>
        </p>
      )}
    </>
  );
}

const COPIED_MS = 2500;

function RepairNote({ lines, extra }: { lines: string[]; extra: string[] }) {
  const [status, setStatus] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setStatus("Copied");
      window.setTimeout(() => setStatus("Copy"), COPIED_MS);
    } catch (error) {
      // The browser can refuse. The note is on screen, so it can be selected by hand.
      console.error(error);
      setStatus("Select it to copy");
    }
  };
  return (
    <div className={styles.note}>
      <p className={styles.noteHead}>
        <strong>Your repair note</strong>
        <button type="button" className={styles.link} onClick={copy}>
          <span aria-live="polite">{status}</span>
        </button>
      </p>
      <ul>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className={styles.meta}>Read it to whoever you call. Have the model number ready too.</p>
      {extra.map((line) => (
        <p key={line} className={styles.meta}>
          {line}
        </p>
      ))}
    </div>
  );
}
