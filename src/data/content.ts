// Server-side lookups that join the ion / test / group / identify content to the salt pages.
import { IONS_CONTENT } from "@/data/ions-content";
import { TESTS_CONTENT } from "@/data/tests-content";
import { GROUPS_CONTENT } from "@/data/groups-content";
import { IDENTIFY_CONTENT } from "@/data/identify-content";
import { FEATURED_SALTS, featuredId } from "@/data/featured";
import { getAllSalts } from "@/data/salts";
import { isUnlistedSaltId } from "@/utils/listing";
import type { IonContent, NamedTest, TestSlug } from "@/types/content";
import type { SaltLink } from "@/components/ContentBlocks";

export { IONS_CONTENT, TESTS_CONTENT, GROUPS_CONTENT, IDENTIFY_CONTENT };

export const ionBySlug = (slug: string) => IONS_CONTENT.find((ion) => ion.slug === slug);
export const ionByFormula = (formula: string) =>
  IONS_CONTENT.find((ion) => ion.formula === formula);
export const testBySlug = (slug: string) => TESTS_CONTENT.find((t) => t.slug === slug);
export const groupBySlug = (slug: string) => GROUPS_CONTENT.find((g) => g.slug === slug);
export const identifyBySlug = (slug: string) => IDENTIFY_CONTENT.find((i) => i.slug === slug);

export { GROUP_NAMES, CATEGORY_TO_GROUP } from "@/data/group-names";

const FEATURED_IDS = FEATURED_SALTS.map(featuredId);

/** Real salts (not unlisted) containing this ion, exam salts first. */
export const saltsWithIon = (formula: string, limit = 14): SaltLink[] => {
  const salts = getAllSalts().filter(
    (salt) =>
      (salt.cation.formula === formula || salt.anion.formula === formula) &&
      !isUnlistedSaltId(salt.id)
  );
  const rank = (id: string) => {
    const i = FEATURED_IDS.indexOf(id);
    return i === -1 ? 999 : i;
  };
  return salts
    .sort((a, b) => rank(a.id) - rank(b.id))
    .slice(0, limit)
    .map((salt) => ({ id: salt.id, name: salt.name, formula: salt.formula }));
};

export const examSaltIds = () => FEATURED_IDS;

export const ionLink = (ion: Pick<IonContent, "slug" | "formula" | "name">) => ({
  href: `/ion/${ion.slug}`,
  label: `${ion.formula} ${ion.name}`,
});

export const testLink = (test: Pick<NamedTest, "slug" | "name">) => ({
  href: `/test/${test.slug}`,
  label: test.name,
});

export const testLinks = (slugs: TestSlug[]) =>
  slugs
    .map((slug) => testBySlug(slug))
    .filter((t): t is NamedTest => Boolean(t))
    .map(testLink);

export const ionLinksFor = (formulas: string[]) =>
  formulas
    .map((f) => ionByFormula(f))
    .filter((i): i is IonContent => Boolean(i))
    .map(ionLink);
