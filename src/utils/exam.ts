// Observations for the Exam Mode simulator. Every exam salt is one of the featured
// salts, so only their ions need entries; anything else falls back to "no change".

export type ExamSalt = {
  id: string;
  name: string;
  formula: string;
  cation: string;
  anion: string;
  colour: string;
  odour: string;
  solubility: string;
};

export type ExamStep = {
  id: string;
  label: string;
  /** Which stage of the practical file it belongs to. */
  stage: "Preliminary" | "Anion" | "Cation";
  observe: (salt: ExamSalt) => string;
};

const DILUTE: Record<string, string> = {
  "CO₃²⁻": "Brisk effervescence. Colourless, odourless gas that turns lime water milky.",
  "S²⁻": "Colourless gas smelling of rotten eggs. Lead acetate paper turns black.",
  "SO₃²⁻": "Colourless gas with a burning-sulphur smell. Acidified K₂Cr₂O₇ paper turns green.",
  "NO₂⁻": "Brown fumes that turn acidified KI–starch paper blue.",
  "CH₃COO⁻": "Colourless vapours with a vinegar-like smell.",
};

const CONC: Record<string, string> = {
  "Cl⁻": "Colourless, pungent gas. Dense white fumes when a rod dipped in NH₄OH is brought near.",
  "Br⁻": "Reddish-brown vapours with a pungent smell, denser when MnO₂ is added; the solution turns red.",
  "I⁻": "Violet vapours that turn starch paper blue; a violet sublimate forms on the sides of the tube.",
  "NO₃⁻": "Light brown fumes, much denser when copper turnings are added; the solution turns blue.",
  "C₂O₄²⁻": "Colourless gases. Lime water turns milky and the gas burns with a blue flame at the mouth (CO).",
};

const FLAME: Record<string, string> = {
  "Na⁺": "Persistent golden-yellow flame.",
  "K⁺": "Lilac flame; crimson through blue cobalt glass.",
  "Ca²⁺": "Brick-red flame.",
  "Sr²⁺": "Crimson-red flame.",
  "Ba²⁺": "Apple-green (grassy green) flame.",
  "Cu²⁺": "Green flame with a blue centre.",
};

const GROUP_OF: Record<string, number> = {
  "NH₄⁺": 0,
  "Pb²⁺": 1,
  "Cu²⁺": 2,
  "As³⁺": 2,
  "Al³⁺": 3,
  "Fe³⁺": 3,
  "Fe²⁺": 3,
  "Zn²⁺": 4,
  "Mn²⁺": 4,
  "Ni²⁺": 4,
  "Co²⁺": 4,
  "Ba²⁺": 5,
  "Sr²⁺": 5,
  "Ca²⁺": 5,
  "Mg²⁺": 6,
};

const GROUP_PPT: Record<string, string> = {
  "NH₄⁺": "Smell of ammonia. Moist red litmus turns blue; white fumes with a rod dipped in conc. HCl.",
  "Pb²⁺": "White precipitate. It dissolves when the water is boiled and comes back on cooling.",
  "Cu²⁺": "Black precipitate.",
  "As³⁺": "Yellow precipitate.",
  "Al³⁺": "White gelatinous precipitate.",
  "Fe³⁺": "Reddish-brown precipitate.",
  "Fe²⁺": "Reddish-brown precipitate (conc. HNO₃ oxidised Fe²⁺ to Fe³⁺ before this step).",
  "Zn²⁺": "White precipitate.",
  "Mn²⁺": "Flesh-coloured (buff) precipitate.",
  "Ni²⁺": "Black precipitate.",
  "Co²⁺": "Black precipitate.",
  "Ba²⁺": "White precipitate.",
  "Sr²⁺": "White precipitate.",
  "Ca²⁺": "White precipitate.",
  "Mg²⁺": "White crystalline precipitate after scratching the inside of the tube.",
};

const groupStep = (group: number, label: string, none: string): ExamStep => ({
  id: `group-${group}`,
  label,
  stage: "Cation",
  observe: (salt) => {
    const g = GROUP_OF[salt.cation];
    if (g === undefined) return none;
    if (g === group) return GROUP_PPT[salt.cation];
    if (g < group)
      return `Not needed: Group ${g === 0 ? "0" : ["", "I", "II", "III", "IV", "V", "VI"][g]} was already positive. Move to the confirmatory test.`;
    return none;
  },
});

export const EXAM_STEPS: ExamStep[] = [
  {
    id: "physical",
    label: "Physical examination: colour, smell, solubility",
    stage: "Preliminary",
    observe: (s) => `Colour: ${s.colour}. Smell: ${s.odour}. ${s.solubility}.`,
  },
  {
    id: "flame",
    label: "Flame test (paste with conc. HCl)",
    stage: "Preliminary",
    observe: (s) => FLAME[s.cation] ?? "No characteristic flame colour.",
  },
  {
    id: "dilute",
    label: "Salt + dilute H₂SO₄",
    stage: "Anion",
    observe: (s) => DILUTE[s.anion] ?? "No gas evolved.",
  },
  {
    id: "conc",
    label: "Salt + conc. H₂SO₄, warm",
    stage: "Anion",
    observe: (s) =>
      CONC[s.anion] ??
      (DILUTE[s.anion] ? "The same gas as with dilute acid." : "No characteristic gas."),
  },
  {
    id: "bacl2",
    label: "Soda extract + dilute HCl + BaCl₂",
    stage: "Anion",
    observe: (s) =>
      s.anion === "SO₄²⁻"
        ? "White precipitate, insoluble in conc. HCl."
        : s.anion === "SO₃²⁻"
          ? "No precipitate in the acidified extract (BaSO₃ dissolves in dilute HCl). In neutral solution BaCl₂ gives a white precipitate that dissolves in dilute HCl, giving off SO₂."
          : "No precipitate.",
  },
  {
    id: "molybdate",
    label: "Extract + conc. HNO₃ + ammonium molybdate, boil",
    stage: "Anion",
    observe: (s) => (s.anion === "PO₄³⁻" ? "Canary-yellow precipitate." : "No yellow precipitate."),
  },
  groupStep(0, "Group 0: salt + NaOH, heat", "No smell of ammonia."),
  groupStep(1, "Group I: original solution + dilute HCl", "No precipitate."),
  groupStep(2, "Group II: pass H₂S through the acidified solution", "No precipitate."),
  groupStep(
    3,
    "Group III: original solution + 2-3 drops conc. HNO₃, heat, cool, then solid NH₄Cl + excess NH₄OH",
    "No precipitate."
  ),
  groupStep(4, "Group IV: pass H₂S through the ammoniacal Group III solution", "No precipitate."),
  groupStep(5, "Group V: original solution + solid NH₄Cl + excess NH₄OH + solid (NH₄)₂CO₃", "No precipitate."),
  groupStep(6, "Group VI: original solution + NH₄OH + Na₂HPO₄, warm and scratch the tube", "No precipitate."),
];

/** Roughly what a careful student needs: preliminary, both acids, and groups up to the positive one. */
export const idealSteps = (salt: ExamSalt) => {
  const g = GROUP_OF[salt.cation];
  return 4 + (g === undefined ? 7 : g + 1);
};
