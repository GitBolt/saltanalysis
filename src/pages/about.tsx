import Link from "next/link";
import Layout from "@/components/Layout";
import styles from "@/styles/Content.module.css";
import { contentDate } from "@/utils/listing";

export default function About() {
  return (
    <Layout
      title="About Salt Analysis | Who Makes It and How the Content Is Checked"
      description="Salt Analysis is a free site for Class 11 and 12 qualitative analysis practicals, built by Aabis. How the tables are written, what they follow, and how to report a mistake."
      canonicalUrl="https://saltanalysis.com/about"
      extraJsonLd={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        url: "https://saltanalysis.com/about",
        name: "About Salt Analysis",
        dateModified: contentDate("about"),
        mainEntity: {
          "@type": "Person",
          name: "Aabis",
          url: "https://aabis.dev",
          sameAs: ["https://aabis.dev", "https://x.com/aabisbuilds"],
        },
      }}
    >
      <main className={styles.page}>
        <h1>About Salt Analysis</h1>
        <p className={styles.lead}>
          Salt Analysis is a free site for the qualitative analysis practical in Class 11 and 12. It has
          a writeup for every common salt, the confirmatory test for every ion, the cation groups, the
          named tests, a printable chart and an unknown-salt simulator.
        </p>

        <section className={styles.section}>
          <h2>Who makes it</h2>
          <p>
            It is built and maintained by <a href="https://aabis.dev">Aabis</a>. It started as a tool to
            write practical files faster and is now used by students across India, mostly a few days
            before the practical exam.
          </p>
        </section>

        <section className={styles.section}>
          <h2>What the content follows</h2>
          <p>
            The tables follow the qualitative analysis scheme in the NCERT Class 11 and 12 chemistry lab
            manuals, which CBSE, ISC and most state boards use: anion tests with dilute and conc. H₂SO₄,
            then cation groups 0 to VI in order, then confirmatory tests. Writeups use the
            Experiment–Observation–Inference format your practical file needs. Formulas are written the
            way examiners expect, for example BaCl₂ and not Ba(Cl)₂.
          </p>
          <p>
            Some ion pairs the <Link href="/lab">lab</Link> can build are not stable salts, such as
            copper(II) iodide. Those pages carry a note and are kept out of search results.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Found a mistake?</h2>
          <p>
            Your teacher&rsquo;s method may differ slightly from the one here, and that is fine. If
            something is chemically wrong, message <a href="https://x.com/aabisbuilds">@aabisbuilds</a>{" "}
            with the page link and it will be fixed.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Privacy</h2>
          <p>
            There are no accounts. The site counts page views and button taps anonymously to see which
            pages help. Your revision checklist and Exam Mode score are stored only in your browser.
          </p>
        </section>
      </main>
    </Layout>
  );
}
