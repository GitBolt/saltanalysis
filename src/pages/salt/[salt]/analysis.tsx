import React, { useLayoutEffect, useState } from "react";
import { GetStaticProps, GetStaticPaths } from "next";
import styles from "@/styles/Analysis.module.css";
import { formulaToUrl, normalizeSaltId } from "@/utils/encoders";
import { Ion, Test, SaltWriteup, VivaItem } from "@/types/ions";
import Layout from "@/components/Layout";
import { howToJsonLd } from "@/components/ContentBlocks";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  getAllSalts,
  getRelatedSaltPages,
  getSaltById,
} from "@/data/salts";
import { getWriteup } from "@/data/writeups";
import { getSaltPrelims } from "@/utils/prelims";
import { trackEvent } from "@/utils/mixpanel";
import { getFeaturedSalt } from "@/data/featured";
import { contentDate, isUnlistedSaltId } from "@/utils/listing";
import ShareBar from "@/components/ShareBar";
import RevisionToggle from "@/components/RevisionToggle";
import MiniQuiz, { MiniQuizQuestion } from "@/components/MiniQuiz";
import { buildMiniQuiz } from "@/utils/miniQuiz";
import NcertNote from "@/components/NcertNote";
import practice from "@/styles/Practice.module.css";
import { getSaltColour, getSaltOdour } from "@/utils/prelims";
import { examSaltIds, ionByFormula, testLinks, GROUP_NAMES } from "@/data/content";

const SaltAnalysisFlow = dynamic(() => import("@/components/SaltAnalysisFlow"), {
  ssr: false,
});

interface AnalysisProps {
  anion: Ion;
  cation: Ion;
  salt: {
    id: string;
    name: string;
    formula: string;
    description: string;
  };
  writeup: SaltWriteup | null;
  related: Array<{
    id: string;
    name: string;
    formula: string;
  }>;
  examIds: string[];
  quiz: MiniQuizQuestion[];
  learn: Array<{ href: string; label: string }>;
  answer: VivaItem | null;
}

const renderTests = (tests: Test[]) => {
  let isConfirmatoryHeaderRendered = false;

  return tests.map((test, index) => (
    <React.Fragment key={`${test.name || test.experiment}-${index}`}>
      {test.confirmatory && !isConfirmatoryHeaderRendered && (
        <tr>
          <td className={styles.confirmatoryTest} colSpan={3}>
            <span className={styles.underline}>
              Confirmatory Test
              {tests.filter((item) => item.confirmatory).length > 1 ? "s" : ""}
            </span>
          </td>
        </tr>
      )}
      {test.confirmatory && (isConfirmatoryHeaderRendered = true)}
      <tr>
        <td>
          {test.confirmatory && test.name && (
            <>
              <b className={styles.blueUnderline}>{test.name}</b>
              <br />
            </>
          )}
          {test.experiment}
        </td>
        <td>{test.observation}</td>
        <td>{test.inference}</td>
      </tr>
    </React.Fragment>
  ));
};

const TestTable = ({ tests }: { tests: Test[] }) => (
  <table className={styles.testTable}>
    <thead>
      <tr>
        <th>Experiment</th>
        <th>Observation</th>
        <th>Inference</th>
      </tr>
    </thead>
    <tbody>{renderTests(tests)}</tbody>
  </table>
);

const EquationList = ({ equations }: { equations: string[] }) => {
  if (!equations.length) return null;
  return (
    <ul className={styles.blueText}>
      {equations.map((equation) => (
        <li key={equation}>{equation}</li>
      ))}
    </ul>
  );
};

