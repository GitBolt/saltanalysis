import Link from "next/link";
import styles from "@/styles/Practice.module.css";
import { useRevised } from "@/utils/revision";
import { trackEvent } from "@/utils/mixpanel";

interface RevisionToggleProps {
  saltId: string;
  saltName: string;
  /** Ids of the exam salts the progress count is out of. */
  examSaltIds: string[];
}

const RevisionToggle: React.FC<RevisionToggleProps> = ({ saltId, saltName, examSaltIds }) => {
  const { ids, ready, toggle } = useRevised();
  if (!ready) return null;

  const done = ids.includes(saltId);
  const examDone = examSaltIds.filter((id) => ids.includes(id)).length;

  return (
    <div className={styles.revision}>
      <button
        type="button"
        className={`${styles.revisionButton} ${done ? styles.revisionDone : ""}`}
        aria-pressed={done}
        onClick={() => {
          const nowDone = toggle(saltId);
          trackEvent("Salt Revised", {
            salt_name: saltName,
            salt_id: saltId,
            revised: nowDone,
            exam_salts_revised: examSaltIds.filter((id) =>
              id === saltId ? nowDone : ids.includes(id)
            ).length,
          });
        }}
      >
        {done ? "✓ Revised" : "Mark as revised"}
      </button>
      <span className={styles.revisionCount}>
        {examDone} of {examSaltIds.length} exam salts revised on this phone ·{" "}
        <Link href="/#revision">see list</Link>
      </span>
    </div>
  );
};

export default RevisionToggle;
