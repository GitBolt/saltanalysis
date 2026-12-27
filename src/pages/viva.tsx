import Layout, { AUTHOR_ID, ORG_ID } from "@/components/Layout";
import styles from "@/styles/Guide.module.css";
import Link from "next/link";
import { VIVA_QUESTIONS } from "@/data/viva";
import { breadcrumbJsonLd } from "@/components/ContentBlocks";
import { contentDate } from "@/utils/listing";

const crumbs = [
  { href: "/", label: "Salt Analysis" },
  { href: "/viva", label: "Salt analysis viva" },
];

export default function VivaPage() {
  return (
    <Layout
      title="Salt Analysis Viva Questions | Class 12 CBSE Practical"
      description="40 Class 12 salt analysis viva questions and answers: Nessler, AgNO₃, lime water, brown ring, Group III, flame tests and precautions."
      canonicalUrl="https://saltanalysis.com/viva"
      keywords="salt analysis viva, class 12 viva, CBSE chemistry practical viva, Nessler, brown ring, lime water"
      markdownUrl="https://saltanalysis.com/viva.md"
      faqs={VIVA_QUESTIONS}
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Salt analysis viva questions",
          educationalLevel: "CBSE Class 12",
          educationalUse: "practice",
          learningResourceType: "Study guide",
          isAccessibleForFree: true,
          inLanguage: "en-IN",
          url: "https://saltanalysis.com/viva",
          dateModified: contentDate("viva"),
          author: { "@id": AUTHOR_ID },
          publisher: { "@id": ORG_ID },
        },
      ]}
    >
      <div className={styles.page}>
        <h1>Salt analysis viva</h1>
        <p className={styles.lead}>
          40 questions on the tests. Written for Class 12 practicals; useful
          anywhere you run qualitative analysis. Print a{" "}
          <Link href="/how-to-do-salt-analysis">salt writeup</Link> with this.
        </p>
        <ol className={styles.viva}>
          {VIVA_QUESTIONS.map((item) => (
            <li key={item.q}>
              <p>
                <strong>{item.q}</strong>
              </p>
              <p>{item.a}</p>
            </li>
          ))}
        </ol>
      </div>
    </Layout>
  );
}
