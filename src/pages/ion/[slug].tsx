import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Layout, { NCERT_CITATION } from "@/components/Layout";
import ShareBar from "@/components/ShareBar";
import NcertNote from "@/components/NcertNote";
import styles from "@/styles/Content.module.css";
import {
  Breadcrumbs,
  Equations,
  PillLinks,
  QuickAnswer,
  SaltLinks,
  SaltLink,
  Section,
  TestTable,
  VivaList,
  breadcrumbJsonLd,
  learningJsonLd,
} from "@/components/ContentBlocks";
import { GROUP_NAMES } from "@/data/group-names";
import {
  IONS_CONTENT,
  ionBySlug,
  saltsWithIon,
  testLinks,
} from "@/data/content";
import { getIonByFormula } from "@/data/salts";
import { contentDate } from "@/utils/listing";
import type { IonContent } from "@/types/content";
import type { Test } from "@/types/ions";

interface IonPageProps {
  ion: IonContent;
  tests: Test[];
  salts: SaltLink[];
  testLinkList: Array<{ href: string; label: string }>;
  siblings: Array<{ href: string; label: string }>;
}

const ANION_CLASS_LABEL: Record<string, string> = {
  "dilute-acid": "Dilute H₂SO₄ test (preliminary)",
  "conc-acid": "Conc. H₂SO₄ test (preliminary)",
  independent: "Independent test on the extract",
  extra: "Outside the school scheme",
};

export default function IonPage({ ion, tests, salts, testLinkList, siblings }: IonPageProps) {
  const path = `/ion/${ion.slug}`;
  const url = `https://saltanalysis.com${path}`;
  const kindLabel = ion.kind === "cation" ? "Cation (basic radical)" : "Anion (acidic radical)";
  const placement =
    ion.kind === "cation"
      ? ion.group
        ? GROUP_NAMES[ion.group]
        : "No group: tested directly"
      : ANION_CLASS_LABEL[ion.anionClass ?? "extra"];
  const title = `Test for ${ion.name} (${ion.formula}): Confirmatory Test | Salt Analysis`;
  const description = `${ion.quickAnswer.a} Tests, observations, equations and viva for ${ion.formula} in Class 12 salt analysis.`.slice(
    0,
    300
  );
  const crumbs = [
    { href: "/", label: "Salt Analysis" },
    { href: "/ion", label: "Ions" },
    { href: path, label: `${ion.formula} ${ion.name}` },
  ];

  return (
    <Layout
      title={title}
      description={description}
      canonicalUrl={url}
      keywords={`${ion.name}, ${ion.formula}, test for ${ion.name.toLowerCase()}, confirmatory test for ${ion.formula}, salt analysis, class 12`}
      markdownUrl={`${url}.md`}
      faqs={[ion.quickAnswer, ...ion.viva]}
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        learningJsonLd({
          url,
          name: title,
          description,
          about: `${ion.name} (${ion.formula})`,
          dateModified: contentDate("ion"),
          citation: NCERT_CITATION,
        }),
      ]}
    >
      <main className={styles.page}>
        <Breadcrumbs items={crumbs} />
        <h1>
          Test for {ion.name} ({ion.formula})
        </h1>
        <QuickAnswer item={ion.quickAnswer} />
        <p className={styles.lead}>{ion.summary}</p>
        <NcertNote section="ion" />

        <ul className={styles.facts}>
          <li>
            <span className={styles.factLabel}>Type</span>
            {kindLabel}
          </li>
          <li>
            <span className={styles.factLabel}>
              {ion.kind === "cation" ? "Group" : "Detected by"}
            </span>
            {ion.kind === "cation" && ion.group ? (
              <Link href={`/group/${ion.group}`}>{placement}</Link>
            ) : (
              placement
            )}
          </li>
          <li>
            <span className={styles.factLabel}>NCERT practical list</span>
            {ion.inSyllabus ? "In the NCERT ion list" : "Not in the NCERT list"}
          </li>
        </ul>

        <ShareBar
          text={`Test for ${ion.formula} (${ion.name}) with the confirmatory test and viva`}
          path={path}
          floating
        />

        <Section title={`How to spot ${ion.formula}`}>
          <ul>
            {ion.clues.map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ul>
        </Section>

        <Section title={`Tests for ${ion.formula}: experiment, observation, inference`}>
          <TestTable tests={tests} />
        </Section>

        <Section title="Equations">
          <Equations items={ion.equations} />
        </Section>

        {testLinkList.length > 0 && (
          <Section title="Named tests used">
            <PillLinks links={testLinkList} />
          </Section>
        )}

        {salts.length > 0 && (
          <Section title={`Salts with ${ion.formula}`}>
            <SaltLinks salts={salts} source="ion_page" />
          </Section>
        )}

        <Section title="Common mistakes">
          <ul>
            {ion.mistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </Section>

        <Section title={`Viva questions on ${ion.formula}`}>
          <VivaList items={ion.viva} />
        </Section>

        <Section title={ion.kind === "cation" ? "Other cations" : "Other anions"}>
          <PillLinks links={siblings} />
          <p className={styles.note}>
            Printing a summary? Get the one-page{" "}
            <Link href="/salt-analysis-chart">salt analysis chart</Link>.
          </p>
        </Section>
      </main>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: IONS_CONTENT.map((ion) => ({ params: { slug: ion.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<IonPageProps> = async ({ params }) => {
  const ion = ionBySlug(params?.slug as string);
  if (!ion) return { notFound: true };
  return {
    props: {
      ion,
      tests: getIonByFormula(ion.formula)?.tests ?? [],
      salts: saltsWithIon(ion.formula),
      testLinkList: testLinks(ion.tests),
      siblings: IONS_CONTENT.filter((i) => i.kind === ion.kind && i.slug !== ion.slug).map(
        (i) => ({ href: `/ion/${i.slug}`, label: i.formula })
      ),
    },
  };
};
