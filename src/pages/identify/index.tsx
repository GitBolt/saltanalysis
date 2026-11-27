import { GetStaticProps } from "next";
import HubPage, { HubCard } from "@/components/HubPage";
import { IDENTIFY_CONTENT } from "@/data/content";

export default function IdentifyHub({ cards }: { cards: HubCard[] }) {
  return (
    <HubPage
      path="/identify"
      title="Identify a Salt by Colour or Smell | Salt Analysis"
      heading="Identify a salt by colour or smell"
      lead="The physical examination already narrows the salt down. Pick what you see or smell to get the likely ions and the one test that confirms each."
      description="Identify the salt in your practical from its colour (blue, green, pink, brown, white) or smell (ammonia, vinegar, rotten eggs), with the test that confirms each ion."
      keywords="blue salt in salt analysis, green salt, which salt smells of ammonia, vinegar smell salt, identify salt by colour"
      groups={[{ title: "Colour and smell", cards }]}
    />
  );
}

export const getStaticProps: GetStaticProps = async () => ({
  props: {
    cards: IDENTIFY_CONTENT.map((i) => ({
      href: `/identify/${i.slug}`,
      title: i.title,
      text: i.quickAnswer.a,
    })),
  },
});