const Analysis: React.FC<AnalysisProps> = ({
  anion,
  cation,
  salt,
  writeup,
  related,
  examIds,
  quiz,
  learn,
  answer,
}) => {
  const [isNotebookTheme, setIsNotebookTheme] = useState(false);
  const [showFlow, setShowFlow] = useState(false);
  const prelims = getSaltPrelims(cation, anion);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("notebook", isNotebookTheme);
    return () => {
      document.documentElement.classList.remove("notebook");
    };
  }, [isNotebookTheme]);

  const getFlowUrl = () =>
    `/salt/${formulaToUrl(cation.formula, anion.formula)}/flow`;

  const trackSaltAction = (event: string, properties = {}) => {
    trackEvent(event, {
      salt_name: salt.name,
      formula: salt.formula,
      cation: cation.formula,
      anion: anion.formula,
      ...properties,
    });
  };

  const title = `${salt.name} (${salt.formula}) Salt Analysis | Class 12 CBSE Practical`;
  const featured = getFeaturedSalt(cation.formula, anion.formula);
  const unlisted = isUnlistedSaltId(salt.id);
  const canonicalUrl = `https://saltanalysis.com/salt/${encodeURI(salt.id)}/analysis`;
  const listedFaqs: VivaItem[] = !unlisted
    ? [...(answer ? [answer] : []), ...(writeup?.viva ?? [])]
    : [];
  const precautionsList = writeup?.precautions ?? [
    "Handle the chemicals with care.",
    "Don't use excess of chemicals.",
    "Keep the mouth of the test tube away from the face.",
  ];
  const summarizeTests = (tests: Test[]) =>
    tests
      .map(
        (t) =>
          `${t.name ? `${t.name}: ` : ""}${t.experiment} — ${t.observation} (${t.inference})`
      )
      .join("; ");
  const saltHowTo = !unlisted
    ? howToJsonLd({
        name: `${salt.name} (${salt.formula}) Salt Analysis`,
        description: `Systematic qualitative analysis of ${salt.name} (${salt.formula}) for ${cation.formula} cation and ${anion.formula} anion.`,
        steps: [
          {
            name: "Preliminary Test",
            text: writeup
              ? summarizeTests(writeup.prelims)
              : `Colour: ${prelims.color}. Odour: ${prelims.odor}. State: ${prelims.texture}. Solubility: ${prelims.solubility}.`,
          },
          {
            name: `Test of Anion (${anion.formula})`,
            text: summarizeTests(writeup?.anionTests ?? anion.tests),
          },
          {
            name: `Test of Cation (${cation.formula})`,
            text: summarizeTests(writeup?.cationTests ?? cation.tests),
          },
          {
            name: "Result",
            text: `The given salt contains ${cation.formula} as the cation (basic radical) and ${anion.formula} as the anion (acidic radical). The salt is ${salt.name} (${salt.formula}).`,
          },
          {
            name: "Precautions",
            text: precautionsList.join(" "),
          },
        ],
      })
    : undefined;

  return (
    <Layout
      title={title}
      description={`Qualitative analysis of ${salt.name} (${salt.formula}). Preliminary tests, anion and cation tables, confirmatory tests, equations, viva.`}
      canonicalUrl={canonicalUrl}
      keywords={`${salt.name}, ${salt.formula}, salt analysis, class 12, CBSE practical, ISC, qualitative analysis, ${cation.name}, ${anion.name}${featured ? `, ${featured.aliases.join(", ")}` : ""}`}
      markdownUrl={!unlisted ? `${canonicalUrl}.md` : undefined}
      faqs={listedFaqs}
      extraJsonLd={saltHowTo}
      robots={unlisted ? "noindex, follow" : undefined}
      salt={{
        name: salt.name,
        formula: salt.formula,
        description: salt.description,
        cation: {
          name: cation.name,
          formula: cation.formula,
        },
        anion: {
          name: anion.name,
          formula: anion.formula,
        },
        aliases: featured?.aliases,
        modifiedTime: contentDate("salt"),
        tags: [
          "salt analysis",
          "CBSE practical",
          salt.name,
          cation.name,
          anion.name,
        ],
      }}
    >
      <div
        className={`${styles.notebook} ${isNotebookTheme ? styles.lightTheme : ""}`}
      >
        <div className={`${styles.topBar} ${styles.noPrint}`}>
          <button
            type="button"
            className={styles.printChip}
            onClick={() => {
              trackSaltAction("Print Clicked", { source: "analysis_page" });
              window.print();
            }}
          >
            Print PDF
          </button>
          <div className={styles.themeToggle}>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={isNotebookTheme}
                onChange={() => {
                  const enabled = !isNotebookTheme;
                  setIsNotebookTheme(enabled);
                  trackSaltAction("Theme Changed", {
                    theme: enabled ? "notebook" : "dark",
                  });
                }}
              />
              <span className={styles.slider}></span>
            </label>
            <span>Notebook</span>
          </div>
        </div>

        <h1 className={styles.experimentTitle}>
          {salt.name} ({salt.formula})
        </h1>
        {answer && (
          <div className={practice.answer}>
            <h2>{answer.q}</h2>
            <p>{answer.a}</p>
          </div>
        )}
        {unlisted && (
          <p className={styles.unlistedNote}>
            Heads up: {salt.formula} is not a stable salt you will be given in a
            school practical. The tables below are the general ion tests, built
            from the two ions. For a real exam salt, see the{" "}
            <Link href="/how-to-do-salt-analysis">salt list</Link>.
          </p>
        )}

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Aim</h2>
          <p className={styles.blueText}>
            To analyse the given inorganic salt for one acidic and one basic
            radical.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Preliminary Test</h2>
          {writeup ? (
            <TestTable tests={writeup.prelims} />
          ) : (
            <ul className={styles.blueText}>
              <li>Colour: {prelims.color}</li>
              <li>Odour: {prelims.odor}</li>
              <li>State: {prelims.texture}</li>
              <li>Solubility: {prelims.solubility}</li>
            </ul>
          )}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Test of Anion ({anion.formula})</h2>
          <TestTable tests={writeup?.anionTests ?? anion.tests} />
          {writeup && (
            <>
              <h3 className={styles.subHeading}>Ionic equations</h3>
              <EquationList equations={writeup.anionEquations} />
            </>
          )}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Test of Cation ({cation.formula})</h2>
          <TestTable tests={writeup?.cationTests ?? cation.tests} />
          {writeup && (
            <>
              <h3 className={styles.subHeading}>Ionic equations</h3>
              <EquationList equations={writeup.cationEquations} />
            </>
          )}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Result</h2>
          <p className={styles.blueText}>
            The given salt contains {cation.formula} as the cation (basic radical)
            and {anion.formula} as the anion (acidic radical). The salt is {salt.name}{" "}
            ({salt.formula}).
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Precautions</h2>
          <ol className={styles.blueText}>
            {(writeup?.precautions ?? [
              "Handle the chemicals with care.",
              "Don't use excess of chemicals.",
              "Keep the mouth of the test tube away from the face.",
            ]).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className={`${styles.footerTools} ${styles.noPrint}`}>
          {!unlisted && (
            <RevisionToggle saltId={salt.id} saltName={salt.name} examSaltIds={examIds} />
          )}
          <ShareBar
            text={`${salt.name} (${salt.formula}) salt analysis: full table, equations and viva`}
            path={`/salt/${salt.id}/analysis`}
            placement="salt_bottom"
          />
          {!unlisted && <NcertNote section="salt" />}
        </div>

        {writeup && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Viva voce</h2>
            <ol className={styles.vivaList}>
              {writeup.viva.map((item) => (
                <li key={item.q}>
                  <p className={styles.vivaQ}>{item.q}</p>
                  <p className={styles.blueText}>{item.a}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        <MiniQuiz
          saltName={salt.name}
          saltFormula={salt.formula}
          path={`/salt/${salt.id}/analysis`}
          questions={quiz}
        />

        {learn.length > 0 && (
          <div className={`${styles.section} ${styles.noPrint}`}>
            <h2 className={styles.sectionTitle}>Revise the ions and tests</h2>
            <ul className={styles.relatedList}>
              {learn.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {related.length > 0 && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Related salts</h2>
            <ul className={styles.relatedList}>
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/salt/${item.id}/analysis`}
                    onClick={() =>
                      trackSaltAction("Salt Selected", {
                        source: "related_salts",
                        related_formula: item.formula,
                      })
                    }
                  >
                    {item.name} ({item.formula})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {writeup?.hindi && (
          <details className={styles.hindiBlock}>
            <summary>{writeup.hindi.title}</summary>
            {writeup.hindi.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </details>
        )}

        {showFlow && (
          <div className={`${styles.flowWrapper} ${styles.noPrint}`}>
            <div className={styles.flowHeader}>
              <button
                className={styles.flowButton}
                onClick={() => {
                  setShowFlow(false);
                  trackSaltAction("Flow Diagram Hidden", {
                    source: "analysis_page",
                  });
                }}
              >
                Hide Flow Diagram
              </button>
              <Link
                href={getFlowUrl()}
                className={styles.fullscreenButton}
                onClick={() =>
                  trackSaltAction("Flow Diagram Opened", {
                    source: "analysis_fullscreen",
                  })
                }
              >
                <span>Fullscreen</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7" />
                </svg>
              </Link>
            </div>
            <SaltAnalysisFlow
              anion={anion}
              cation={cation}
              paper={isNotebookTheme}
            />
          </div>
        )}

        {!showFlow && (
          <div className={`${styles.buttonContainer} ${styles.noPrint}`}>
            <button
              className={styles.flowButton}
              onClick={() => {
                setShowFlow(true);
                trackSaltAction("Flow Diagram Opened", {
                  source: "analysis_inline",
                });
              }}
            >
              View Flow Diagram
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const salts = getAllSalts();
  const paths = salts.map((salt) => ({
    params: { salt: salt.id },
  }));

  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({
  params,
}) => {
  const saltId = params?.salt as string;
  const normalized = normalizeSaltId(saltId);

  if (saltId !== normalized) {
    return {
      redirect: {
        destination: `/salt/${encodeURI(normalized)}/analysis`,
        permanent: true,
      },
    };
  }

  const salt = getSaltById(normalized);

  if (!salt) {
    return {
      notFound: true,
    };
  }

  const writeup = getWriteup(salt.cation.formula, salt.anion.formula) ?? null;
  const related = getRelatedSaltPages(salt.cation, salt.anion).map((item) => ({
    id: item.id,
    name: item.name,
    formula: item.formula,
  }));

  const cationContent = ionByFormula(salt.cation.formula);
  const anionContent = ionByFormula(salt.anion.formula);
  const learn = [
    cationContent && { href: `/ion/${cationContent.slug}`, label: `Tests for ${cationContent.formula} (${cationContent.name})` },
    anionContent && { href: `/ion/${anionContent.slug}`, label: `Tests for ${anionContent.formula} (${anionContent.name})` },
    cationContent?.group && { href: `/group/${cationContent.group}`, label: `${GROUP_NAMES[cationContent.group]} reagent and precipitates` },
    ...testLinks([...(anionContent?.tests ?? []).slice(0, 2), ...(cationContent?.tests ?? []).slice(0, 2)]).map((t) => ({
      href: t.href,
      label: t.label,
    })),
  ].filter((x): x is { href: string; label: string } => Boolean(x));

  const colour = getSaltColour(salt.cation, salt.anion).toLowerCase();
  const odour = getSaltOdour(salt.cation, salt.anion);
  const answer: VivaItem | null =
    !isUnlistedSaltId(salt.id) && cationContent && anionContent
      ? {
          q: `How do you identify ${salt.name} (${salt.formula}) in salt analysis?`,
          a: `${salt.formula} is a ${colour} salt${odour === "Odourless" ? "" : ` with a ${odour.toLowerCase()} smell`}. Anion ${anionContent.formula}: ${anionContent.quickAnswer.a} Cation ${cationContent.formula}: ${cationContent.quickAnswer.a}`,
        }
      : null;

  return {
    props: {
      answer,
      examIds: examSaltIds(),
      quiz: buildMiniQuiz(
        salt.cation,
        salt.anion,
        salt.formula,
        writeup?.cationTests ?? salt.cation.tests
      ),
      learn: Array.from(new Map(learn.map((l) => [l.href, l])).values()),
      salt: {
        id: salt.id,
        name: salt.name,
        formula: salt.formula,
        description: salt.description,
      },
      anion: salt.anion,
      cation: salt.cation,
      writeup,
      related,
    },
    revalidate: 3600,
  };
};

export default Analysis;
