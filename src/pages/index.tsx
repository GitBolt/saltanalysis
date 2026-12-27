import Link from "next/link";
import { GetStaticProps } from "next";
import Layout, { AUTHOR_ID, ORG_ID, WEBSITE_ID } from "@/components/Layout";
import styles from "@/styles/Home.module.css";
import { getGradientByIndex } from "@/utils/gradients";
import { trackEvent } from "@/utils/mixpanel";
import dynamic from "next/dynamic";
import { getFeaturedSaltPages, getHomepageSalts, SaltSummary } from "@/data/salts";
import RevisionList, { RevisionSalt } from "@/components/RevisionList";
import { Ion } from "@/types/ions";
import { contentDate } from "@/utils/listing";

const SaltAnalysisFlow = dynamic(() => import("@/components/SaltAnalysisFlow"), {
  ssr: false,
});

type HomeSalt = {
  name: string;
  formula: string;
  url: string;
  cation: string;
  anion: string;
  fullCation: Ion;
  fullAnion: Ion;
};

const toHomeSalt = (salt: SaltSummary): HomeSalt => ({
  name: salt.name,
  formula: salt.formula,
  url: `/salt/${salt.id}/analysis`,
  cation: salt.cation.formula,
  anion: salt.anion.formula,
  fullCation: salt.cation,
  fullAnion: salt.anion,
});

export default function Home({
  salts,
  examSalts,
}: {
  salts: HomeSalt[];
  examSalts: RevisionSalt[];
}) {
  const preview = salts[0];

  const handleSaltClick = (salt: HomeSalt, position: number) => {
    trackEvent("Salt Selected", {
      formula: salt.formula,
      salt_name: salt.name,
      cation: salt.cation,
      anion: salt.anion,
      source: "home_quick_analysis",
      position,
    });
  };

  const homepageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://saltanalysis.com/#webpage",
    name: "Salt Analysis",
    description:
      "Qualitative salt analysis tables. Used most by Class 12 CBSE and ISC students.",
    url: "https://saltanalysis.com/",
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    dateModified: contentDate("home"),
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": AUTHOR_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: salts.map((salt, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": ["ChemicalSubstance", "MolecularEntity"],
          name: salt.name,
          url: `https://saltanalysis.com${salt.url}`,
          chemicalComposition: salt.formula,
          molecularFormula: salt.formula,
        },
      })),
    },
  };

  return (
    <Layout
      title="CBSE Class 12 Salt Analysis | Practical Writeups"
      description="Class 12 salt analysis writeups: observation tables, confirmatory tests, equations, viva, and a flowchart you can print. NH4Cl, alum, copper sulphate, lead nitrate."
      canonicalUrl="https://saltanalysis.com/"
      keywords="salt analysis, class 12, CBSE practical, ISC, qualitative analysis, ammonium chloride, aluminium sulphate, lead nitrate, copper sulphate"
      markdownUrl="https://saltanalysis.com/index.md"
      extraJsonLd={homepageJsonLd}
    >
      <div className={styles.container}>
        <section className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1 className={styles.title}>Salt Analysis</h1>
            <p className={styles.subtitle}>
              Qualitative analysis for any inorganic salt: tests, flowchart, and
              a table you can print. The scheme Class 12 CBSE students use most.
            </p>

            <div className={styles.buttonContainer}>
              <Link
                href="/lab"
                className={styles.createButton}
                onClick={() => trackEvent("Lab Opened", { source: "home_primary_action" })}
              >
                Create Salt
              </Link>
              <Link
                href="/exam"
                className={styles.secondaryButton}
                onClick={() => trackEvent("Exam Mode Opened", { source: "home_primary_action" })}
              >
                Exam Mode
              </Link>
            </div>
            <p className={styles.secondaryLinks}>
              <Link href="/salt-analysis-chart">Chart (PDF)</Link>
              <Link href="/how-to-do-salt-analysis">How to do salt analysis</Link>
              <Link href="/viva">Viva questions</Link>
              <Link href="/quiz">Quiz</Link>
              <Link href="/ion">Tests by ion</Link>
              <Link href="/test">Named tests</Link>
              <Link href="/group">Cation groups</Link>
              <Link href="/identify">Identify by colour or smell</Link>
            </p>
          </div>

          {preview && (
            <div className={styles.flowPreview}>
              <div className={styles.flowHeader}>
                <h2 className={styles.flowTitle}>
                  {preview.name} flowchart
                </h2>
                <Link
                  href={`/salt/${preview.url.split("/")[2]}/flow`}
                  className={styles.flowExpand}
                >
                  Open full view
                </Link>
              </div>
              <div className={styles.flowContainer}>
                <SaltAnalysisFlow
                  anion={preview.fullAnion}
                  cation={preview.fullCation}
                />
              </div>
            </div>
          )}
        </section>

        <section className={styles.catalogSection}>
          <h2 className={styles.sectionTitle}>Common salts</h2>
          <div className={styles.saltGrid} role="list">
            {salts.map((salt, index) => (
              <Link
                key={salt.formula}
                href={salt.url}
                className={styles.saltCard}
                onClick={() => handleSaltClick(salt, index + 1)}
                aria-label={`View analysis for ${salt.name} (${salt.formula})`}
              >
                <div
                  className={styles.saltBox}
                  style={{
                    background: `linear-gradient(to bottom, ${getGradientByIndex(index)})`,
                  }}
                  role="img"
                  aria-label={`Chemical formula: ${salt.cation} + ${salt.anion}`}
                >
                  <span className={styles.cation}>{salt.cation}</span>
                  <span className={styles.anion}>{salt.anion}</span>
                </div>
                <p className={styles.formula}>{salt.formula}</p>
                <p className={styles.saltLabel}>{salt.name}</p>
              </Link>
            ))}
          </div>

          <RevisionList salts={examSalts} />
        </section>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const salts = getHomepageSalts().map(toHomeSalt);
  const examSalts = getFeaturedSaltPages().map((s) => ({
    id: s.id,
    name: s.name,
    formula: s.formula,
  }));
  return {
    props: { salts, examSalts },
    revalidate: 3600,
  };
};
