import Link from "next/link";
import styles from "@/styles/Practice.module.css";
import { useRevised } from "@/utils/revision";

export type RevisionSalt = { id: string; name: string; formula: string };

const RevisionList: React.FC<{ salts: RevisionSalt[] }> = ({ salts }) => {
  const { ids, ready } = useRevised();
  const done = salts.filter((s) => ids.includes(s.id)).length;
  return (
    <section id="revision" className={styles.revisionList}>
      <h2>Exam salt checklist{ready ? `: ${done} of ${salts.length} revised` : ""}</h2>
      <p>
        These are the salts examiners hand out most. Open one and tap <em>Mark as revised</em>. Progress
        stays on this phone.
      </p>
      <ul>
        {salts.map((salt) => {
          const isDone = ready && ids.includes(salt.id);
          return (
            <li key={salt.id} className={isDone ? styles.checked : undefined}>
              <span aria-hidden="true">{isDone ? "✓" : "○"}</span>{" "}
              <Link href={`/salt/${salt.id}/analysis`}>
                {salt.name} ({salt.formula})
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default RevisionList;
