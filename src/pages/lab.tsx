import { useEffect, useMemo, useState } from "react";
import Layout, { AUTHOR_ID, ORG_ID } from "@/components/Layout";
import styles from "@/styles/Combine.module.css";
import Link from "next/link";
import { calculateSaltFormula } from "@/utils/formula";
import { Ion } from "@/types/ions";
import IonList from "@/components/IonList";
import SaltResult from "@/components/SaltResult";
import { searchSalts } from "@/utils/searchSalts";
import { trackEvent } from "@/utils/mixpanel";
import { breadcrumbJsonLd } from "@/components/ContentBlocks";
import { contentDate } from "@/utils/listing";

const crumbs = [
  { href: "/", label: "Salt Analysis" },
  { href: "/lab", label: "Create a salt" },
];

export default function Combine() {
  const [anions, setAnions] = useState<Ion[]>([]);
  const [cations, setCations] = useState<Ion[]>([]);
  const [selectedAnion, setSelectedAnion] = useState<Ion | null>(null);
  const [selectedCation, setSelectedCation] = useState<Ion | null>(null);
  const [salt, setSalt] = useState<string | null>(null);
  const [anionSearch, setAnionSearch] = useState("");
  const [cationSearch, setCationSearch] = useState("");
  const [saltSearch, setSaltSearch] = useState("");

  useEffect(() => {
    fetch("/anions.json")
      .then((response) => response.json())
      .then((data) => setAnions(data));
    fetch("/cations.json")
      .then((response) => response.json())
      .then((data) => setCations(data));
  }, []);

  const handleCombine = (ion: Ion, isAnion: boolean) => {
    trackEvent("Ion Selected", {
      ion_type: isAnion ? "anion" : "cation",
      ion_name: ion.name,
      formula: ion.formula,
      category: ion.category,
      search_active: Boolean(isAnion ? anionSearch : cationSearch),
    });

    if (isAnion) {
      setSelectedAnion(ion);
      if (selectedCation) {
        const saltFormula = calculateSaltFormula(selectedCation, ion);
        setSalt(saltFormula);
        trackEvent("Salt Created", {
          cation: selectedCation.formula,
          anion: ion.formula,
          formula: saltFormula,
        });
      }
    } else {
      setSelectedCation(ion);
      if (selectedAnion) {
        const saltFormula = calculateSaltFormula(ion, selectedAnion);
        setSalt(saltFormula);
        trackEvent("Salt Created", {
          cation: ion.formula,
          anion: selectedAnion.formula,
          formula: saltFormula,
        });
      }
    }
  };

  const saltHits = useMemo(
    () => searchSalts(saltSearch, cations, anions),
    [saltSearch, cations, anions]
  );

  const filteredAnions = anions.filter(
    (ion) =>
      ion.name.toLowerCase().includes(anionSearch.toLowerCase()) ||
      ion.formula.toLowerCase().includes(anionSearch.toLowerCase())
  );

  const filteredCations = cations.filter(
    (ion) =>
      ion.name.toLowerCase().includes(cationSearch.toLowerCase()) ||
      ion.formula.toLowerCase().includes(cationSearch.toLowerCase())
  );

  return (
    <Layout
      title="Create a Salt and View Its Analysis | Salt Analysis"
      description="Search by salt name (lead acetate, NH4Cl) or pick a cation and anion."
      canonicalUrl="https://saltanalysis.com/lab"
      keywords="create salt, lead acetate, ammonium chloride, cation anion combination, salt analysis practical, CBSE chemistry practical, virtual salt analysis lab"
      markdownUrl="https://saltanalysis.com/lab.md"
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Salt Analysis Lab",
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          url: "https://saltanalysis.com/lab",
          dateModified: contentDate("lab"),
          author: { "@id": AUTHOR_ID },
          publisher: { "@id": ORG_ID },
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          description:
            "Pick any cation and anion to build a salt and open its qualitative analysis: preliminary tests, anion and cation tables, confirmatory tests and a flowchart.",
          audience: { "@type": "EducationalAudience", educationalRole: "student" },
        },
        {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Salt Analysis Lab",
          url: "https://saltanalysis.com/lab",
          learningResourceType: "Interactive resource",
          educationalLevel: ["CBSE Class 11", "CBSE Class 12", "ISC Class 12"],
          educationalUse: "practical",
          inLanguage: "en-IN",
          isAccessibleForFree: true,
          dateModified: contentDate("lab"),
          author: { "@id": AUTHOR_ID },
          publisher: { "@id": ORG_ID },
        },
      ]}
    >
      <div className={styles.labContainer}>
        <h1 className={styles.title}>Create a salt</h1>
        <p className={styles.subtitle}>
          Search by name, or click a cation and an anion. Same tests as the{" "}
          <Link href="/how-to-do-salt-analysis">qualitative analysis scheme</Link>.
        </p>
        <label className={styles.saltSearchLabel} htmlFor="salt-search">
          Search by salt name
        </label>
        <input
          id="salt-search"
          type="search"
          value={saltSearch}
          onChange={(event) => setSaltSearch(event.target.value)}
          placeholder="lead acetate, NH4Cl, alum, copper sulphate…"
          className={styles.saltSearchInput}
        />
        {saltHits.length > 0 && (
          <ul className={styles.saltHits}>
            {saltHits.map((hit) => (
              <li key={hit.id}>
                <Link
                  href={hit.url}
                  onClick={() =>
                    trackEvent("Salt Selected", {
                      source: "lab_salt_search",
                      formula: hit.formula,
                      salt_name: hit.name,
                    })
                  }
                >
                  {hit.name} ({hit.formula})
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div className={styles.ionListsContainer}>
          <IonList
            title="Cations"
            ions={filteredCations}
            selectedIon={selectedCation}
            onIonSelect={(ion) => handleCombine(ion, false)}
            searchValue={cationSearch}
            onSearchChange={(e) => setCationSearch(e.target.value)}
            className={styles.ionListColumn}
          />
          <div className={styles.centerColumn}>
            <SaltResult
              selectedCation={selectedCation}
              selectedAnion={selectedAnion}
              salt={salt}
            />
          </div>
          <IonList
            title="Anions"
            ions={filteredAnions}
            selectedIon={selectedAnion}
            onIonSelect={(ion) => handleCombine(ion, true)}
            searchValue={anionSearch}
            onSearchChange={(e) => setAnionSearch(e.target.value)}
            className={styles.ionListColumn}
          />
        </div>

        <section className={styles.labGuide}>
          <h2>How to use the salt analysis lab</h2>
          <p>
            Every inorganic salt in the practical is one cation (the basic radical) and one anion (the
            acidic radical). Pick a cation from the left list and an anion from the right list, or type a
            name such as lead acetate, NH4Cl or alum into the search box. The lab writes the correct
            formula, for example Al₂(SO₄)₃ rather than Al(SO₄), and opens the full analysis: physical
            examination, preliminary tests, the anion table, the cation group table, confirmatory tests,
            ionic equations and viva questions. The same page has a flowchart you can show in the
            practical and a print button for your file.
          </p>
          <h3>What the analysis follows</h3>
          <p>
            The tables follow the CBSE and ISC qualitative analysis scheme. Anions are found first: dilute
            H₂SO₄ shows carbonate, sulphide, sulphite, nitrite and acetate; conc. H₂SO₄ shows chloride,
            bromide, iodide, nitrate and oxalate; sulphate and phosphate need their own tests. Cations are
            then found group by group, from <Link href="/group/zero">Group 0</Link> (ammonium, with NaOH
            and Nessler&rsquo;s reagent) through <Link href="/group/1">Group I</Link> (dilute HCl),{" "}
            <Link href="/group/2">Group II</Link> (H₂S in acid), <Link href="/group/3">Group III</Link>{" "}
            (NH₄Cl and NH₄OH), <Link href="/group/4">Group IV</Link> (H₂S in ammoniacal solution) and{" "}
            <Link href="/group/5">Group V</Link> (ammonium carbonate) to <Link href="/group/6">Group VI</Link>{" "}
            (magnesium). You stop at the first group that gives a precipitate.
          </p>
          <h3>Real salts and impossible ones</h3>
          <p>
            The lab lets you combine any pair so you can see how each ion is tested. Some pairs are not
            stable salts you will ever be handed, such as copper(II) iodide or aluminium carbonate. Those
            pages say so at the top. For the salts examiners actually give, start with the{" "}
            <Link href="/">common salts</Link> list, look up a single ion on the{" "}
            <Link href="/ion">ion test pages</Link>, or keep the one-page{" "}
            <Link href="/salt-analysis-chart">salt analysis chart</Link> open while you work.
          </p>
          <h3>Practise before the exam</h3>
          <p>
            Knowing the tables is half the practical. The other half is choosing tests in the right order
            on a salt you do not know. <Link href="/exam">Exam Mode</Link> gives you a random unknown salt,
            shows the observation for each test you run, and checks your cation and anion at the end.
          </p>
          <p>
            <Link
              href="/exam"
              className={styles.examCta}
              onClick={() => trackEvent("Exam Mode Opened", { source: "lab_guide" })}
            >
              Try Exam Mode on an unknown salt
            </Link>
          </p>
        </section>
      </div>
    </Layout>
  );
}
