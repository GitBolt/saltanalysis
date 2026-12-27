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
  VivaList,
  breadcrumbJsonLd,
  learningJsonLd,
} from "@/components/ContentBlocks";
import { TESTS_CONTENT, ionLinksFor, saltsWithIon, testBySlug } from "@/data/content";
import { contentDate } from "@/utils/listing";
import type { NamedTest } from "@/types/content";

interface TestPageProps {
  test: NamedTest;
  ions: Array<{ href: string; label: string }>;
  salts: SaltLink[];
  others: Array<{ href: string; label: string }>;
}

export default function TestPage({ test, ions, salts, others }: TestPageProps) {
  const path = `/test/${test.slug}`;
  const url = `https://saltanalysis.com${path}`;
  const detects = test.detects.join(", ");
  const title = `${test.name} for ${detects}: Procedure, Observation, Equation | Salt Analysis`;
  const description = `${test.quickAnswer.a} Procedure, reagents, equations, precautions and viva for the ${test.name.toLowerCase()}.`.slice(
    0,
    300
  );
  const crumbs = [
    { href: "/", label: "Salt Analysis" },
    { href: "/test", label: "Tests" },
    { href: path, label: test.name },
  ];

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: test.name,
    description: test.summary,
    inLanguage: "en-IN",
    supply: test.reagents.map((r) => ({ "@type": "HowToSupply", name: r })),
    step: test.procedure.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text,
    })),
  };

  return (
    <Layout
      title={title}
      description={description}
      canonicalUrl={url}
      keywords={`${test.name}, ${test.aka.join(", ")}, ${detects}, salt analysis, class 12 practical`}
      markdownUrl={`${url}.md`}
      faqs={[test.quickAnswer, ...test.viva]}
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        howTo,
        learningJsonLd({
          url,
          name: title,
          description,
          about: test.name,
          dateModified: contentDate("test"),
          citation: NCERT_CITATION,
        }),
      ]}
    >
      <main className={styles.page}>
        <Breadcrumbs items={crumbs} />
        <h1>{test.name}</h1>
        <QuickAnswer item={test.quickAnswer} />
        <p className={styles.lead}>{test.summary}</p>
        <NcertNote section="test" />

        <ul className={styles.facts}>
          <li>
            <span className={styles.factLabel}>Detects</span>
            {detects}
          </li>
          <li>
            <span className={styles.factLabel}>Positive result</span>
            {test.observation}
          </li>
        </ul>

        <ShareBar
          text={`${test.name}: procedure, observation and equations`}
          path={path}
          floating
        />

        <Section title="Reagents">
          <ul>
            {test.reagents.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Section>

        <Section title="Procedure">
          <ol>
            {test.procedure.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Section>

        <Section title="Observation">
          <p>{test.observation}</p>
        </Section>

        <Section title="Equations">
          <Equations items={test.equations} />
        </Section>

        <Section title="Why it works">
          <p>{test.principle}</p>
        </Section>

        <Section title="Precautions">
          <ul>
            {test.precautions.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Section>

        <Section title={`Viva questions on the ${test.name.toLowerCase()}`}>
          <VivaList items={test.viva} />
        </Section>

        {ions.length > 0 && (
          <Section title="Ions it detects">
            <PillLinks links={ions} />
          </Section>
        )}

        {salts.length > 0 && (
          <Section title="Salts where you use it">
            <SaltLinks salts={salts} source="test_page" />
          </Section>
        )}

        <Section title="Other tests">
          <PillLinks links={others} />
          <p className={styles.note}>
            All tests on one page: the <Link href="/salt-analysis-chart">salt analysis chart</Link>.
          </p>
        </Section>
      </main>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: TESTS_CONTENT.map((t) => ({ params: { slug: t.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<TestPageProps> = async ({ params }) => {
  const test = testBySlug(params?.slug as string);
  if (!test) return { notFound: true };
  const seen = new Set<string>();
  const salts = test.detects
    .flatMap((f) => saltsWithIon(f, 6))
    .filter((s) => (seen.has(s.id) ? false : (seen.add(s.id), true)))
    .slice(0, 12);
  return {
    props: {
      test,
      ions: ionLinksFor(test.detects),
      salts,
      others: TESTS_CONTENT.filter((t) => t.slug !== test.slug).map((t) => ({
        href: `/test/${t.slug}`,
        label: t.name,
      })),
    },
  };
};
