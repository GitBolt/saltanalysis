import Link from "next/link";
import styles from "@/styles/Content.module.css";
import { VivaItem } from "@/types/ions";
import { Test } from "@/types/ions";
import { trackEvent } from "@/utils/mixpanel";

export type SaltLink = { id: string; name: string; formula: string };

export const QuickAnswer = ({ item }: { item: VivaItem }) => (
  <div className={styles.quick}>
    <p className={styles.quickQ}>{item.q}</p>
    <p className={styles.quickA}>{item.a}</p>
  </div>
);

export const Section = ({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) => (
  <section className={styles.section} id={id}>
    <h2>{title}</h2>
    {children}
  </section>
);

export const VivaList = ({ items }: { items: VivaItem[] }) => (
  <ol className={styles.viva}>
    {items.map((item) => (
      <li key={item.q}>
        <p className={styles.vivaQ}>{item.q}</p>
        <p>{item.a}</p>
      </li>
    ))}
  </ol>
);

export const Equations = ({ items }: { items: string[] }) =>
  items.length ? (
    <ul className={styles.equations}>
      {items.map((eq) => (
        <li key={eq}>{eq}</li>
      ))}
    </ul>
  ) : null;

export const TestTable = ({ tests }: { tests: Test[] }) => (
  <div className={styles.tableWrap}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Experiment</th>
          <th>Observation</th>
          <th>Inference</th>
        </tr>
      </thead>
      <tbody>
        {tests.map((t, i) => (
          <tr key={`${t.experiment}-${i}`}>
            <td>
              {t.name && (
                <>
                  <strong>
                    {t.name}
                    {t.confirmatory ? " (confirmatory)" : ""}
                  </strong>
                  <br />
                </>
              )}
              {t.experiment}
            </td>
            <td>{t.observation}</td>
            <td>{t.inference}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const SaltLinks = ({
  salts,
  source,
}: {
  salts: SaltLink[];
  source: string;
}) =>
  salts.length ? (
    <ul className={styles.linkGrid}>
      {salts.map((salt) => (
        <li key={salt.id}>
          <Link
            href={`/salt/${salt.id}/analysis`}
            onClick={() =>
              trackEvent("Salt Selected", {
                source,
                formula: salt.formula,
                salt_name: salt.name,
              })
            }
          >
            {salt.name} <span className={styles.formula}>({salt.formula})</span>
          </Link>
        </li>
      ))}
    </ul>
  ) : null;

export const PillLinks = ({ links }: { links: Array<{ href: string; label: string }> }) => (
  <ul className={styles.pills}>
    {links.map((link) => (
      <li key={link.href}>
        <Link href={link.href}>{link.label}</Link>
      </li>
    ))}
  </ul>
);

export const Breadcrumbs = ({ items }: { items: Array<{ href: string; label: string }> }) => (
  <nav aria-label="Breadcrumb" className={styles.crumbs}>
    {items.map((item, i) => (
      <span key={item.href}>
        {i > 0 && " / "}
        {i === items.length - 1 ? item.label : <Link href={item.href}>{item.label}</Link>}
      </span>
    ))}
  </nav>
);

export const breadcrumbJsonLd = (items: Array<{ href: string; label: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.label,
    item: `https://saltanalysis.com${item.href}`,
  })),
});

export const learningJsonLd = (opts: {
  url: string;
  name: string;
  description: string;
  about: string;
  dateModified: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: opts.name,
  description: opts.description,
  url: opts.url,
  about: opts.about,
  learningResourceType: "Lab guide",
  educationalLevel: ["CBSE Class 11", "CBSE Class 12", "ISC Class 12"],
  educationalUse: "practical",
  inLanguage: "en-IN",
  isAccessibleForFree: true,
  dateModified: opts.dateModified,
  author: { "@type": "Person", name: "Aabis", url: "https://saltanalysis.com/about" },
  publisher: { "@type": "Organization", name: "Salt Analysis", url: "https://saltanalysis.com" },
});
