import { GetStaticProps } from "next";
import HubPage, { HubCard } from "@/components/HubPage";
import { GROUPS_CONTENT } from "@/data/content";

export default function GroupHub({ cards }: { cards: HubCard[] }) {
  return (
    <HubPage
      path="/group"
      title="Cation Groups 0 to VI | Group Reagents in Salt Analysis"
      heading="Cation groups 0 to VI"
      lead="Cations are found group by group, always in this order. Each group reagent precipitates only its own cations. Open a group for its reagent, the colour of each precipitate and why the separation works."
      description="Group 0 to Group VI cations in Class 12 salt analysis: group reagents, precipitates, principle (solubility product, common-ion effect) and viva."
      keywords="group reagent, cation groups, group 0 to 6 cations, group reagent table, salt analysis class 12"
      groups={[{ title: "Groups in order", cards }]}
    />
  );
}

export const getStaticProps: GetStaticProps = async () => ({
  props: {
    cards: GROUPS_CONTENT.map((g) => ({
      href: `/group/${g.slug}`,
      title: `${g.name}: ${g.ions.join(", ")}`,
      text: `${g.reagent}. ${g.condition}`,
    })),
  },
});
