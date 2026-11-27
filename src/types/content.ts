import { VivaItem } from "@/types/ions";

/** Cation group slugs used in /group/[slug] URLs. Na⁺, K⁺ and Fe²⁺ sit outside the group scheme. */
export type GroupSlug = "zero" | "1" | "2" | "3" | "4" | "5" | "6";

export type IonSlug =
  // cations
  | "sodium-na"
  | "potassium-k"
  | "ammonium-nh4"
  | "magnesium-mg"
  | "barium-ba"
  | "zinc-zn"
  | "aluminium-al"
  | "iron-ii-fe2"
  | "iron-iii-fe3"
  | "copper-cu"
  | "lead-pb"
  | "strontium-sr"
  | "calcium-ca"
  | "arsenic-as"
  | "cobalt-co"
  | "nickel-ni"
  | "manganese-mn"
  // anions
  | "chloride-cl"
  | "bromide-br"
  | "iodide-i"
  | "fluoride-f"
  | "sulphate-so4"
  | "nitrate-no3"
  | "carbonate-co3"
  | "sulphide-s"
  | "sulphite-so3"
  | "phosphate-po4"
  | "nitrite-no2"
  | "hydroxide-oh"
  | "acetate-ch3coo"
  | "oxalate-c2o4";

export type TestSlug =
  | "brown-ring-test"
  | "chromyl-chloride-test"
  | "nesslers-reagent-test"
  | "silver-nitrate-test"
  | "layer-test"
  | "lime-water-test"
  | "ester-test"
  | "ferric-chloride-test"
  | "flame-test"
  | "blue-lake-test"
  | "ammonium-molybdate-test"
  | "sodium-nitroprusside-test"
  | "lead-acetate-test"
  | "barium-chloride-test"
  | "potassium-ferrocyanide-test"
  | "potassium-iodide-test"
  | "potassium-chromate-test"
  | "dimethylglyoxime-test"
  | "potassium-thiocyanate-test"
  | "disodium-hydrogen-phosphate-test"
  | "kmno4-decolourisation-test"
  | "dry-heating-test";

export type IdentifySlug =
  | "blue-salt"
  | "green-salt"
  | "pink-salt"
  | "brown-salt"
  | "white-salt"
  | "ammonia-smell"
  | "vinegar-smell"
  | "rotten-egg-smell";

export type AnionClass = "dilute-acid" | "conc-acid" | "independent" | "extra";

export interface IonContent {
  /** Must match the `formula` in public/cations.json or public/anions.json exactly, e.g. "NH₄⁺". */
  formula: string;
  slug: IonSlug;
  kind: "cation" | "anion";
  /** Plain name as students search it: "Ammonium ion". */
  name: string;
  /** Cations only. Na⁺/K⁺ and Fe²⁺ have no group (undefined). */
  group?: GroupSlug;
  /** Anions only: which preliminary acid reveals it. */
  anionClass?: AnionClass;
  /** True when CBSE/ISC Class 11-12 practical salts use this ion. */
  inSyllabus: boolean;
  /** The question students type, answered in one or two textbook-clean sentences. Shown first on the page. */
  quickAnswer: VivaItem;
  /** 2-4 sentences: what the ion is, where it sits in the scheme, how you spot it. */
  summary: string;
  /** Physical clues in its salts (colour, smell, solubility) as short sentences. */
  clues: string[];
  /** Balanced ionic equations with states/precipitate arrows, Unicode sub/superscripts. */
  equations: string[];
  /** Named tests on /test/* that apply to this ion (most important first). */
  tests: TestSlug[];
  /** 6-8 viva questions with short, exact answers. */
  viva: VivaItem[];
  /** 2-4 mistakes students actually make in the practical or file. */
  mistakes: string[];
}

export interface NamedTest {
  slug: TestSlug;
  /** "Brown ring test" */
  name: string;
  /** Other names students search: "ring test for nitrate". */
  aka: string[];
  /** Ion formulas detected, matching public/*.json exactly. */
  detects: string[];
  /** The question students type, answered in one or two sentences. */
  quickAnswer: VivaItem;
  /** 2-3 sentences: what it shows and when in the scheme it is done. */
  summary: string;
  reagents: string[];
  /** Ordered steps, each one sentence, written as a practical-file "Experiment". */
  procedure: string[];
  /** What a positive result looks like. */
  observation: string;
  /** Balanced equations. */
  equations: string[];
  /** Why it works, 2-3 sentences, Class 12 level. */
  principle: string;
  /** Precautions and interferences. */
  precautions: string[];
  /** 5-6 viva questions. */
  viva: VivaItem[];
}

export interface GroupContent {
  slug: GroupSlug;
  /** "Group 0", "Group I" … */
  name: string;
  /** Ion formulas in this group as used in the school scheme, matching public/cations.json. */
  ions: string[];
  /** "Dilute HCl" */
  reagent: string;
  /** Conditions in one line: "H₂S gas in the presence of dilute HCl". */
  condition: string;
  /** What precipitates and its colour per ion. */
  precipitates: Array<{ formula: string; precipitate: string }>;
  quickAnswer: VivaItem;
  summary: string;
  /** Why this reagent separates exactly this group (solubility product, common-ion effect …). */
  principle: string;
  /** Ordered practical steps. */
  procedure: string[];
  viva: VivaItem[];
  mistakes: string[];
}

export interface IdentifyContent {
  slug: IdentifySlug;
  /** "Blue salt" */
  title: string;
  quickAnswer: VivaItem;
  summary: string;
  /** Each likely salt or ion and how to tell it apart. */
  candidates: Array<{
    /** cation formula or anion formula from public/*.json */
    ion: string;
    /** Example salts, plain text: "CuSO₄·5H₂O (copper sulphate)". */
    examples: string;
    /** The single check that confirms it. */
    check: string;
  }>;
  nextSteps: string[];
}
