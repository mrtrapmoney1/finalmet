import { START_REPAIR } from "@/lib/business";
import { StartRepair } from "@/components/StartRepair";
import styles from "./StartRepairSection.module.css";

/** Homepage: the shortest path from "it's broken" to a booked call. */
export function StartRepairSection() {
  return (
    <section id="start" className={`section ${styles.start}`} aria-labelledby="start-heading">
      <div className="container">
        <h2 id="start-heading" className={`${styles.title} display`}>
          Two questions. One call<span className="dot">.</span>
        </h2>
        <StartRepair {...START_REPAIR} />
      </div>
    </section>
  );
}
