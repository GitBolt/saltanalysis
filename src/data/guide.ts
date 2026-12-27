import { VivaItem } from "@/types/ions";

export const GUIDE_GROUPS: Array<[string, string, string]> = [
  ["0", "NH₄⁺", "NaOH, heat; Nessler’s reagent. Always first. Then stop if positive."],
  ["I", "Pb²⁺ (also Ag⁺, Hg₂²⁺ in older lists)", "Dilute HCl. White ppt; PbCl₂ soluble in hot water."],
  ["II", "Pb²⁺, Cu²⁺, As³⁺", "H₂S in dilute HCl. PbS and CuS are black; As₂S₃ is yellow."],
  ["III", "Al³⁺, Fe³⁺", "Original solution heated with a few drops of conc. HNO₃, cooled, then solid NH₄Cl + excess NH₄OH. White gelatinous Al(OH)₃ or reddish-brown Fe(OH)₃."],
  ["IV", "Zn²⁺, Ni²⁺, Co²⁺, Mn²⁺", "H₂S in ammoniacal medium. ZnS is white."],
  ["V", "Ba²⁺, Sr²⁺, Ca²⁺", "Original solution + solid NH₄Cl + excess NH₄OH + solid (NH₄)₂CO₃. Then chromate / sulphate / oxalate, and flame."],
  ["VI", "Mg²⁺", "Na₂HPO₄ in the ammoniacal original solution after I-V are absent. Warm and scratch the tube."],
];

export const GUIDE_ANIONS: Array<[string, string, string]> = [
  ["Dilute H₂SO₄", "CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, CH₃COO⁻", "CO₂ (lime water), H₂S (rotten eggs), SO₂, NO₂, vinegar."],
  ["Conc. H₂SO₄", "Cl⁻, Br⁻, I⁻, NO₃⁻, C₂O₄²⁻", "HCl fumes, Br₂ brown, I₂ violet, NO₂, CO + CO₂."],
  ["Independent", "SO₄²⁻, PO₄³⁻", "BaCl₂ (acid-insoluble ppt); ammonium molybdate (canary yellow)."],
];

export const GUIDE_FAQS: VivaItem[] = [
  {
    q: "What is salt analysis in Class 12?",
    a: "You identify the anion and the cation in an unknown inorganic salt with systematic tests, then write Experiment, Observation, Inference.",
  },
  {
    q: "Which cation is tested first?",
    a: "Group 0, ammonium. Heat with NaOH and confirm with Nessler’s reagent. If NH₄⁺ is present, stop further cation groups.",
  },
  {
    q: "Do you test the anion or the cation first?",
    a: "Both. Dilute then conc. H₂SO₄ on the original salt for anions, and Group 0 on the original salt. Then make original solution for Groups I to VI.",
  },
  {
    q: "Is this for CBSE or ISC?",
    a: "The same qualitative analysis scheme is used in CBSE, ISC, and most state boards.",
  },
];

export const GUIDE_STEPS: Array<{ name: string; text: string }> = [
  {
    name: "Physical examination",
    text: "Note colour, odour, state, and solubility.",
  },
  {
    name: "Dry tests",
    text: "Dry heating and flame test.",
  },
  {
    name: "Anion tests",
    text: "Dilute H₂SO₄, then conc. H₂SO₄, then confirmatory tests such as AgNO₃, BaCl₂, brown ring, and lime water.",
  },
  {
    name: "Group 0",
    text: "Test NH₄⁺ on the original salt. If positive, stop cations.",
  },
  {
    name: "Cation groups",
    text: "Make original solution, then Groups I to VI until one cation is confirmed.",
  },
  {
    name: "Write the file",
    text: "Result, precautions, and viva.",
  },
];
