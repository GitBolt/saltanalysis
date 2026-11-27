import { Ion, Test } from "@/types/ions";
import type { MiniQuizQuestion } from "@/components/MiniQuiz";
import { getSaltColour } from "@/utils/prelims";

const GROUP_LABELS: Record<string, string> = {
  "Group zero": "Group 0",
  "Group I": "Group I",
  "Group II": "Group II",
  "Group III": "Group III",
  "Group IV": "Group IV",
  "Group V (Alkaline Earth)": "Group V",
  "Group VI": "Group VI",
  "Additional (Flame Test)": "No group: found by flame test",
};

const GROUP_OPTIONS = ["Group 0", "Group I", "Group II", "Group III", "Group IV", "Group V", "Group VI"];

const ANION_TEST: Record<string, string> = {
  "Cl⁻": "Silver nitrate: curdy white ppt soluble in NH₄OH",
  "Br⁻": "Layer test: orange-brown organic layer",
  "I⁻": "Layer test: violet organic layer",
  "SO₄²⁻": "Barium chloride: white ppt insoluble in conc. HCl",
  "NO₃⁻": "Brown ring test",
  "CO₃²⁻": "Lime water turns milky",
  "S²⁻": "Sodium nitroprusside: purple colour",
  "SO₃²⁻": "Barium chloride: white ppt soluble in dilute HCl",
  "PO₄³⁻": "Ammonium molybdate: canary yellow ppt",
  "NO₂⁻": "KI and starch with acetic acid: blue colour",
  "CH₃COO⁻": "Ester test: fruity smell",
  "C₂O₄²⁻": "Calcium chloride ppt that decolourises KMnO₄",
};

const COLOURS = ["White", "Blue", "Light green", "Bright green", "Pink", "Yellowish-brown"];

/** Rotate a list so the answer's position varies by salt, but stays the same on every build. */
const place = (correct: string, pool: string[], seed: number, count = 4) => {
  const others = pool.filter((x) => x !== correct);
  const start = seed % others.length;
  const unique = Array.from(
    { length: Math.min(count - 1, others.length) },
    (_, i) => others[(start + i) % others.length]
  );
  const at = seed % (unique.length + 1);
  const options = [...unique.slice(0, at), correct, ...unique.slice(at)];
  return { options, answer: at };
};

const firstConfirmatory = (tests: Test[]) => tests.find((t) => t.confirmatory);

export const buildMiniQuiz = (
  cation: Ion,
  anion: Ion,
  saltFormula: string,
  cationTests: Test[]
): MiniQuizQuestion[] => {
  const seed = cation.id * 7 + anion.id * 3;
  const questions: MiniQuizQuestion[] = [];

  const group = GROUP_LABELS[cation.category];
  if (group) {
    const pool = group.startsWith("No group") ? [...GROUP_OPTIONS, group] : GROUP_OPTIONS;
    const { options, answer } = place(group, pool, seed);
    const confirm = firstConfirmatory(cationTests);
    questions.push({
      q: `${cation.formula} is found in which group of cation analysis?`,
      options,
      answer,
      explain: `${cation.formula}: ${group}.${confirm?.name ? ` Confirm it with the ${confirm.name.toLowerCase()} test.` : ""}`,
    });
  }

  const anionAnswer = ANION_TEST[anion.formula];
  if (anionAnswer) {
    const { options, answer } = place(anionAnswer, Object.values(ANION_TEST), seed + 1);
    questions.push({
      q: `Which is a confirmatory test for ${anion.formula}?`,
      options,
      answer,
      explain: `${anion.formula} is confirmed by: ${anionAnswer}.`,
    });
  }

  const colour = getSaltColour(cation, anion);
  if (COLOURS.includes(colour)) {
    const { options, answer } = place(colour, COLOURS, seed + 2);
    questions.push({
      q: `What colour is solid ${saltFormula}?`,
      options,
      answer,
      explain:
        colour === "White"
          ? `${saltFormula} is white: neither ion is coloured.`
          : `${saltFormula} is ${colour.toLowerCase()} because of the ${cation.formula} ion.`,
    });
  }

  return questions;
};
