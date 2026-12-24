import { groupByTown } from "@/lib/zip-towns";
import styles from "./TownZips.module.css";

/** Zip codes grouped under their town. A town with many zips takes its own row. */
export function TownZips({ zips }: { zips: readonly string[] }) {
  return (
    <dl className={styles.towns}>
      {groupByTown(zips).map((group) => (
        <div key={group.town} className={group.zips.length > WIDE_ROW_MIN ? styles.wide : undefined}>
          <dt className={styles.town}>{group.town}</dt>
          <dd className={styles.zips}>{group.zips.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}

/** More zips than this wrap badly in one grid column. */
const WIDE_ROW_MIN = 4;
