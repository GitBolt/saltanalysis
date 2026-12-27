import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Layout, { NCERT_CITATION } from "@/components/Layout";
import ShareBar from "@/components/ShareBar";
import NcertNote from "@/components/NcertNote";
import styles from "@/styles/Content.module.css";
import {
  Breadcrumbs,
  PillLinks,
  QuickAnswer,
  SaltLinks,
  SaltLink,
  Section,
  VivaList,
  breadcrumbJsonLd,
  howToJsonLd,
  learningJsonLd,
} from "@/components/ContentBlocks";
import { GROUPS_CONTENT, groupBySlug, ionByFormula, saltsWithIon } from "@/data/content";
import { contentDate } from "@/utils/listing";
import type { GroupContent } from "@/types/content";

interface GroupPageProps {
  group: GroupContent;
  ions: Array<{ href: string; label: string; formula: string }>;
  salts: SaltLink[];
  others: Array<{ href: string; label: string }>;
}

export default function GroupPage({ group, ions, salts, others }: GroupPageProps) {
  const path = `/group/${group.slug}`;
  const url = `https://saltanalysis.com${path}`;
  const ionList = group.ions.join(", ");
  const title = `${group.name} Cations (${ionList}): Group Reagent and Tests | Salt Analysis`;
  const description = `${group.quickAnswer.a} Precipitates, procedure, principle and viva for ${group.name} in Class 12 salt analysis.`.slice(
    0,
    300
  );
  const crumbs = [
    { href: "/", label: "Salt Analysis" },
    { href: "/group", label: "Cation groups" },
    { href: path, label: group.name },
  ];
  const ionHref = (formula: string) => ions.find((i) => i.formula === formula)?.href;

  return (
    <Layout
      title={title}
      description={description}
      canonicalUrl={url}
      keywords={`${group.name} cations, ${group.name} reagent, ${ionList}, cation analysis, salt analysis class 12`}
      markdownUrl={`${url}.md`}
      faqs={[group.quickAnswer, ...group.viva]}
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        howToJsonLd({
          name: `${group.name} cation analysis (${ionList})`,
          description: group.summary,
          supply: [group.reagent],
          steps: group.procedure.map((text) => ({ text })),
        }),
        learningJsonLd({
          url,
          name: title,
          description,
          about: `${group.name} cations`,
          dateModified: contentDate("group"),
          citation: NCERT_CITATION,
        }),
      ]}
    >
      <main className={styles.page}>
        <Breadcrumbs items={crumbs} />
        <h1>
          {group.name} cations: {ionList}
        </h1>
        <QuickAnswer item={group.quickAnswer} />
        <p className={styles.lead}>{group.summary}</p>
        <NcertNote section="group" />

        <ul className={styles.facts}>
          <li>
            <span className={styles.factLabel}>Group reagent</span>
            {group.reagent}
          </li>
          <li>
            <span className={styles.factLabel}>Condition</span>
            {group.condition}
          </li>
        </ul>

        <ShareBar text={`${group.name} cations: reagent, precipitates and viva`} path={path} floating />

        <Section title="What precipitates">
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Ion</th>
                  <th>Precipitate with the group reagent</th>
                </tr>
              </thead>
              <tbody>
                {group.precipitates.map((p) => {
                  const href = ionHref(p.formula);
                  return (
                    <tr key={p.formula}>
                      <td>{href ? <Link href={href}>{p.formula}</Link> : p.formula}</td>
                      <td>{p.precipitate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Why this reagent works">
          <p>{group.principle}</p>
        </Section>

        <Section title="Procedure">
          <ol>
            {group.procedure.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Section>

        <Section title="Common mistakes">
          <ul>
            {group.mistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </Section>

        <Section title={`Viva questions on ${group.name}`}>
          <VivaList items={group.viva} />
        </Section>

        {salts.length > 0 && (
          <Section title={`${group.name} salts`}>
            <SaltLinks salts={salts} source="group_page" />
          </Section>
        )}

        <Section title="Other groups">
          <PillLinks links={others} />
          <p className={styles.note}>
            Full scheme in order: <Link href="/how-to-do-salt-analysis">how to do salt analysis</Link>.
          </p>
        </Section>
      </main>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: GROUPS_CONTENT.map((g) => ({ params: { slug: g.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<GroupPageProps> = async ({ params }) => {
  const group = groupBySlug(params?.slug as string);
  if (!group) return { notFound: true };
  const ions = group.ions
    .map((f) => ionByFormula(f))
    .filter(Boolean)
    .map((ion) => ({ href: `/ion/${ion!.slug}`, label: `${ion!.formula} ${ion!.name}`, formula: ion!.formula }));
  const seen = new Set<string>();
  const salts = group.ions
    .flatMap((f) => saltsWithIon(f, 8))
    .filter((s) => (seen.has(s.id) ? false : (seen.add(s.id), true)))
    .slice(0, 16);
  return {
    props: {
      group,
      ions,
      salts,
      others: GROUPS_CONTENT.filter((g) => g.slug !== group.slug).map((g) => ({
        href: `/group/${g.slug}`,
        label: g.name,
      })),
    },
  };
};
