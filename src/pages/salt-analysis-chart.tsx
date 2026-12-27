import Link from "next/link";
import Layout, { AUTHOR_ID, ORG_ID } from "@/components/Layout";
import ShareBar from "@/components/ShareBar";
import styles from "@/styles/Chart.module.css";
import { CHART_ANIONS, CHART_CATIONS, CHART_FLAME, CHART_PRELIM } from "@/data/chart";
import { trackEvent } from "@/utils/mixpanel";
import { contentDate } from "@/utils/listing";
import { breadcrumbJsonLd } from "@/components/ContentBlocks";

const download = (format: string) => trackEvent("Chart Downloaded", { format });

const crumbs = [
  { href: "/", label: "Salt Analysis" },
  { href: "/salt-analysis-chart", label: "Salt analysis chart" },
];

export default function SaltAnalysisChart() {
  return (
    <Layout
      title="Salt Analysis Chart PDF (Class 12) | One-Page Printable Chart"
      description="One-page salt analysis chart for Class 12 CBSE and ISC: anion tests with dilute and conc. H₂SO₄, cation groups 0 to VI with group reagents, precipitates, confirmatory tests and flame colours. Free A4 PDF and phone image."
      canonicalUrl="https://saltanalysis.com/salt-analysis-chart"
      keywords="salt analysis chart, salt analysis chart pdf, salt analysis chart class 12, salt analysis table, group reagent chart, cation anion chart"
      markdownUrl="https://saltanalysis.com/salt-analysis-chart.md"
      faqs={[
        {
          q: "Is this salt analysis chart free to download?",
          a: "Yes. Download the A4 PDF to print or the PNG to keep on your phone. Share it with your class.",
        },
        {
          q: "Which order do I follow in salt analysis?",
          a: "Physical examination and flame test, then dilute H₂SO₄ and conc. H₂SO₄ for the anion, then cation groups 0 to VI in order, stopping at the first positive group, then the confirmatory tests.",
        },
      ]}
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Salt analysis chart (one page)",
          url: "https://saltanalysis.com/salt-analysis-chart",
          learningResourceType: "Chart",
          educationalLevel: ["CBSE Class 11", "CBSE Class 12", "ISC Class 12"],
          inLanguage: "en-IN",
          isAccessibleForFree: true,
          dateModified: contentDate("chart"),
          author: { "@id": AUTHOR_ID },
          publisher: { "@id": ORG_ID },
          encoding: [
            {
              "@type": "MediaObject",
              contentUrl: "https://saltanalysis.com/salt-analysis-chart.pdf",
              encodingFormat: "application/pdf",
            },
            {
              "@type": "MediaObject",
              contentUrl: "https://saltanalysis.com/salt-analysis-chart.png",
              encodingFormat: "image/png",
            },
          ],
        },
      ]}
    >
      <main className={styles.page}>
        <header className={styles.screenOnly}>
          <h1>Salt analysis chart</h1>
          <p className={styles.lead}>
            The whole Class 12 scheme on one A4 page: anion tests, cation groups 0 to VI, group reagents,
            precipitate colours, confirmatory tests and flame colours.
          </p>
          <div className={styles.downloads}>
            <a href="/salt-analysis-chart.pdf" download onClick={() => download("pdf")} className={styles.primary}>
              Download A4 PDF
            </a>
            <button
              type="button"
              className={styles.secondary}
              onClick={() => {
                download("print");
                window.print();
              }}
            >
              Print chart
            </button>
            <a href="/salt-analysis-chart.png" download onClick={() => download("png")} className={styles.inlineLink}>
              Save phone image (PNG)
            </a>
          </div>
          <ShareBar text="Salt analysis chart for the practical (one page, free PDF)" path="/salt-analysis-chart" floating />
        </header>

        <article className={styles.sheet} id="chart">
          <div className={styles.sheetHead}>
            <h2>Salt Analysis Chart (Class 11–12 CBSE, ISC)</h2>
            <span>saltanalysis.com</span>
          </div>

          <div className={styles.row2}>
            <section>
              <h3>1. Physical examination</h3>
              <table>
                <tbody>
                  {CHART_PRELIM.map(([clue, ion]) => (
                    <tr key={clue}>
                      <td>{clue}</td>
                      <td>{ion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <section>
              <h3>2. Flame test</h3>
              <table>
                <tbody>
                  {CHART_FLAME.map(([colour, ion]) => (
                    <tr key={colour}>
                      <td>{colour}</td>
                      <td>{ion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>

          <section>
            <h3>3. Anion (acidic radical)</h3>
            <table>
              <thead>
                <tr>
                  <th>Test</th>
                  <th>Ion</th>
                  <th>Observation</th>
                  <th>Confirmatory test</th>
                </tr>
              </thead>
              <tbody>
                {CHART_ANIONS.map(([stage, ion, obs, conf]) => (
                  <tr key={ion}>
                    <td>{stage}</td>
                    <td className={styles.ion}>{ion}</td>
                    <td>{obs}</td>
                    <td>{conf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h3>4. Cation (basic radical): run groups in order, stop at the first precipitate</h3>
            <table>
              <thead>
                <tr>
                  <th>Group</th>
                  <th>Group reagent</th>
                  <th>Ions</th>
                  <th>Precipitate</th>
                  <th>Confirmatory test</th>
                </tr>
              </thead>
              <tbody>
                {CHART_CATIONS.map(([group, reagent, ions, ppt, conf]) => (
                  <tr key={group}>
                    <td className={styles.ion}>{group}</td>
                    <td>{reagent}</td>
                    <td className={styles.ion}>{ions}</td>
                    <td>{ppt}</td>
                    <td>{conf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <p className={styles.sheetFoot}>
            Full writeups, viva and an unknown-salt simulator: saltanalysis.com · Free to print and share
          </p>
        </article>

        <section className={styles.screenOnly}>
          <h2>Use it with the full writeups</h2>
          <p>
            The chart is the short version. For the practical file you need the full
            Experiment–Observation–Inference table of your salt: open it from the{" "}
            <Link href="/">salt list</Link>, revise reagents on the <Link href="/group">group pages</Link>,
            look up any test on the <Link href="/test">named tests</Link> list, and practise on a random
            salt in <Link href="/exam">Exam Mode</Link>.
          </p>
        </section>
      </main>
    </Layout>
  );
}
