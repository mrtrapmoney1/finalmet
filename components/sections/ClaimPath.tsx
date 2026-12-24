import { BUSINESS } from "@/lib/business";
import { cssVars } from "@/lib/css-vars";
import styles from "./ClaimPath.module.css";

/* Who does what on a covered repair, in order. `lane` is the row on wide
   screens. TO ADD A STEP: add a row here; the columns and the line follow. */
const LANES = ["You", "Your provider", "Metro TV"] as const;

const STEPS: { lane: 0 | 1 | 2; title: string; body: string }[] = [
  { lane: 0, title: "Open the claim", body: `Contact your plan or the manufacturer, and ask whether you can request ${BUSINESS.name}.` },
  { lane: 1, title: "Checks coverage", body: "What's covered, and what you may owe, is the provider's decision." },
  { lane: 2, title: "Finds the fault", body: "We diagnose it and tell the provider what the repair needs." },
  { lane: 1, title: "Approves it", body: "The provider typically signs off before the work goes ahead." },
  { lane: 2, title: "Fixes it", body: "We make the repair and handle the paperwork with your provider." },
];

/** The route a warranty claim takes between the three parties. */
export function ClaimPath() {
  const last = STEPS.length;
  // Centre of each step, in a box of `last` columns by 3 lanes.
  const line = STEPS.map((s, i) => `${i + 0.5},${s.lane + 0.5}`).join(" ");

  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>Who does what on a covered repair</h3>
      <div className={styles.board} style={cssVars({ "--cols": String(last) })}>
        {LANES.map((lane, i) => (
          <span key={lane} className={styles.lane} style={cssVars({ "--lane": String(i + 1) })} aria-hidden="true">
            {lane}
          </span>
        ))}
        <svg className={styles.line} viewBox={`0 0 ${last} ${LANES.length}`} preserveAspectRatio="none" aria-hidden="true">
          <polyline points={line} />
        </svg>
        <ol className={styles.steps}>
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={styles.step}
              data-us={s.lane === 2}
              style={cssVars({ "--lane": String(s.lane + 1), "--col": String(i + 1) })}
            >
              <span className={styles.who}>{LANES[s.lane]}</span>
              <span className={styles.name}>{s.title}</span>
              <span className={styles.body}>{s.body}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className={styles.note}>Every plan is different. Coverage and approvals are up to your provider.</p>
    </div>
  );
}
