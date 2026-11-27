import UNLISTED from "@/data/unlisted-salts.json";
import DATES from "@/data/content-dates.json";

export type Section = Exclude<keyof typeof DATES, "_note">;

/** ISO date (IST) a section's content last changed. */
export const contentDate = (section: Section): string =>
  `${DATES[section]}T00:00:00+05:30`;

/** Salt ids like "cu|i" that are not real, stable salts a school lab hands out. */
export const isUnlistedSaltId = (id: string): boolean => {
  const [cation, anion] = id.split("|");
  return (
    UNLISTED.cations.includes(cation) ||
    UNLISTED.anions.includes(anion) ||
    UNLISTED.pairs.includes(id)
  );
};
