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
import { Ask, type StepProps } from "./HelperSteps";
import styles from "./Helper.module.css";

/** Who to ask first, a note to read to them, and only then how to reach us. */
export function HelperResult({ state, data, contact, leave, problem }: StepProps & { problem?: HelperProblem }) {
  const { phone, phoneHref, email, directionsUrl, hours, ...shop } = contact;
  const open = useShopOpen(shop);
  const item = data.items.find((i) => i.slug === state.item);
  const where = item ? answerFor(item, "unsure") : null;
  const ask = placesToAsk(state);
  const note = repairNote(state, data);
  const Places = ask?.inOrder ? "ol" : "ul";
  const report = (method: string) => () =>
    track("repair_request", {
      method,
      item: state.item ?? "unknown",
      payer: state.coverage?.join("+") || "none",
      from: "helper",
    });

  return (
    <>
      <Ask>{ask?.heading ?? "What to do next"}</Ask>
      {ask && (
        <Places className={styles.places}>
          {ask.places.map((place) => (
            <li key={place.id}>
              <h4 className={styles.sub}>{place.title}</h4>
              <p>{place.body}</p>
              {place.link && (
                <Link href={place.link.href} onClick={leave} className={styles.link}>
                  {place.link.label}
                </Link>
              )}
            </li>
          ))}
        </Places>
      )}

      {note.length > 0 && <RepairNote lines={note} extra={problem?.notes ?? []} />}

      <section className={styles.part}>
        <h4 className={styles.sub}>Paying yourself</h4>
        <p>{OUT_OF_POCKET}</p>
        {where && <p className={styles.where}>{where.headline}</p>}
        <div className={styles.reach} data-open={open}>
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
        <OpenStatus hours={hours} {...shop} className={styles.hint} />
        {where && !where.inHome && (
          <a href={directionsUrl} className={styles.link}>
            Get directions
          </a>
        )}
      </section>

      <section className={styles.part}>
        <h4 className={styles.sub}>For next time</h4>
        <p>{NEXT_TIME}</p>
      </section>
    </>
  );
}

/** "Problem: Washer won't spin" to its label and its value. */
function labelled(line: string): [string, string] {
  const at = line.indexOf(": ");
  return at < 0 ? ["", line] : [line.slice(0, at), line.slice(at + 2)];
}

const COPIED_MS = 2500;

function RepairNote({ lines, extra }: { lines: string[]; extra: string[] }) {
  const [status, setStatus] = useState("Copy note");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setStatus("Copied");
      window.setTimeout(() => setStatus("Copy note"), COPIED_MS);
    } catch (error) {
      // The browser can refuse. The note is on screen, so it can be selected by hand.
      console.error(error);
      setStatus("Select it to copy");
    }
  };
  return (
    <section className={styles.card}>
      <h4 className={styles.sub}>Your repair note</h4>
      <p>Read it to whoever you call. Have the model number ready too.</p>
      <dl className={styles.note}>
        {lines.map(labelled).map(([label, value]) => (
          <div key={value}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {extra.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <button type="button" className={styles.secondary} onClick={copy}>
        <span aria-live="polite">{status}</span>
      </button>
    </section>
  );
}
