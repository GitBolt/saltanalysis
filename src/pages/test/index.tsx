import { GetStaticProps } from "next";
import HubPage, { HubCard } from "@/components/HubPage";
import { TESTS_CONTENT } from "@/data/content";

export default function TestHub({ cards }: { cards: HubCard[] }) {
  return (
    <HubPage
      path="/test"
      title="Named Tests in Salt Analysis | Brown Ring, Chromyl Chloride, Nessler's and More"
      heading="Named tests in salt analysis"
      lead="Every named test in the Class 12 scheme: what it detects, the procedure, the positive result, the equation and the viva questions examiners ask."
      description="Brown ring test, chromyl chloride test, Nessler's reagent test, lake test, layer test, flame test and every other named test in Class 12 salt analysis, with procedure and equations."
      keywords="brown ring test, chromyl chloride test, nesslers reagent test, flame test, layer test, blue lake test, salt analysis tests"
      groups={[{ title: "All tests", cards }]}
    />
  );
}

export const getStaticProps: GetStaticProps = async () => ({
  props: {
    cards: TESTS_CONTENT.map((t) => ({
      href: `/test/${t.slug}`,
      title: t.name,
      text: `Detects ${t.detects.join(", ")}. ${t.observation}`,
    })),
  },
});
