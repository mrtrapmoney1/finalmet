"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import {
  COVERAGE_OPTIONS,
  coverageOptionsFor,
  DANGER,
  pickProblem,
  say,
  sentences,
  stepOf,
  stillBroken,
  type CoverageId,
  type HelperData,
  type HelperProblem,
  type HelperState,
} from "@/lib/helper-flow";
import { Icon } from "@/components/ui/Icon";
import { hasPictogram, Pictogram } from "@/components/ui/Pictogram";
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

/** The question names the group that takes focus, so a screen reader reads it first. */
export const ASK_ID = "helper-ask";
export const DANGER_ID = "helper-danger";

/** Every step has exactly one of these: the biggest words on the panel. */
export function Ask({ children }: { children: ReactNode }) {
  return (
    <h3 id={ASK_ID} className={styles.ask}>
      {children}
    </h3>
  );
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
      <Ask>{state.said ? "Which one is it?" : "What's broken?"}</Ask>
      <ul className={styles.tiles}>
        {data.items.map((i) => (
          <li key={i.slug}>
            <button type="button" className={styles.tile} onClick={() => go({ ...state, item: i.slug })}>
              {hasPictogram(i.slug) && <Pictogram name={i.slug} className={styles.picture} />}
              {i.label}
            </button>
          </li>
        ))}
      </ul>
      <Say {...props} label="Or say what it's doing" />
    </>
  );
}

const NONE = { key: "", label: "None of these" };
/** With this few written guides, the rest of the list is shown straight away. */
const FEW_GUIDES = 3;

function AskProblem(props: StepProps) {
  const { state, data, go } = props;
  // Error codes belong to appliances, not to a TV or a stereo.
  const takesCodes = data.items.find((i) => i.slug === state.item)?.service === "appliance";
  const problems = data.problems.filter((p) => p.item === state.item || (p.item === null && takesCodes));
  const options = (guide: boolean) =>
    problems
      .filter((p) => p.guide === guide)
      .map((p) => ({ key: p.slug, label: p.short }));
  const pick = (slug: string) => go(slug ? pickProblem(state, slug, data) : { ...state, outcome: "stuck" });
  const guides = options(true);
  const others = options(false);
  return (
    <>
      <Ask>{state.said ? "Which of these is closest?" : "What's it doing?"}</Ask>
      <Choices options={guides} onPick={pick} />
      <details className={styles.more} open={guides.length <= FEW_GUIDES}>
        <summary>
          More problems ({others.length})
          <Icon name="chevron" size={18} />
        </summary>
        <Choices options={[...others, ...(state.said ? [NONE] : [])]} onPick={pick} />
      </details>
      <Say {...props} label="Something else? Say it your way" />
    </>
  );
}

function Guess({ state, data, go }: StepProps) {
  const guesses = data.problems.filter((p) => state.guesses?.includes(p.slug));
  return (
    <>
      <Ask>Is it one of these?</Ask>
      <Choices
        options={[...guesses.map((p) => ({ key: p.slug, label: p.label })), NONE]}
        onPick={(slug) => go(slug ? pickProblem(state, slug, data) : { ...state, guesses: null, outcome: "stuck" })}
      />
    </>
  );
}

