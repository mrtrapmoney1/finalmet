"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  COVERAGE_OPTIONS,
  coverageOptionsFor,
  DANGER,
  pickProblem,
  say,
  stepOf,
  stillBroken,
  type CoverageId,
  type HelperData,
  type HelperProblem,
  type HelperState,
} from "@/lib/helper-flow";
import { Icon } from "@/components/ui/Icon";
import type { HelperContact } from "./HelperPanel";
import { HelperResult } from "./HelperResult";
import styles from "./Helper.module.css";

export interface StepProps {
  state: HelperState;
  data: HelperData;
  contact: HelperContact;
  go: (next: HelperState) => void;
  /** Close the panel because a link inside it was followed. */
  leave: () => void;
}

/** The one question being asked right now. */
export function CurrentStep(props: StepProps) {
  const problem = props.data.problems.find((p) => p.slug === props.state.problem);
  switch (stepOf(props.state)) {
    case "item":
      return <AskItem {...props} />;
    case "problem":
      return <AskProblem {...props} />;
    case "guess":
      return <Guess {...props} />;
    case "danger":
      return <Danger {...props} />;
    case "check":
      return <Check {...props} problem={problem!} />;
    case "coverage":
      return <Coverage {...props} problem={problem} />;
    case "result":
      return <HelperResult {...props} problem={problem} />;
    case "fixed":
      return <Fixed {...props} />;
  }
}

function AskItem(props: StepProps) {
  const { state, data, go } = props;
  return (
    <>
      <p className={styles.ask}>What&apos;s broken?</p>
      <Choices
        options={data.items.map((i) => ({ key: i.slug, label: i.label }))}
        onPick={(slug) => go({ ...state, item: slug })}
      />
      <Say {...props} label="Or say what it's doing" />
    </>
  );
}

function AskProblem(props: StepProps) {
  const { state, data, go } = props;
  // Error codes belong to appliances, not to a TV or a stereo.
  const takesCodes = data.items.find((i) => i.slug === state.item)?.service === "appliance";
  const problems = data.problems.filter((p) => p.item === state.item || (p.item === null && takesCodes));
  return (
    <>
      <p className={styles.ask}>What&apos;s it doing?</p>
      <Choices
        options={problems.map((p) => ({ key: p.slug, label: p.item ? p.short : "Showing an error code" }))}
        onPick={(slug) => go(pickProblem(state, slug, data))}
      />
      <Say {...props} label="Something else? Say it your way" />
    </>
  );
}

function Guess({ state, data, go }: StepProps) {
  const guesses = data.problems.filter((p) => state.guesses?.includes(p.slug));
  return (
    <>
      <p className={styles.ask}>Is it one of these?</p>
      <Choices
        options={[...guesses.map((p) => ({ key: p.slug, label: p.label })), { key: "", label: "None of these" }]}
        onPick={(slug) => go(slug ? pickProblem(state, slug, data) : { ...state, guesses: null, outcome: "stuck" })}
      />
    </>
  );
}

function Fixed({ leave }: StepProps) {
  return (
    <>
      <p className={styles.ask}>Good. Nothing to book.</p>
      <p>If it comes back, tell the technician what fixed it this time. It&apos;s a useful clue.</p>
      <p>
        The best time to look at your coverage is while everything works.{" "}
        <Link href="/home-warranty" onClick={leave}>
          See where to look
        </Link>
      </p>
    </>
  );
}

function Choices({ options, onPick }: { options: { key: string; label: string }[]; onPick: (key: string) => void }) {
  return (
    <ul className={styles.choices}>
      {options.map((o) => (
        <li key={o.key}>
          <button type="button" className={styles.choice} onClick={() => onPick(o.key)}>
            {o.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

const MAX_CHARACTERS = 120;

function Say({ state, data, go, label }: StepProps & { label: string }) {
  const [text, setText] = useState("");
  const id = useId();
  return (
    <form
      className={styles.say}
      onSubmit={(e) => {
        e.preventDefault();
        go(say(state, text, data));
      }}
    >
      <label htmlFor={id}>{label}</label>
      <div className={styles.sayRow}>
        <input
          id={id}
          type="text"
          value={text}
          maxLength={MAX_CHARACTERS}
          autoComplete="off"
          enterKeyHint="send"
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" aria-label="Send">
          <Icon name="arrow" size={20} />
        </button>
      </div>
    </form>
  );
}

function Danger({ state, go }: StepProps) {
  const danger = state.danger!;
  return (
    <div className={styles.danger}>
      <p className={styles.ask}>{DANGER[danger].title}</p>
      <p>{DANGER[danger].body}</p>
      {danger !== "gas" && (
        <button type="button" className={styles.choice} onClick={() => go({ ...state, outcome: "stuck" })}>
          It&apos;s off and everyone&apos;s safe
        </button>
      )}
    </div>
  );
}

function Check({ state, go, problem }: StepProps & { problem: HelperProblem }) {
  const total = problem.checks.length;
  const check = problem.checks[state.tried];
  const skip = () => go({ ...state, outcome: "stuck" });
  return (
    <>
      {state.tried === 0 && <p>{problem.answer}</p>}
      {check ? (
        <>
          <p className={styles.ask}>{state.tried === 0 ? "Try this first." : "Then try this."}</p>
          <p className={styles.check}>{check}</p>
          <div className={styles.pair}>
            <button type="button" className={styles.choice} onClick={() => go({ ...state, outcome: "fixed" })}>
              That fixed it
            </button>
            <button type="button" className={styles.choice} onClick={() => go(stillBroken(state, total))}>
              Still broken
            </button>
          </div>
          <p className={styles.meta}>
            Check {state.tried + 1} of {total}.{" "}
            <button type="button" className={styles.link} onClick={skip}>
              Skip the checks
            </button>
          </p>
        </>
      ) : (
        <button type="button" className={`${styles.choice} ${styles.next}`} onClick={skip}>
          It&apos;s unplugged. What now?
        </button>
      )}
      <p className={styles.stop}>
        <strong>When to stop. </strong>
        {problem.stop}
      </p>
    </>
  );
}

function Coverage({ state, go, problem }: StepProps & { problem?: HelperProblem }) {
  const [picked, setPicked] = useState<readonly CoverageId[]>([]);
  const toggle = (id: CoverageId) =>
    setPicked(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id]);
  const inOrder = COVERAGE_OPTIONS.map((o) => o.id).filter((id) => picked.includes(id));
  const unknown = !problem && state.said !== null && state.danger === null;
  return (
    <>
      {problem && (
        <div>
          <p>This one needs a closer look. Our repair notes usually point to:</p>
          <ul className={styles.causes}>
            {problem.causes.map((cause) => (
              <li key={cause}>{cause}</li>
            ))}
          </ul>
        </div>
      )}
      {unknown && (
        <p>
          That one isn&apos;t in our notes, so we won&apos;t guess. Call and describe it, and we&apos;ll tell you
          whether we fix it.
        </p>
      )}
      <fieldset className={styles.coverage}>
        <legend className={styles.ask}>Before you pay, does any of this fit?</legend>
        {coverageOptionsFor(state.item).map((o) => (
          <label key={o.id} className={styles.tick}>
            <input type="checkbox" checked={picked.includes(o.id)} onChange={() => toggle(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
      <button
        type="button"
        className={`${styles.choice} ${styles.next}`}
        onClick={() => go({ ...state, coverage: inOrder })}
      >
        {picked.length ? "Show me where to ask" : "None of these"}
      </button>
    </>
  );
}
