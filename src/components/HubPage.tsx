import Link from "next/link";
import Layout from "@/components/Layout";
import styles from "@/styles/Content.module.css";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ContentBlocks";

export type HubCard = { href: string; title: string; text: string };

interface HubPageProps {
  path: string;
  title: string;
  heading: string;
  lead: string;
  description: string;
  keywords: string;
  groups: Array<{ title: string; cards: HubCard[] }>;
  footer?: React.ReactNode;
}

const HubPage: React.FC<HubPageProps> = ({
  path,
  title,
  heading,
  lead,
  description,
  keywords,
  groups,
  footer,
}) => {
  const url = `https://saltanalysis.com${path}`;
  const crumbs = [
    { href: "/", label: "Salt Analysis" },
    { href: path, label: heading },
  ];
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: heading,
    itemListElement: groups
      .flatMap((g) => g.cards)
      .map((card, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: card.title,
        url: `https://saltanalysis.com${card.href}`,
      })),
  };
  return (
    <Layout
      title={title}
      description={description}
      canonicalUrl={url}
      keywords={keywords}
      extraJsonLd={[breadcrumbJsonLd(crumbs), itemList]}
    >
      <main className={styles.page}>
        <Breadcrumbs items={crumbs} />
        <h1>{heading}</h1>
        <p className={styles.lead}>{lead}</p>
        {groups.map((group) => (
          <section key={group.title} className={styles.section}>
            <h2>{group.title}</h2>
            <ul className={styles.cards}>
              {group.cards.map((card) => (
                <li key={card.href}>
                  <Link href={card.href}>
                    <span className={styles.cardTitle}>{card.title}</span>
                    <span className={styles.cardText}>{card.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {footer}
      </main>
    </Layout>
  );
};

export default HubPage;