function Fixed({ leave }: StepProps) {
  return (
    <>
      <Icon name="check" size={32} className={styles.fixed} />
      <Ask>Good. Nothing to book.</Ask>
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
            <Icon name="chevron" size={18} />
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Long advice, one sentence to a line, so it can be followed with a hand in the machine. */
function Lines({ text }: { text: string }) {
  const lines = sentences(text);
  if (lines.length === 1) return <p>{text}</p>;
  return (
    <ul className={styles.lines}>
      {lines.map((line) => (
        <li key={line}>{line}</li>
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
        <button type="submit" className={styles.primary}>
          Send
        </button>
      </div>
    </form>
  );
}

function Danger({ state, go }: StepProps) {
  const danger = state.danger!;
  return (
    <div className={styles.danger}>
      <div className={styles.dangerHead}>
        <Icon name="alert" size={28} />
        <Ask>{DANGER[danger].title}</Ask>
      </div>
      <div id={DANGER_ID} className={styles.dangerBody}>
        <Lines text={DANGER[danger].body} />
      </div>
      {danger !== "gas" && danger !== "co" && (
        <button type="button" className={styles.secondary} onClick={() => go({ ...state, outcome: "stuck" })}>
          It&apos;s off and everyone&apos;s safe
        </button>
      )}
    </div>
  );
}

function Check({ state, go, leave, problem }: StepProps & { problem: HelperProblem }) {
  const total = problem.checks.length;
  const check = problem.checks[state.tried];
  const skip = () => go({ ...state, outcome: "stuck" });
  return (
    <>
      {check ? (
        <>
          <Ask>{state.tried === 0 ? "Try this first" : "Then try this"}</Ask>
          {state.tried === 0 && <p>{problem.answer}</p>}
          <div className={styles.card}>
            <p className={styles.label}>
              Check {state.tried + 1} of {total}
            </p>
            <Lines text={check} />
          </div>
          <div className={styles.pair}>
            <button type="button" className={styles.secondary} onClick={() => go({ ...state, outcome: "fixed" })}>
              <Icon name="check" size={18} className={styles.fixed} />
              That fixed it
            </button>
            <button type="button" className={styles.primary} onClick={() => go(stillBroken(state, total))}>
              Still broken
            </button>
          </div>
        </>
      ) : (
        <>
          <Ask>{problem.off ? "Stop using it" : "Start here"}</Ask>
          <div className={styles.card}>
            <Lines text={problem.answer} />
          </div>
          <button type="button" className={styles.primary} onClick={skip}>
            {problem.off ? "It's off. What now?" : "What now?"}
          </button>
        </>
      )}
      <div className={styles.links}>
        {check && (
          <button type="button" className={styles.link} onClick={skip}>
            Skip the checks
          </button>
        )}
        {problem.link ? (
          <a href={problem.link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {problem.link.label}
          </a>
        ) : (
          problem.guide && (
            <Link href={`/fix/${problem.slug}`} onClick={leave} className={styles.link}>
              Read the full guide
            </Link>
          )
        )}
      </div>
      <div className={styles.caution}>
        <h4 className={styles.sub}>
          <Icon name="alert" size={20} />
          When to stop
        </h4>
        <Lines text={problem.stop} />
      </div>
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
        <div className={styles.card}>
          <p>
            This one needs a closer look.{" "}
            {problem.guide ? "Our repair notes usually point to:" : "A technician would check:"}
          </p>
          <ul className={styles.lines}>
            {problem.causes.map((cause) => (
              <li key={cause}>{cause}</li>
            ))}
          </ul>
        </div>
      )}
      {unknown && (
        <div className={styles.card}>
          <p>
            We don&apos;t have a written answer for that one, so we won&apos;t guess. Call and describe it, and
            we&apos;ll tell you whether we fix it.
          </p>
          <p>
            Until then, stop using it if it smells hot, sparks, leaks near an outlet or trips the breaker. Note the
            model number, when it happens, and what changed just before.
          </p>
        </div>
      )}
      <div>
        <Ask>Before you pay, does any of this fit?</Ask>
        <p className={styles.hint}>Check all that apply.</p>
      </div>
      <fieldset className={styles.ticks} aria-labelledby={ASK_ID}>
        {coverageOptionsFor(state.item).map((o) => (
          <label key={o.id} className={styles.tick}>
            <input type="checkbox" checked={picked.includes(o.id)} onChange={() => toggle(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
      <button type="button" className={styles.primary} onClick={() => go({ ...state, coverage: inOrder })}>
        {picked.length ? "Show me where to ask" : "None of these"}
      </button>
    </>
  );
}
