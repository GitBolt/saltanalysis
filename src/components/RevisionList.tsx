import Link from "next/link";
import styles from "@/styles/Practice.module.css";
import { useRevised } from "@/utils/revision";

export type RevisionSalt = { id: string; name: string; formula: string };

const RevisionList: React.FC<{ salts: RevisionSalt[] }> = ({ salts }) => {
  const { ids, ready } = useRevised();
  const done = salts.filter((s) => ids.includes(s.id)).length;
  return (
    <section id="revision" className={styles.revisionList}>
      <div className={styles.revisionHead}>
        <h2>Exam salt checklist</h2>
        {ready && (
          <span className={styles.revisionProgress}>
            {done} / {salts.length} revised
          </span>
        )}
      </div>
      <p>
        These are the salts examiners hand out most. Open one and mark it revised to track progress on this device.
      </p>
      <ul className={styles.revisionGrid}>
        {salts.map((salt) => {
          const isDone = ready && ids.includes(salt.id);
          return (
            <li key={salt.id}>
              <Link
                href={`/salt/${salt.id}/analysis`}
                className={`${styles.revisionItem} ${isDone ? styles.checked : ""}`}
              >
                <span className={styles.checkDot} aria-hidden="true">
                  {isDone && (
                    <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
                      <path
                        d="M2.2 6.3l2.4 2.4 5.2-5.4"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className={styles.revisionName}>{salt.name}</span>
                <span className={styles.revisionFormula}>{salt.formula}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default RevisionList;
