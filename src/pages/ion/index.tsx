import { GetStaticProps } from "next";
import HubPage, { HubCard } from "@/components/HubPage";
import { IONS_CONTENT } from "@/data/content";

const card = (i: (typeof IONS_CONTENT)[number]): HubCard => ({
  href: `/ion/${i.slug}`,
  title: `${i.formula} ${i.name}`,
  text: i.quickAnswer.a,
});

export default function IonHub({ cations, anions }: { cations: HubCard[]; anions: HubCard[] }) {
  return (
    <HubPage
      path="/ion"
      title="Tests for Every Cation and Anion | Confirmatory Tests, Class 12 Salt Analysis"
      heading="Tests for every ion"
      lead="Pick an ion to get its confirmatory test, observation table, equations and viva. These are the basic radicals (cations) and acidic radicals (anions) in the CBSE and ISC salt analysis scheme."
      description="Confirmatory tests for every cation and anion in Class 12 salt analysis: NH₄⁺, Pb²⁺, Cu²⁺, Al³⁺, Fe³⁺, Zn²⁺, Ba²⁺, Ca²⁺, Mg²⁺, Cl⁻, SO₄²⁻, NO₃⁻, CO₃²⁻ and more."
      keywords="confirmatory test for cations, confirmatory test for anions, test for ions, basic radical, acidic radical, salt analysis class 12"
      groups={[
        { title: "Cations (basic radicals)", cards: cations },
        { title: "Anions (acidic radicals)", cards: anions },
      ]}
    />
  );
}

export const getStaticProps: GetStaticProps = async () => ({
  props: {
    cations: IONS_CONTENT.filter((i) => i.kind === "cation").sort((a, b) => Number(b.inSyllabus) - Number(a.inSyllabus)).map(card),
    anions: IONS_CONTENT.filter((i) => i.kind === "anion").sort((a, b) => Number(b.inSyllabus) - Number(a.inSyllabus)).map(card),
  },
});
