import styles from "@/styles/Practice.module.css";
import DATES from "@/data/content-dates.json";

export const NCERT_URL =
  "https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/chemistry/lelm107.pdf";

const pretty = (iso: string) =>
  new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

/** Visible source line: the scheme follows NCERT Lab Manual Unit 7. */
const NcertNote = ({ section }: { section: keyof typeof DATES }) => (
  <p className={styles.ncert}>
    Checked against the{" "}
    <a href={NCERT_URL} target="_blank" rel="noopener noreferrer">
      NCERT Lab Manual (Class XII, Unit 7: Systematic Qualitative Analysis)
    </a>
    . Updated {pretty(DATES[section])}.
  </p>
);

export default NcertNote;
