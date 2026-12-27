import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import ShareBar from "@/components/ShareBar";
import styles from "@/styles/Content.module.css";
import {
  Breadcrumbs,
  PillLinks,
  QuickAnswer,
  Section,
  breadcrumbJsonLd,
  learningJsonLd,
} from "@/components/ContentBlocks";
import { IDENTIFY_CONTENT, identifyBySlug, ionByFormula } from "@/data/content";
import { contentDate } from "@/utils/listing";
import type { IdentifyContent } from "@/types/content";

interface IdentifyPageProps {
  item: IdentifyContent;
  ionHrefs: Record<string, string>;
  others: Array<{ href: string; label: string }>;
}

export default function IdentifyPage({ item, ionHrefs, others }: IdentifyPageProps) {
  const path = `/identify/${item.slug}`;
  const url = `https://saltanalysis.com${path}`;
  const title = `${item.quickAnswer.q} | Salt Analysis`;
  const description = `${item.quickAnswer.a}`.slice(0, 300);
  const crumbs = [
    { href: "/", label: "Salt Analysis" },
    { href: "/identify", label: "Identify a salt" },
    { href: path, label: item.title },
  ];

  return (
    <Layout
      title={title}
      description={description}
      canonicalUrl={url}
      keywords={`${item.title.toLowerCase()}, ${item.quickAnswer.q.toLowerCase()}, salt analysis, identify salt, class 12`}
      markdownUrl={`${url}.md`}
      faqs={[item.quickAnswer]}
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        learningJsonLd({
          url,
          name: title,
          description,
          about: item.title,
          dateModified: contentDate("identify"),
        }),
      ]}
    >
      <main className={styles.page}>
        <Breadcrumbs items={crumbs} />
        <h1>{item.quickAnswer.q}</h1>
        <QuickAnswer item={{ q: "Short answer", a: item.quickAnswer.a }} />
        <p className={styles.lead}>{item.summary}</p>

        <ShareBar text={item.quickAnswer.q} path={path} floating />

        <Section title="Which ion it could be">
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Ion</th>
                  <th>Example salts</th>
                  <th>How to confirm</th>
                </tr>
              </thead>
              <tbody>
                {item.candidates.map((c) => (
                  <tr key={`${c.ion}-${c.examples}`}>
                    <td>{ionHrefs[c.ion] ? <Link href={ionHrefs[c.ion]}>{c.ion}</Link> : c.ion}</td>
                    <td>{c.examples}</td>
                    <td>{c.check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="What to do next">
          <ol>
            {item.nextSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Section>

        <Section title="Identify by another clue">
          <PillLinks links={others} />
          <p className={styles.note}>
            Practise the full scheme on a random salt in <Link href="/exam">Exam Mode</Link>.
          </p>
        </Section>
      </main>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: IDENTIFY_CONTENT.map((i) => ({ params: { slug: i.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<IdentifyPageProps> = async ({ params }) => {
  const item = identifyBySlug(params?.slug as string);
  if (!item) return { notFound: true };
  const ionHrefs: Record<string, string> = {};
  item.candidates.forEach((c) => {
    const ion = ionByFormula(c.ion);
    if (ion) ionHrefs[c.ion] = `/ion/${ion.slug}`;
  });
  return {
    props: {
      item,
      ionHrefs,
      others: IDENTIFY_CONTENT.filter((i) => i.slug !== item.slug).map((i) => ({
        href: `/identify/${i.slug}`,
        label: i.title,
      })),
    },
  };
};
