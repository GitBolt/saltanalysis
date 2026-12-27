export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: "Colour of hydrated copper sulphate (CuSO₄·5H₂O)?",
    options: ["White", "Blue", "Green", "Yellow"],
    answer: 1,
  },
  {
    q: "Odour of ammonium chloride?",
    options: ["Odourless", "Vinegar-like", "Ammoniacal", "Rotten eggs"],
    answer: 2,
  },
  {
    q: "NH₄⁺ belongs to which group?",
    options: ["Group I", "Group III", "Group 0", "Group V"],
    answer: 2,
  },
  {
    q: "Confirmatory test for Cl⁻?",
    options: [
      "Brown ring",
      "Lime water milky",
      "Curdy white AgCl soluble in NH₄OH",
      "Canary yellow molybdate ppt",
    ],
    answer: 2,
  },
  {
    q: "Brown ring at the junction of two layers confirms?",
    options: ["Sulphate", "Nitrate", "Chloride", "Acetate"],
    answer: 1,
  },
  {
    q: "Cu²⁺ is precipitated in which group?",
    options: ["I", "II", "IV", "V"],
    answer: 1,
  },
  {
    q: "Blue lake test confirms?",
    options: ["Zn²⁺", "Al³⁺", "Mg²⁺", "Ba²⁺"],
    answer: 1,
  },
  {
    q: "Apple-green flame indicates?",
    options: ["Ca²⁺", "Sr²⁺", "Na⁺", "Ba²⁺"],
    answer: 3,
  },
  {
    q: "Lime water turning milky indicates?",
    options: ["H₂S", "CO₂ / carbonate", "Cl₂", "NH₃"],
    answer: 1,
  },
  {
    q: "White ppt of ZnS appears in?",
    options: ["Group II (acidic H₂S)", "Group III", "Group IV (alkaline H₂S)", "Group VI"],
    answer: 2,
  },
  {
    q: "Nessler’s reagent confirms?",
    options: ["Al³⁺", "NH₄⁺", "Mg²⁺", "Na⁺"],
    answer: 1,
  },
  {
    q: "Chromyl chloride test is for?",
    options: ["Bromide", "Iodide", "Chloride", "Nitrate"],
    answer: 2,
  },
  {
    q: "Golden spangles on cooling are?",
    options: ["PbCl₂", "PbI₂", "AgCl", "BaSO₄"],
    answer: 1,
  },
  {
    q: "Group V reagent is?",
    options: ["NH₄OH", "H₂S in acid", "(NH₄)₂CO₃", "Na₂HPO₄"],
    answer: 2,
  },
  {
    q: "Anhydrous copper sulphate is?",
    options: ["Blue", "Green", "White", "Black"],
    answer: 2,
  },
];
