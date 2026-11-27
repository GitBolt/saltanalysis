import type { GroupSlug } from "@/types/content";

export const GROUP_NAMES: Record<GroupSlug, string> = {
  zero: "Group 0",
  "1": "Group I",
  "2": "Group II",
  "3": "Group III",
  "4": "Group IV",
  "5": "Group V",
  "6": "Group VI",
};

/** Old /category/cation/<name> pages map to these group slugs. */
export const CATEGORY_TO_GROUP: Record<string, GroupSlug> = {
  "Group zero": "zero",
  "Group I": "1",
  "Group II": "2",
  "Group III": "3",
  "Group IV": "4",
  "Group V (Alkaline Earth)": "5",
  "Group VI": "6",
};

