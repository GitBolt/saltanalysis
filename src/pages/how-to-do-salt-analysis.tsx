import Link from "next/link";
import Layout from "@/components/Layout";
import styles from "@/styles/Guide.module.css";
import { getFeaturedSaltPages } from "@/data/salts";
import { GetStaticProps } from "next";
import { trackEvent } from "@/utils/mixpanel";
import { GUIDE_ANIONS, GUIDE_FAQS, GUIDE_GROUPS, GUIDE_STEPS } from "@/data/guide";
import { breadcrumbJsonLd, howToJsonLd, learningJsonLd } from "@/components/ContentBlocks";
import { contentDate } from "@/utils/listing";

type SaltLink = {
  id: string;
  name: string;
  formula: string;
};

const guideUrl = "https://saltanalysis.com/how-to-do-salt-analysis";
const guideTitle = "How to Do Salt Analysis | Class 12 CBSE Practical";
const guideDescription =
  "Class 12 qualitative analysis: Groups 0-VI, anion tests, and writeups for the common salts.";

const crumbs = [
  { href: "/", label: "Salt Analysis" },
  { href: "/how-to-do-salt-analysis", label: "How to do salt analysis" },
];

const guideHowToJsonLd = howToJsonLd({
  name: "How to do Class 12 salt analysis",
  description:
    "Find the anion and the cation, then write Experiment, Observation, Inference for the practical file.",
  steps: GUIDE_STEPS,
});

export default function HowTo({ salts }: { salts: SaltLink[] }) {
  return (
    <Layout
      title={guideTitle}
      description={guideDescription}
      canonicalUrl={guideUrl}
      keywords="how to do salt analysis, salt analysis class 12, CBSE practical, ISC, qualitative analysis groups, viva"
      markdownUrl={`${guideUrl}.md`}
      faqs={GUIDE_FAQS}
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        guideHowToJsonLd,
        learningJsonLd({
          url: guideUrl,
          name: guideTitle,
          description: guideDescription,
          about: "Qualitative inorganic salt analysis",
          dateModified: contentDate("guide"),
        }),
      ]}
    >
      <div className={styles.page}>
        <h1>How to do salt analysis</h1>
        <p className={styles.lead}>
          Find the anion and the cation. Write Experiment, Observation, Inference.
          Print if you need a file. This is the qualitative analysis scheme Class 12
          CBSE students follow; ISC and other labs use the same tests.
        </p>

        <h2 id="common-salts">Common salts</h2>
        <p>
          The salts that usually come up. Open one and copy the table.
        </p>
        <ul className={styles.saltList}>
          {salts.map((salt) => (
            <li key={salt.id}>
              <Link
                href={`/salt/${salt.id}/analysis`}
                onClick={() =>
                  trackEvent("Salt Selected", {
                    source: "guide_common_salts",
                    formula: salt.formula,
                    salt_name: salt.name,
                  })
                }
              >
                {salt.name} ({salt.formula})
              </Link>
            </li>
          ))}
        </ul>

        <h2>Cation groups</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Group</th>
              <th>Ions</th>
              <th>Reagent / note</th>
            </tr>
          </thead>
          <tbody>
            {GUIDE_GROUPS.map(([group, ions, note]) => (
              <tr key={group}>
                <td>{group}</td>
                <td>{ions}</td>
                <td>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Anion tests</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Step</th>
              <th>Ions</th>
              <th>What you see</th>
            </tr>
          </thead>
          <tbody>
            {GUIDE_ANIONS.map(([step, ions, note]) => (
              <tr key={step}>
                <td>{step}</td>
                <td>{ions}</td>
                <td>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Order of tests</h2>
        <ol>
          <li>Physical examination: colour, odour, state, solubility.</li>
          <li>Dry heating and flame test.</li>
          <li>Dilute H₂SO₄, then conc. H₂SO₄.</li>
          <li>Anion confirmatory (AgNO₃, BaCl₂, brown ring, lime water, …).</li>
          <li>Group 0 (NH₄⁺) on the original salt. If positive, stop cations.</li>
          <li>Original solution, then Groups I → VI until one cation is confirmed.</li>
          <li>Result, precautions, viva.</li>
        </ol>
        <p>
          Viva: <Link href="/viva">40 questions</Link>. Quick practice:{" "}
          <Link href="/quiz">15-question quiz</Link>.
        </p>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const salts = getFeaturedSaltPages().map((salt) => ({
    id: salt.id,
    name: salt.name,
    formula: salt.formula,
  }));
  return { props: { salts } };
};
