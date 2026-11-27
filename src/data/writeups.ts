import { formulaToUrl } from "@/utils/encoders";
import { Test, SaltWriteup } from "@/types/ions";

const row = (
  experiment: string,
  observation: string,
  inference: string,
  extra: Partial<Test> = {}
): Test => ({ experiment, observation, inference, ...extra });

const chlorideAnion: Test[] = [
  row(
    "Heat a pinch of salt with conc. H₂SO₄",
    "Colourless gas with a pungent smell; dense white fumes with NH₄OH",
    "Cl⁻ may be present"
  ),
  row(
    "Heat the salt with conc. H₂SO₄ and a pinch of MnO₂",
    "Greenish-yellow chlorine gas with a pungent odour and bleaching action",
    "Cl⁻ is indicated",
    { name: "MnO₂ / conc. H₂SO₄", confirmatory: true }
  ),
  row(
    "Acidify the soda extract with dilute HNO₃ and add AgNO₃, then NH₄OH",
    "Curdy white ppt of AgCl, soluble in NH₄OH, reappears with dilute HNO₃",
    "Cl⁻ is confirmed",
    { name: "Silver nitrate", confirmatory: true }
  ),
  row(
    "Heat salt + K₂Cr₂O₇ + conc. H₂SO₄. Pass vapours into NaOH; acidify with acetic acid and add lead acetate",
    "Orange-red chromyl chloride vapours; yellow ppt of PbCrO₄",
    "Cl⁻ is confirmed (chromyl chloride test)",
    { name: "Chromyl chloride", confirmatory: true }
  ),
];

const sulphateAnion: Test[] = [
  row(
    "Acidify the water / soda extract with dilute HCl and add BaCl₂",
    "White ppt of BaSO₄, insoluble in conc. HCl and conc. HNO₃",
    "SO₄²⁻ is confirmed",
    { name: "Barium chloride", confirmatory: true }
  ),
  row(
    "Acidify with acetic acid and add lead acetate",
    "White ppt of PbSO₄",
    "SO₄²⁻ is confirmed",
    { name: "Lead acetate", confirmatory: true }
  ),
];

const nitrateAnion: Test[] = [
  row(
    "Heat the salt with conc. H₂SO₄ and copper turnings",
    "Brown fumes of NO₂; solution often turns blue with Cu",
    "NO₃⁻ may be present"
  ),
  row(
    "To 1 mL of the solution add 2 mL conc. H₂SO₄, mix and cool under the tap, then add freshly prepared FeSO₄ slowly along the side",
    "Dark brown ring at the junction of the two layers (nitroso ferrous sulphate, [Fe(NO)]SO₄)",
    "NO₃⁻ is confirmed",
    { name: "Brown ring", confirmatory: true }
  ),
];

const carbonateAnion: Test[] = [
  row(
    "Add dilute H₂SO₄ (or dilute HCl) to the salt",
    "Brisk effervescence; colourless, odourless gas",
    "CO₃²⁻ may be present"
  ),
  row(
    "Pass the gas through lime water. Continue passing in excess",
    "Lime water turns milky; milkiness disappears on excess CO₂",
    "CO₃²⁻ is confirmed",
    { name: "Lime water", confirmatory: true }
  ),
];

const acetateAnion: Test[] = [
  row(
    "Warm the salt with dilute H₂SO₄",
    "Vapours with a vinegar-like smell",
    "CH₃COO⁻ may be present"
  ),
  row(
    "Heat 0.1 g salt with 1 mL ethanol and 0.2 mL conc. H₂SO₄ in a china dish and smell",
    "Fruity odour of ethyl acetate",
    "CH₃COO⁻ is confirmed",
    { name: "Ester test", confirmatory: true }
  ),
  row(
    "Add 1-2 mL neutral FeCl₃ to the aqueous solution, then boil",
    "Deep red colour, which disappears on boiling; a brown-red ppt of iron(III) dihydroxyacetate (basic ferric acetate) forms",
    "CH₃COO⁻ is confirmed",
    { name: "Ferric chloride", confirmatory: true }
  ),
];

const oxalateAnion: Test[] = [
  row(
    "Heat the salt with conc. H₂SO₄",
    "Colourless gases (CO + CO₂); CO burns with a blue flame at the mouth",
    "C₂O₄²⁻ may be present"
  ),
  row(
    "Acidify the extract with acetic acid and add CaCl₂",
    "White ppt of calcium oxalate, insoluble in ammonium oxalate and oxalic acid, soluble in dilute HCl and dilute HNO₃",
    "C₂O₄²⁻ is confirmed",
    { name: "Calcium chloride", confirmatory: true }
  ),
  row(
    "Dissolve the oxalate ppt in dilute H₂SO₄, add very dilute KMnO₄ and warm; pass the gas into lime water",
    "Pink colour of KMnO₄ is discharged; the gas turns lime water milky",
    "C₂O₄²⁻ is confirmed",
    { name: "KMnO₄", confirmatory: true }
  ),
];

const bromideAnion: Test[] = [
  row(
    "Heat the salt with conc. H₂SO₄",
    "Reddish-brown vapours of Br₂",
    "Br⁻ may be present"
  ),
  row(
    "To the water extract (or soda extract neutralised with dilute HCl) add CCl₄ / CHCl₃ and excess chlorine water dropwise; shake",
    "Orange-brown organic layer",
    "Br⁻ is confirmed",
    { name: "Layer test", confirmatory: true }
  ),
  row(
    "Acidify soda extract with dilute HNO₃ and add AgNO₃",
    "Pale yellow ppt of AgBr, sparingly soluble in NH₄OH",
    "Br⁻ is confirmed",
    { name: "Silver nitrate", confirmatory: true }
  ),
];

const ammoniumCation: Test[] = [
  row(
    "Heat the salt with NaOH solution",
    "Ammoniacal smell; gas turns red litmus blue",
    "NH₄⁺ may be present (Group 0)"
  ),
  row(
    "Bring a glass rod dipped in conc. HCl near the mouth of the tube",
    "Dense white fumes of NH₄Cl",
    "NH₄⁺ may be present"
  ),
  row(
    "Pass the gas into Nessler’s reagent (K₂[HgI₄] in KOH)",
    "Brown colouration or brown ppt of basic mercury(II) amido-iodide, HgO·Hg(NH₂)I",
    "NH₄⁺ is confirmed. Stop cation analysis here for ammonium salts.",
    { name: "Nessler’s reagent", confirmatory: true }
  ),
];

const leadCation: Test[] = [
  row(
    "To the original solution add dilute HCl",
    "White ppt of PbCl₂, soluble in hot water, reappears on cooling",
    "Group I (Pb²⁺) may be present"
  ),
  row(
    "Dissolve the ppt in hot water and divide into three parts. To the first add KI",
    "Yellow ppt of PbI₂; it dissolves in boiling water and reappears as shining crystals (golden spangles) on cooling",
    "Pb²⁺ is confirmed",
    { name: "Potassium iodide", confirmatory: true }
  ),
  row(
    "To the second part add K₂CrO₄",
    "Yellow ppt of PbCrO₄, soluble in NaOH, insoluble in ammonium acetate",
    "Pb²⁺ is confirmed",
    { name: "Potassium chromate", confirmatory: true }
  ),
  row(
    "To the third part add a few drops of alcohol and dilute H₂SO₄",
    "White ppt of PbSO₄, soluble in ammonium acetate",
    "Pb²⁺ is confirmed",
    { name: "Dilute H₂SO₄ and alcohol", confirmatory: true }
  ),
];

const aluminiumCation: Test[] = [
  row(
    "To the original solution add solid NH₄Cl and NH₄OH (Group III)",
    "White gelatinous ppt of Al(OH)₃",
    "Group III (Al³⁺) may be present"
  ),
  row(
    "Dissolve the ppt in dilute HCl. Add NaOH in excess and warm",
    "White gelatinous ppt dissolves in excess NaOH (sodium aluminate)",
    "Al³⁺ is confirmed",
    { name: "NaOH (excess)", confirmatory: true }
  ),
  row(
    "To a portion add a drop of blue litmus and then NH₄OH along the sides",
    "Blue floating lake in a colourless solution",
    "Al³⁺ is confirmed",
    { name: "Blue lake", confirmatory: true }
  ),
];

const copperCation: Test[] = [
  row(
    "Pass H₂S through the original solution acidified with dilute HCl",
    "Black ppt of CuS",
    "Group II (Cu²⁺) may be present"
  ),
  row(
    "Boil the ppt with dilute HNO₃. Add NH₄OH dropwise, then in excess",
    "Pale blue ppt dissolves giving a deep blue [Cu(NH₃)₄]²⁺ solution",
    "Cu²⁺ is confirmed",
    { name: "Ammonium hydroxide", confirmatory: true }
  ),
  row(
    "Acidify with acetic acid and add K₄[Fe(CN)₆]",
    "Chocolate-brown ppt of copper ferrocyanide, Cu₂[Fe(CN)₆]",
    "Cu²⁺ is confirmed",
    { name: "Potassium ferrocyanide", confirmatory: true }
  ),
];

const zincCation: Test[] = [
  row(
    "Pass H₂S through the solution made alkaline with NH₄OH (after Group III)",
    "White ppt of ZnS",
    "Group IV (Zn²⁺) may be present"
  ),
  row(
    "Dissolve the ppt in dilute HCl by boiling and divide into two parts. To one add NaOH dropwise, then in excess",
    "White ppt of Zn(OH)₂ dissolves in excess NaOH",
    "Zn²⁺ is confirmed",
    { name: "Sodium hydroxide", confirmatory: true }
  ),
  row(
    "Neutralise the other part with NH₄OH and add K₄[Fe(CN)₆]",
    "White or bluish-white ppt of zinc ferrocyanide, Zn₂[Fe(CN)₆]",
    "Zn²⁺ is confirmed",
    { name: "Potassium ferrocyanide", confirmatory: true }
  ),
];

const bariumCation: Test[] = [
  row(
    "Groups I-IV reagents (dil. HCl, H₂S / acid, NH₄Cl + NH₄OH, H₂S / alkaline) give no ppt",
    "No precipitate in Groups I-IV",
    "Groups I-IV cations are absent"
  ),
  row(
    "To the original solution add solid NH₄Cl, excess NH₄OH and solid (NH₄)₂CO₃",
    "White ppt of BaCO₃",
    "Group V may be present"
  ),
  row(
    "Dissolve the carbonate ppt by boiling with dilute acetic acid and add K₂CrO₄",
    "Yellow ppt of BaCrO₄",
    "Ba²⁺ is confirmed",
    { name: "Potassium chromate", confirmatory: true }
  ),
  row(
    "Flame test with the kept ppt (or the salt) made into a paste with conc. HCl",
    "Apple-green (grassy green) flame",
    "Ba²⁺ is confirmed",
    { name: "Flame test", confirmatory: true }
  ),
];

const strontiumCation: Test[] = [
  row(
    "Groups I-IV reagents give no ppt. To the original solution add solid NH₄Cl, excess NH₄OH and solid (NH₄)₂CO₃",
    "White ppt of SrCO₃",
    "Group V may be present"
  ),
  row(
    "Dissolve ppt by boiling with dilute acetic acid, add (NH₄)₂SO₄, heat, scratch the sides and cool",
    "White ppt of SrSO₄",
    "Sr²⁺ is confirmed",
    { name: "Ammonium sulphate", confirmatory: true }
  ),
  row(
    "Flame test with the kept ppt (or the salt) made into a paste with conc. HCl",
    "Crimson-red flame",
    "Sr²⁺ is confirmed",
    { name: "Flame test", confirmatory: true }
  ),
];

const calciumCation: Test[] = [
  row(
    "Groups I-IV absent. To the original solution add solid NH₄Cl, excess NH₄OH and solid (NH₄)₂CO₃",
    "White ppt of CaCO₃",
    "Group V may be present"
  ),
  row(
    "Dissolve ppt by boiling with dilute acetic acid, add (NH₄)₂C₂O₄ and shake well",
    "White ppt of calcium oxalate",
    "Ca²⁺ is confirmed",
    { name: "Ammonium oxalate", confirmatory: true }
  ),
  row(
    "Flame test with the kept ppt (or the salt) made into a paste with conc. HCl",
    "Brick-red flame (greenish-yellow through blue glass)",
    "Ca²⁺ is confirmed",
    { name: "Flame test", confirmatory: true }
  ),
];

const magnesiumCation: Test[] = [
  row(
    "Groups I-V reagents give no ppt. To the original solution add NH₄OH and Na₂HPO₄, warm and scratch the walls",
    "White crystalline ppt of MgNH₄PO₄",
    "Group VI (Mg²⁺) is confirmed",
    { name: "Disodium hydrogen phosphate", confirmatory: true }
  ),
  row(
    "To the alkaline solution add a drop of Magneson I",
    "Blue lake / blue ppt",
    "Mg²⁺ is confirmed",
    { name: "Magneson", confirmatory: true }
  ),
];

const ironIICation: Test[] = [
  row(
    "Dissolve the salt in cold water with a few drops of dilute H₂SO₄ and test this fresh original solution directly",
    "Clear pale green solution",
    "Fe²⁺ is tested on the original solution; it is not part of the Group I-VI scheme"
  ),
  row(
    "To the original solution add NaOH solution",
    "Dirty green ppt of Fe(OH)₂ that turns brown on standing in air",
    "Fe²⁺ may be present"
  ),
  row(
    "To the original solution add potassium ferricyanide, K₃[Fe(CN)₆]",
    "Dark blue ppt (Turnbull’s blue)",
    "Fe²⁺ is confirmed",
    { name: "Potassium ferricyanide", confirmatory: true }
  ),
  row(
    "To the fresh original solution add KSCN solution",
    "No blood-red colour (a faint red only if some Fe²⁺ has been oxidised by air)",
    "Fe³⁺ absent; the iron is in the +2 state"
  ),
  row(
    "If the salt is run through the groups: heat the original solution with 2-3 drops of conc. HNO₃, cool, then add solid NH₄Cl + excess NH₄OH",
    "Reddish-brown ppt of Fe(OH)₃ in Group III, not a dirty green ppt",
    "HNO₃ oxidises Fe²⁺ to Fe³⁺, so the group scheme cannot tell Fe²⁺ from Fe³⁺"
  ),
];

const sodiumCation: Test[] = [
  row(
    "Heat with NaOH; then run the Group I-VI reagents on the original solution",
    "No ammonia; no ppt in any group",
    "Groups 0-VI are absent"
  ),
  row(
    "Flame test with a clean wire moistened with conc. HCl; view also through blue cobalt glass",
    "Intense golden-yellow flame that persists; it is cut off by blue glass",
    "Na⁺ may be present"
  ),
  row(
    "To a small volume of concentrated solution (acidified with acetic acid) add zinc uranyl acetate and scratch the walls",
    "Yellow crystalline ppt of sodium zinc uranyl acetate",
    "Na⁺ is confirmed",
    { name: "Zinc uranyl acetate", confirmatory: true }
  ),
];

const chlorideEq = [
  "NaCl + H₂SO₄ (conc.) → NaHSO₄ + HCl ↑",
  "MnO₂ + 4HCl → MnCl₂ + Cl₂ ↑ + 2H₂O",
  "Ag⁺ + Cl⁻ → AgCl ↓ (white)",
  "AgCl + 2NH₄OH → [Ag(NH₃)₂]Cl + 2H₂O",
];

const sulphateEq = [
  "Ba²⁺ + SO₄²⁻ → BaSO₄ ↓ (white, insoluble in acids)",
  "Pb²⁺ + SO₄²⁻ → PbSO₄ ↓",
];

const nitrateEq = [
  "6FeSO₄ + 3H₂SO₄ + 2HNO₃ → 3Fe₂(SO₄)₃ + 4H₂O + 2NO",
  "FeSO₄ + NO → [Fe(NO)]SO₄ (brown ring, nitroso ferrous sulphate)",
];

const carbonateEq = [
  "CO₃²⁻ + 2H⁺ → CO₂ ↑ + H₂O",
  "Ca(OH)₂ + CO₂ → CaCO₃ ↓ (milky) + H₂O",
  "CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ (milkiness disappears)",
];

const ammoniumEq = [
  "NH₄⁺ + OH⁻ → NH₃ ↑ + H₂O",
  "NH₃ + HCl → NH₄Cl (white fumes)",
  "2K₂[HgI₄] + NH₃ + 3KOH → HgO·Hg(NH₂)I ↓ (brown) + 7KI + 2H₂O",
];

const leadEq = [
  "Pb²⁺ + 2Cl⁻ → PbCl₂ ↓",
  "Pb²⁺ + 2I⁻ → PbI₂ ↓ (yellow)",
  "Pb²⁺ + CrO₄²⁻ → PbCrO₄ ↓ (yellow)",
  "PbCl₂ + H₂SO₄ → PbSO₄ ↓ (white) + 2HCl",
];

const ironIIEq = [
  "Fe²⁺ + 2OH⁻ → Fe(OH)₂ ↓ (dirty green)",
  "4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃ (reddish-brown, in air)",
  "3Fe²⁺ + 2[Fe(CN)₆]³⁻ → Fe₃[Fe(CN)₆]₂ ↓ (Turnbull’s blue)",
  "3Fe²⁺ + NO₃⁻ + 4H⁺ → 3Fe³⁺ + NO ↑ + 2H₂O (conc. HNO₃ before Group III)",
];

const sodiumEq = [
  "Na⁺ + Zn²⁺ + 3UO₂²⁺ + 9CH₃COO⁻ + 9H₂O → NaZn(UO₂)₃(CH₃COO)₉·9H₂O ↓ (yellow)",
];

const commonPrecautions = [
  "Use small quantities of salt and reagents; do not use excess.",
  "Keep the mouth of the test tube away from the face while heating.",
  "Use freshly prepared FeSO₄ for the brown ring test.",
  "Nessler’s reagent is toxic (mercury); handle with care and do not pipette by mouth.",
];

type WriteupInput = SaltWriteup & {
  cation: string;
  anion: string;
};

const WRITEUP_LIST: WriteupInput[] = [
  {
    cation: "NH₄⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; ammoniacal smell", "May be an ammonium salt"),
      row("Solubility", "Readily soluble in water", "Water-soluble salt"),
      row("Dry heating", "Salt sublimes; white sublimate on the cooler parts; smell of ammonia", "NH₄Cl (sal ammoniac) indicated"),
      row("Flame test", "No characteristic flame colour", "Not Na⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺"),
      row("Dilute H₂SO₄", "No characteristic gas", "CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, CH₃COO⁻ absent"),
      row("Conc. H₂SO₄", "Colourless pungent gas; white fumes with NH₄OH", "Cl⁻ may be present"),
    ],
    anionTests: chlorideAnion,
    cationTests: ammoniumCation,
    anionEquations: chlorideEq,
    cationEquations: ammoniumEq,
    related: [
      { cation: "NH₄⁺", anion: "CO₃²⁻" },
      { cation: "NH₄⁺", anion: "SO₄²⁻" },
      { cation: "Pb²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "Is NH₄Cl odourless?", a: "No. It smells of ammonia." },
      { q: "What is the confirmatory test for chloride?", a: "AgNO₃ gives a curdy white ppt of AgCl, soluble in NH₄OH. Chromyl chloride is a second confirmatory." },
      { q: "Which group is NH₄⁺?", a: "Group 0. Test it with NaOH / Nessler first and stop; do not run Groups I-VI." },
    ],
    viva: [
      { q: "Why does NH₄Cl sublime on dry heating?", a: "It dissociates to NH₃ and HCl which recombine on the cooler parts of the tube as a white sublimate." },
      { q: "Why is Nessler’s reagent used?", a: "It gives a characteristic brown ppt with ammonia, confirming NH₄⁺ even in small amounts." },
      { q: "Why is AgNO₃ added after acidifying with HNO₃?", a: "HNO₃ prevents phosphates, oxalates and carbonates of silver from precipitating; only AgCl / AgBr / AgI ppt." },
      { q: "Why white fumes with a HCl-dipped rod?", a: "NH₃ + HCl → NH₄Cl smoke." },
      { q: "Why is the chromyl chloride test not given by bromides/iodides?", a: "They form Br₂ / I₂, not a chromyl compound analogous to CrO₂Cl₂." },
      { q: "Why must the original solution not be made in conc. HCl for NH₄Cl?", a: "The salt is already a chloride; water extract is enough. Group I HCl is for other cations." },
      { q: "Why does red litmus turn blue with the gas?", a: "Ammonia is alkaline." },
      { q: "How is NH₄Cl used in Group III?", a: "NH₄Cl suppresses [OH⁻] by common-ion effect so only Group III hydroxides ppt, not Mg(OH)₂." },
    ],
    hindi: {
      title: "अमोनियम क्लोराइड (NH₄Cl) (हिन्दी में)",
      paragraphs: [
        "नमक: अमोनियम क्लोराइड। अम्लीय मूलक: क्लोराइड (Cl⁻)। क्षारीय मूलक: अमोनियम (NH₄⁺)।",
        "गंध अमोनिया जैसी होती है, गंधहीन नहीं। शुष्क ऊष्मा पर नमक उर्ध्वपातित हो जाता है।",
        "क्लोराइड की पुष्टि AgNO₃ से सफेद अवक्षेप (NH₄OH में घुलनशील) से होती है। अमोनियम की पुष्टि नैस्लर अभिकर्मक से भूरे अवक्षेप से होती है।",
      ],
    },
    precautions: commonPrecautions,
  },
  {
    cation: "Pb²⁺",
    anion: "CH₃COO⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; vinegar-like smell", "Acetate may be present"),
      row("Solubility", "Soluble in water", "Water-soluble lead salt (not the chloride/sulphate)"),
      row("Dry heating", "May crackle; vapours smell of vinegar; residue often yellow (PbO)", "Lead acetate indicated"),
      row("Flame test", "No alkali-earth flame; sometimes a pale bluish-white tinge", "Not Ba / Sr / Ca"),
      row("Dilute H₂SO₄", "Vinegar-like vapours of acetic acid", "CH₃COO⁻ may be present"),
      row("Conc. H₂SO₄", "Vinegar vapours; no chromyl / halide fumes of Cl₂, Br₂, I₂", "Acetate, not a halide"),
    ],
    anionTests: acetateAnion,
    cationTests: leadCation,
    anionEquations: [
      "2CH₃COO⁻ + 2H⁺ → 2CH₃COOH (vinegar smell)",
      "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (ester)",
      "3CH₃COO⁻ + Fe³⁺ → (CH₃COO)₃Fe (deep red)",
    ],
    cationEquations: leadEq,
    related: [
      { cation: "Pb²⁺", anion: "NO₃⁻" },
      { cation: "Pb²⁺", anion: "Cl⁻" },
      { cation: "NH₄⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "Does lead acetate smell?", a: "Yes. Vinegar smell from acetic acid, not from lead." },
      { q: "Which group is Pb²⁺?", a: "Group I. Dilute HCl gives white PbCl₂, soluble in hot water." },
      { q: "Confirmatory tests for lead?", a: "Yellow PbI₂ with KI (golden spangles) and yellow PbCrO₄ with chromate." },
    ],
    viva: [
      { q: "Why is lead placed in Group I?", a: "PbCl₂ is insoluble in cold dilute HCl." },
      { q: "Why is the ppt dissolved in hot water?", a: "PbCl₂ dissolves in hot water. AgCl does not. That is how you separate lead from silver." },
      { q: "What are golden spangles?", a: "Shining yellow crystals of PbI₂ that appear on cooling the hot solution." },
      { q: "Why vinegar smell with dilute acid?", a: "Acetate + H⁺ → acetic acid, which is volatile and smells of vinegar." },
      { q: "Why is the ester test done with conc. H₂SO₄?", a: "Conc. H₂SO₄ is a dehydrating catalyst for esterification." },
      { q: "Why must FeCl₃ be neutral?", a: "Free acid prevents formation of the deep-red ferric acetate complex." },
      { q: "Why yellow ppt with K₂CrO₄?", a: "PbCrO₄ is an insoluble yellow chromate used also as a pigment (chrome yellow)." },
      { q: "Why not pass H₂S in acid for this salt after Group I is positive?", a: "Once Pb²⁺ is confirmed, later groups are not run." },
    ],
    hindi: {
      title: "लेड एसीटेट (हिन्दी में)",
      paragraphs: [
        "नमक: लेड एसीटेट। अम्लीय मूलक: एसीटेट (सिरके जैसी गंध)। क्षारीय मूलक: लेड, वर्ग I।",
        "तनु HCl से सफेद PbCl₂, गर्म जल में घुल जाता है। KI से पीला PbI₂ (सुनहरे स्पैंगल्स)।",
        "एसीटेट की पुष्टि एस्टर परीक्षण (फल जैसी गंध) और उदासीन FeCl₃ से गहरे लाल रंग से होती है।",
      ],
    },
    precautions: commonPrecautions,
  },
  {
    cation: "NH₄⁺",
    anion: "CO₃²⁻",
    prelims: [
      row("Physical examination", "White solid; ammoniacal smell", "Ammonium salt"),
      row("Solubility", "Soluble in water", "Unlike CaCO₃ / BaCO₃, ammonium carbonate dissolves"),
      row("Dry heating", "NH₃ and CO₂ evolved; salt may disappear (volatile)", "Ammonium carbonate"),
      row("Dilute H₂SO₄", "Brisk effervescence of CO₂; lime water milky", "CO₃²⁻ present"),
      row("Conc. H₂SO₄", "CO₂ evolved; no halide fumes", "Carbonate, not halide"),
      row("Flame test", "No characteristic colour", "Not Ba / Sr / Ca"),
    ],
    anionTests: carbonateAnion,
    cationTests: ammoniumCation,
    anionEquations: carbonateEq,
    cationEquations: ammoniumEq,
    related: [
      { cation: "NH₄⁺", anion: "Cl⁻" },
      { cation: "Ca²⁺", anion: "CO₃²⁻" },
      { cation: "NH₄⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "Do you run cation Groups I-VI for ammonium carbonate?", a: "No. Confirm NH₄⁺ (Group 0) and stop." },
      { q: "Why does lime water go milky then clear?", a: "CaCO₃ ppt forms, then excess CO₂ converts it to soluble Ca(HCO₃)₂." },
      { q: "Is sodium nitroprusside a carbonate test?", a: "No. Nitroprusside is for sulphide. Carbonate is lime water." },
    ],
    viva: [
      { q: "Why brisk effervescence with dilute acid?", a: "Carbonate + acid → CO₂." },
      { q: "How do you distinguish CO₂ from SO₂?", a: "SO₂ has a burning-sulphur smell and decolourises acidified KMnO₄ / K₂Cr₂O₇; CO₂ does not." },
      { q: "Why is this salt soluble unlike chalk?", a: "Alkali and ammonium carbonates are soluble; Group II carbonates are not." },
      { q: "Why Nessler after NaOH?", a: "NaOH liberates NH₃; Nessler confirms it." },
      { q: "Why Group 0 first?", a: "NH₄⁺ would interfere later (NH₄OH is a group reagent). Always test ammonium first." },
      { q: "What happens on strong heating?", a: "Ammonium carbonate decomposes completely to gases." },
      { q: "Why milkiness of lime water?", a: "Insoluble CaCO₃." },
      { q: "Can sulphite give lime water milky?", a: "SO₂ also turns lime water milky (CaSO₃). Smell and KMnO₄ distinguish it." },
    ],
    hindi: {
      title: "अमोनियम कार्बोनेट (हिन्दी में)",
      paragraphs: [
        "नमक: अमोनियम कार्बोनेट। तनु अम्ल से तेज़ बुदबुदाहट (CO₂), चूने का पानी दूधिया।",
        "क्षारीय मूलक अमोनियम है। NaOH और नैस्लर। वर्ग I-VI आगे नहीं चलाते।",
        "यह नमक जल में घुलनशील है, कैल्शियम कार्बोनेट (चाक) नहीं।",
      ],
    },
    precautions: commonPrecautions,
  },
  {
    cation: "NH₄⁺",
    anion: "SO₄²⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; ammoniacal smell", "Ammonium salt, not odourless"),
      row("Solubility", "Soluble in water", "Unlike BaSO₄ / PbSO₄"),
      row("Dry heating", "May give NH₃; residue can leave sulphate", "Ammonium sulphate"),
      row("Dilute H₂SO₄", "No CO₂ / H₂S / SO₂", "Not carbonate / sulphide / sulphite"),
      row("Conc. H₂SO₄", "No halide fumes", "Not Cl⁻ / Br⁻ / I⁻"),
      row("Flame test", "No characteristic colour", "Not Ba / Ca / Sr"),
    ],
    anionTests: sulphateAnion,
    cationTests: ammoniumCation,
    anionEquations: sulphateEq,
    cationEquations: ammoniumEq,
    related: [
      { cation: "NH₄⁺", anion: "Cl⁻" },
      { cation: "Al³⁺", anion: "SO₄²⁻" },
      { cation: "Zn²⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "Is ammonium sulphate odourless?", a: "The solid can smell faintly of ammonia. Treat it as ammoniacal, not odourless." },
      { q: "Confirmatory test for sulphate?", a: "BaCl₂ gives white BaSO₄ insoluble even in conc. HCl." },
      { q: "Group of NH₄⁺?", a: "Group 0. Nessler brown ppt. Stop." },
    ],
    viva: [
      { q: "Why is BaSO₄ insoluble in conc. HCl while BaSO₃ dissolves?", a: "BaSO₄ is a highly insoluble sulphate; sulphite ppt dissolves with evolution of SO₂." },
      { q: "Why acidify before adding BaCl₂?", a: "To destroy carbonate / sulphite which would also give a white barium ppt." },
      { q: "Why Nessler for this salt?", a: "To confirm the ammonium cation after NaOH liberates NH₃." },
      { q: "Why no brown ring?", a: "The anion is sulphate, not nitrate." },
      { q: "Why Group 0 before sulphate tests?", a: "Anion tests can be done on soda extract; ammonium is still tested on the original salt with NaOH." },
      { q: "Why scratch not needed here unlike Mg?", a: "Sulphate ppt with BaCl₂ comes at once; MgNH₄PO₄ is slow and needs scratching." },
      { q: "Is (NH₄)₂SO₄ used in Group IV?", a: "No. Group IV uses (NH₄)₂S / H₂S in ammoniacal medium. Different salt." },
      { q: "Why white ppt with lead acetate?", a: "PbSO₄ is insoluble." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Al³⁺",
    anion: "SO₄²⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not a coloured / ammonium / acetate salt"),
      row("Solubility", "Soluble in water", "Common alum-type sulphate; formula is Al₂(SO₄)₃ not (Al)₂(SO₄)₃"),
      row("Dry heating", "Water of crystallisation may be lost; white residue", "Not a nitrate (no brown fumes)"),
      row("Dilute H₂SO₄", "No gas", "Not carbonate"),
      row("Conc. H₂SO₄", "No halide / NO₂ fumes", "Not Cl⁻ / Br⁻ / I⁻ / NO₃⁻"),
      row("Flame test", "No characteristic colour", "Not Ba / Sr / Ca / Cu"),
    ],
    anionTests: sulphateAnion,
    cationTests: aluminiumCation,
    anionEquations: sulphateEq,
    cationEquations: [
      "Al³⁺ + 3NH₄OH → Al(OH)₃ ↓ + 3NH₄⁺",
      "Al(OH)₃ + NaOH → Na[Al(OH)₄] (soluble)",
    ],
    related: [
      { cation: "Al³⁺", anion: "NO₃⁻" },
      { cation: "Zn²⁺", anion: "SO₄²⁻" },
      { cation: "NH₄⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "What is the correct formula?", a: "Al₂(SO₄)₃. Parentheses only around polyatomic SO₄ because its subscript is 3." },
      { q: "Which group is Al³⁺?", a: "Group III. NH₄Cl + NH₄OH gives a white gelatinous ppt. Blue lake is confirmatory." },
      { q: "What does aluminium sulphate look like?", a: "White. Group III cation, sulphate anion (BaCl₂)." },
    ],
    viva: [
      { q: "Why is NH₄Cl added before NH₄OH in Group III?", a: "Common-ion effect lowers [OH⁻] so Mg(OH)₂ does not ppt; only Al / Fe hydroxides do." },
      { q: "Why is the ppt gelatinous?", a: "Al(OH)₃ is a hydrated gelatinous hydroxide." },
      { q: "Why does it dissolve in excess NaOH?", a: "Al(OH)₃ is amphoteric and forms [Al(OH)₄]⁻." },
      { q: "What is the blue lake test?", a: "Al(OH)₃ adsorbs blue litmus and floats as a blue lake." },
      { q: "How is Al³⁺ distinguished from Zn²⁺?", a: "Zn is Group IV (white ZnS with H₂S / NH₄OH). Al ppt appears in Group III before that." },
      { q: "Why BaCl₂ for the anion?", a: "Sulphate gives acid-insoluble BaSO₄." },
      { q: "Is this the same as potash alum?", a: "Potash alum is K₂SO₄·Al₂(SO₄)₃·24H₂O. This writeup is the simple sulphate Al₂(SO₄)₃." },
      { q: "Why is the salt white, not coloured?", a: "Al³⁺ has no d-d colour; unlike Cu²⁺ / Fe³⁺ / Ni²⁺." },
    ],
    hindi: {
      title: "ऐलुमिनियम सल्फेट (हिन्दी में)",
      paragraphs: [
        "सूत्र Al₂(SO₄)₃ है, (Al)₂(SO₄)₃ नहीं। नमक सफेद और गंधहीन है।",
        "क्षारीय मूलक वर्ग III: NH₄Cl + NH₄OH से सफेद जिलेटिनी अवक्षेप, ब्लू लेक परीक्षण।",
        "अम्लीय मूलक सल्फेट: BaCl₂ से सफेद BaSO₄ जो सांद्र HCl में नहीं घुलता।",
      ],
    },
    precautions: commonPrecautions,
  },
  {
    cation: "Pb²⁺",
    anion: "NO₃⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not acetate / ammonium"),
      row("Solubility", "Soluble in water", "All nitrates are soluble"),
      row("Dry heating", "Decrepitates (crackling); brown fumes of NO₂; yellow residue of PbO", "Lead nitrate (typical dry heating)"),
      row("Flame test", "No apple-green / brick-red / crimson", "Not Ba / Ca / Sr"),
      row("Dilute H₂SO₄", "No CO₂", "Not carbonate"),
      row("Conc. H₂SO₄", "Brown fumes of NO₂, stronger with copper turnings", "NO₃⁻ may be present"),
    ],
    anionTests: nitrateAnion,
    cationTests: leadCation,
    anionEquations: [
      "2Pb(NO₃)₂ → 2PbO + 4NO₂ ↑ + O₂ ↑ (dry heating)",
      ...nitrateEq,
    ],
    cationEquations: leadEq,
    related: [
      { cation: "Pb²⁺", anion: "CH₃COO⁻" },
      { cation: "Pb²⁺", anion: "Cl⁻" },
      { cation: "Ba²⁺", anion: "NO₃⁻" },
    ],
    faqs: [
      { q: "What happens on heating lead nitrate?", a: "Crackling, brown NO₂, yellow PbO residue. 2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂." },
      { q: "Confirmatory test for nitrate?", a: "Brown ring with FeSO₄ and conc. H₂SO₄." },
      { q: "Group of Pb²⁺?", a: "Group I. White PbCl₂ with dilute HCl, soluble in hot water." },
    ],
    viva: [
      { q: "Why does lead nitrate crackle?", a: "Trapped water / crystals burst on heating (decrepitation), together with decomposition." },
      { q: "Why brown fumes?", a: "NO₂ from thermal decomposition of nitrate." },
      { q: "Why is the residue yellow?", a: "PbO (litharge) is yellow." },
      { q: "Why freshly prepared FeSO₄?", a: "Fe²⁺ oxidises on standing and the ring fails." },
      { q: "Why add FeSO₄ slowly down the side?", a: "To form two layers so the ring appears at the junction. NCERT adds FeSO₄ over cooled conc. H₂SO₄; adding the acid down the side after FeSO₄ also works." },
      { q: "Why Group I before nitrate confirmatory?", a: "You may do anion first on soda extract; cation on original solution with HCl." },
      { q: "Does nitrite also give a brown ring?", a: "Nitrite gives a ring even with dilute H₂SO₄; nitrate needs conc. H₂SO₄." },
      { q: "Why is Pb(NO₃)₂ soluble unlike PbCl₂?", a: "Nitrates of all metals are soluble." },
    ],
    hindi: {
      title: "लेड नाइट्रेट (हिन्दी में)",
      paragraphs: [
        "शुष्क ऊष्मा: चटचटाहट, भूरे NO₂ धुएँ, पीला PbO अवशेष। यह पहचान बहुत महत्वपूर्ण है।",
        "अम्लीय मूलक नाइट्रेट: ब्राउन रिंग परीक्षण। क्षारीय मूलक लेड: वर्ग I, KI से पीला अवक्षेप।",
        "शुष्क ऊष्मा पर भूरे धुएँ और पीला अवशेष नाइट्रेट की पहचान है।",
      ],
    },
    precautions: commonPrecautions,
  },
  {
    cation: "Zn²⁺",
    anion: "SO₄²⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not Cu²⁺ / Fe / Ni"),
      row("Solubility", "Soluble in water (white vitriol)", "Soluble sulphate"),
      row("Dry heating", "Water of crystallisation lost; white residue", "Not a nitrate"),
      row("Dilute / conc. H₂SO₄", "No characteristic gas", "Not CO₃²⁻ / Cl⁻ / Br⁻ / I⁻ / NO₃⁻"),
      row("Flame test", "No characteristic colour", "Not Ba / Ca / Sr / Cu"),
      row("Action of NaOH on a drop of solution", "White ppt soluble in excess", "Zn²⁺ or Al³⁺ possible; groups decide"),
    ],
    anionTests: sulphateAnion,
    cationTests: zincCation,
    anionEquations: sulphateEq,
    cationEquations: [
      "Zn²⁺ + H₂S → ZnS ↓ (white) + 2H⁺ (alkaline medium)",
      "Zn²⁺ + 2OH⁻ → Zn(OH)₂ ↓ ; Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻",
    ],
    related: [
      { cation: "Zn²⁺", anion: "Cl⁻" },
      { cation: "Al³⁺", anion: "SO₄²⁻" },
      { cation: "Mg²⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "Colour of ZnS?", a: "White. Black would be CuS / PbS / NiS." },
      { q: "Group of Zn²⁺?", a: "Group IV. H₂S in ammoniacal medium." },
      { q: "Why does Zn(OH)₂ dissolve in excess NaOH?", a: "Amphoteric; forms zincate." },
    ],
    viva: [
      { q: "Why is H₂S passed in alkaline medium for Group IV?", a: "[S²⁻] is higher in alkaline solution, enough to ppt ZnS / MnS / NiS / CoS." },
      { q: "Why not in acidic medium?", a: "In acid, [S²⁻] is too low for ZnS (Ksp) but enough for CuS (Group II)." },
      { q: "How is Zn distinguished from Al?", a: "Al ppts in Group III before H₂S; Zn does not." },
      { q: "Why bluish-white ferrocyanide ppt?", a: "Zinc ferrocyanide is bluish-white; copper’s is chocolate-brown." },
      { q: "Why BaCl₂ here?", a: "Anion is sulphate." },
      { q: "Why white salt?", a: "Zn²⁺ is d¹⁰, so no d-d colour." },
      { q: "Why heat with excess NaOH?", a: "Dissolution of Zn(OH)₂ is clearer on warming." },
      { q: "Is ZnS soluble in HCl?", a: "Yes. CuS is not. Used when dissolving the Group IV ppt." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Ba²⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not ammonium / acetate / copper"),
      row("Solubility", "Soluble in water", "BaCl₂ is soluble; BaSO₄ / BaCO₃ are not"),
      row("Dry heating", "No sublimation; no brown fumes", "Not NH₄Cl / lead nitrate"),
      row("Flame test", "Apple-green flame", "Ba²⁺ indicated"),
      row("Dilute H₂SO₄", "No CO₂; a white ppt of BaSO₄ may form", "Not carbonate; sulphate from the acid"),
      row("Conc. H₂SO₄", "Colourless HCl gas; white fumes with NH₄OH", "Cl⁻ may be present"),
    ],
    anionTests: chlorideAnion,
    cationTests: bariumCation,
    anionEquations: chlorideEq,
    cationEquations: [
      "Ba²⁺ + CO₃²⁻ → BaCO₃ ↓",
      "Ba²⁺ + CrO₄²⁻ → BaCrO₄ ↓ (yellow)",
    ],
    related: [
      { cation: "Ba²⁺", anion: "NO₃⁻" },
      { cation: "Ba²⁺", anion: "Br⁻" },
      { cation: "Sr²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "Is the formula Ba(Cl)₂?", a: "No. Cl is monoatomic, so write BaCl₂, not Ba(Cl)₂." },
      { q: "Flame colour of barium?", a: "Apple-green." },
      { q: "Group of Ba²⁺?", a: "Group V. (NH₄)₂CO₃ after Groups I-IV are absent." },
    ],
    viva: [
      { q: "Why apple-green flame?", a: "Characteristic atomic emission of barium." },
      { q: "Why is the wire cleaned with conc. HCl?", a: "To convert the salt to volatile chloride and remove traces of previous salts." },
      { q: "Why Group V after I-IV are absent?", a: "Otherwise carbonates of earlier groups would also ppt with (NH₄)₂CO₃." },
      { q: "Why acetic acid before K₂CrO₄?", a: "BaCrO₄ ppts in acetic acid. SrCrO₄ does that less readily, which helps tell Ba from Sr." },
      { q: "Why AgNO₃ for the anion?", a: "Cl⁻ gives curdy white AgCl soluble in NH₄OH." },
      { q: "Why is BaCl₂ used as a reagent for sulphate?", a: "Because BaSO₄ is extremely insoluble. Same cation plus sulphate." },
      { q: "Why no Nessler?", a: "Cation is Ba²⁺, not NH₄⁺." },
      { q: "Why dilute H₂SO₄ can confuse?", a: "It precipitates BaSO₄ from a soluble barium salt. That is not a carbonate test." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Al³⁺",
    anion: "NO₃⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not copper / iron / ammonium"),
      row("Solubility", "Soluble in water", "Nitrates are soluble"),
      row("Dry heating", "May give brown fumes of NO₂ on strong heating", "Nitrate indicated"),
      row("Conc. H₂SO₄ + Cu turnings", "Brown fumes; solution may turn blue from Cu", "NO₃⁻ may be present"),
      row("Dilute H₂SO₄", "No CO₂", "Not carbonate"),
      row("Flame test", "No characteristic colour", "Not Ba / Ca / Sr / Cu"),
    ],
    anionTests: nitrateAnion,
    cationTests: aluminiumCation,
    anionEquations: nitrateEq,
    cationEquations: [
      "Al³⁺ + 3NH₄OH → Al(OH)₃ ↓ + 3NH₄⁺",
      "Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻",
    ],
    related: [
      { cation: "Al³⁺", anion: "SO₄²⁻" },
      { cation: "Pb²⁺", anion: "NO₃⁻" },
      { cation: "Ba²⁺", anion: "NO₃⁻" },
    ],
    faqs: [
      { q: "Brown ring plus Group III?", a: "Yes. Nitrate anion and aluminium cation." },
      { q: "Lake test?", a: "Blue lake with litmus + NH₄OH confirms Al³⁺." },
      { q: "Formula?", a: "Al(NO₃)₃. Parentheses around the polyatomic nitrate." },
    ],
    viva: [
      { q: "Why brown ring?", a: "Nitroso-ferrous sulphate at the junction with conc. H₂SO₄." },
      { q: "Why Group III for Al?", a: "Al(OH)₃ ppts with NH₄Cl + NH₄OH." },
      { q: "Why amphoteric?", a: "Al(OH)₃ dissolves in excess NaOH; Fe(OH)₃ does not." },
      { q: "Why NH₄Cl in Group III?", a: "To keep [OH⁻] low." },
      { q: "Why not BaCl₂?", a: "Anion is nitrate, not sulphate." },
      { q: "Why white salt?", a: "Al³⁺ is colourless." },
      { q: "Why Cu turnings with conc. H₂SO₄?", a: "They reduce nitrate to NO₂, a preliminary nitrate test." },
      { q: "Does Al³⁺ give a flame colour?", a: "No useful flame test in school labs." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Cu²⁺",
    anion: "SO₄²⁻",
    prelims: [
      row("Physical examination", "Blue crystalline solid (blue vitriol); odourless", "Cu²⁺ present, not a white salt"),
      row("Solubility", "Soluble in water giving a blue solution", "Hydrated Cu²⁺ ions"),
      row("Dry heating", "Water lost; residue white anhydrous CuSO₄, then black CuO on strong heating", "Hydrated copper sulphate"),
      row("Flame test", "Green flame with a blue centre", "Copper indicated"),
      row("Dilute H₂SO₄", "No CO₂", "Not carbonate"),
      row("Conc. H₂SO₄", "No halide / NO₂ fumes", "Anion is sulphate, not nitrate / halide"),
    ],
    anionTests: sulphateAnion,
    cationTests: copperCation,
    anionEquations: sulphateEq,
    cationEquations: [
      "Cu²⁺ + H₂S → CuS ↓ (black) + 2H⁺",
      "Cu(OH)₂ + 4NH₄OH → [Cu(NH₃)₄]²⁺ (deep blue) + 2OH⁻ + 4H₂O",
      "2Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆] ↓ (chocolate-brown)",
    ],
    related: [
      { cation: "Zn²⁺", anion: "SO₄²⁻" },
      { cation: "Al³⁺", anion: "SO₄²⁻" },
      { cation: "Mg²⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "Is copper sulphate white?", a: "No. Hydrated CuSO₄·5H₂O is blue. Anhydrous is white; the practical salt in the bottle is blue." },
      { q: "Deep blue with ammonia?", a: "Excess NH₄OH gives tetraamminecopper(II), deep blue." },
      { q: "Group of Cu²⁺?", a: "Group II. Black CuS with H₂S in dilute HCl." },
    ],
    viva: [
      { q: "Why is the salt blue?", a: "[Cu(H₂O)₆]²⁺ absorbs in the orange-red and appears blue." },
      { q: "Why black ppt with H₂S?", a: "CuS is very insoluble and black." },
      { q: "Why H₂S in acidic medium?", a: "Group II sulphides ppt even at low [S²⁻]; ZnS would not." },
      { q: "Why deep blue with excess NH₃?", a: "Formation of [Cu(NH₃)₄]²⁺." },
      { q: "Why chocolate-brown ferrocyanide?", a: "Copper ferrocyanide. Zinc ferrocyanide is bluish-white." },
      { q: "Why BaCl₂?", a: "Sulphate anion." },
      { q: "What is blue vitriol?", a: "CuSO₄·5H₂O." },
      { q: "Why does anhydrous CuSO₄ turn white?", a: "Loss of water of crystallisation; used as a test for water." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Mg²⁺",
    anion: "SO₄²⁻",
    prelims: [
      row("Physical examination", "White crystalline solid (Epsom salt); odourless", "Not copper / iron"),
      row("Solubility", "Soluble in water", "MgSO₄ is soluble"),
      row("Dry heating", "Water of crystallisation lost", "Hydrated sulphate"),
      row("Flame test", "No characteristic colour", "Not Ba / Ca / Sr"),
      row("Dilute / conc. H₂SO₄", "No characteristic gas", "Not CO₃²⁻ / halide / nitrate"),
      row("Groups I-V", "No ppt with the group reagents", "Proceed to Group VI"),
    ],
    anionTests: sulphateAnion,
    cationTests: magnesiumCation,
    anionEquations: sulphateEq,
    cationEquations: [
      "Mg²⁺ + NH₄⁺ + PO₄³⁻ → MgNH₄PO₄ ↓",
    ],
    related: [
      { cation: "Zn²⁺", anion: "SO₄²⁻" },
      { cation: "Ca²⁺", anion: "CO₃²⁻" },
      { cation: "NH₄⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "Group of Mg²⁺?", a: "Group VI, the leftover cation. Na₂HPO₄ gives MgNH₄PO₄. Magneson gives a blue lake." },
      { q: "Why no ppt in Group V?", a: "MgCO₃ is kept in solution by ammonium salts; it does not ppt with (NH₄)₂CO₃ under Group V conditions." },
      { q: "BaCl₂?", a: "Yes. Sulphate." },
    ],
    viva: [
      { q: "Why scratch the walls?", a: "MgNH₄PO₄ is slow to crystallise; scratching starts precipitation." },
      { q: "Why NH₄⁺ in the ppt?", a: "The ppt is magnesium ammonium phosphate." },
      { q: "Why Magneson?", a: "Adsorption indicator / lake test for Mg(OH)₂." },
      { q: "Why is Mg not Group V?", a: "In the presence of NH₄Cl, MgCO₃ does not ppt." },
      { q: "Why white?", a: "Mg²⁺ has no d-electrons of a chromophore." },
      { q: "Epsom salt?", a: "MgSO₄·7H₂O." },
      { q: "Why BaCl₂ still works?", a: "Sulphate is independent of the cation group." },
      { q: "Could this be ZnSO₄?", a: "Zn would have given white ZnS in Group IV." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Pb²⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "White solid; odourless", "Not acetate"),
      row("Solubility", "Sparingly soluble in cold water; soluble in hot water", "Characteristic of PbCl₂"),
      row("Dry heating", "May melt; no sublimate of NH₄Cl; no brown NO₂", "Not ammonium chloride / lead nitrate"),
      row("Dilute H₂SO₄", "White ppt of PbSO₄ may form; no CO₂", "Not carbonate"),
      row("Conc. H₂SO₄", "HCl gas (from chloride) on heating", "Cl⁻ may be present"),
      row("Flame test", "No apple-green / brick-red", "Not Ba / Ca"),
    ],
    anionTests: chlorideAnion,
    cationTests: leadCation,
    anionEquations: chlorideEq,
    cationEquations: leadEq,
    related: [
      { cation: "Pb²⁺", anion: "NO₃⁻" },
      { cation: "Pb²⁺", anion: "CH₃COO⁻" },
      { cation: "Ba²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "Why is PbCl₂ only slightly soluble?", a: "It is the Group I chloride. Hot water dissolves it; it re-ppts on cooling." },
      { q: "AgNO₃ on a lead chloride salt?", a: "Still positive for Cl⁻ on the soda extract. Cation tests use dilute HCl / KI / chromate." },
      { q: "Group?", a: "Group I cation + halide anion." },
    ],
    viva: [
      { q: "Why dissolve in hot water?", a: "Solubility of PbCl₂ rises sharply with temperature." },
      { q: "Why golden spangles with KI?", a: "PbI₂ crystallises as shining yellow plates." },
      { q: "Why chromyl chloride can still work?", a: "The salt contains chloride." },
      { q: "How is this different from NH₄Cl?", a: "No ammoniacal smell, no sublimation, Group I lead tests instead of Nessler." },
      { q: "Why might original solution be made in hot water?", a: "Cold water does not dissolve enough PbCl₂." },
      { q: "Why yellow with chromate?", a: "PbCrO₄." },
      { q: "Why not Group II after this?", a: "Lead is already confirmed in Group I (though Pb²⁺ can also ppt as PbS later if missed)." },
      { q: "Is the formula Pb(Cl)₂?", a: "No. Write PbCl₂." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Sr²⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "White solid; odourless", "Not copper / ammonium"),
      row("Solubility", "Soluble in water", "Soluble chloride"),
      row("Flame test", "Crimson-red flame", "Sr²⁺ indicated"),
      row("Dilute H₂SO₄", "No CO₂; SrSO₄ may slowly ppt", "Not carbonate"),
      row("Conc. H₂SO₄", "HCl gas; white fumes with NH₄OH", "Cl⁻ may be present"),
      row("Dry heating", "No brown fumes / sublimation", "Not nitrate / NH₄Cl"),
    ],
    anionTests: chlorideAnion,
    cationTests: strontiumCation,
    anionEquations: chlorideEq,
    cationEquations: [
      "Sr²⁺ + CO₃²⁻ → SrCO₃ ↓",
      "Sr²⁺ + SO₄²⁻ → SrSO₄ ↓",
    ],
    related: [
      { cation: "Ba²⁺", anion: "Cl⁻" },
      { cation: "Ca²⁺", anion: "CO₃²⁻" },
      { cation: "Ba²⁺", anion: "NO₃⁻" },
    ],
    faqs: [
      { q: "Flame of strontium?", a: "Crimson (carmine) red. Barium is apple-green; calcium is brick-red." },
      { q: "Group?", a: "Group V." },
      { q: "Confirmatory vs barium?", a: "SrSO₄ with ammonium sulphate; barium gives BaCrO₄ in acetic acid more readily." },
    ],
    viva: [
      { q: "Why crimson flame?", a: "Atomic emission of strontium." },
      { q: "How is Sr distinguished from Ca?", a: "SrSO₄ ppts with (NH₄)₂SO₄; CaSO₄ is more soluble. Ca gives brick-red flame and oxalate ppt." },
      { q: "How from Ba?", a: "Ba: apple-green flame and yellow BaCrO₄ in acetic acid." },
      { q: "Why Group V?", a: "Carbonate ppt with (NH₄)₂CO₃ after earlier groups are absent." },
      { q: "Why AgNO₃?", a: "Chloride anion." },
      { q: "Why no Nessler?", a: "Not ammonium." },
      { q: "Why HCl on the wire?", a: "Volatile chloride gives a better flame." },
      { q: "Is SrCl₂ on the CBSE list?", a: "Sr²⁺ is a Group V cation in the qualitative analysis scheme." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Ba²⁺",
    anion: "NO₃⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not copper"),
      row("Solubility", "Soluble in water", "Nitrate"),
      row("Dry heating", "Crackling possible; brown fumes of NO₂; residue related to BaO", "Nitrate of an alkaline earth"),
      row("Flame test", "Apple-green flame", "Ba²⁺"),
      row("Dilute H₂SO₄", "White ppt of BaSO₄; no CO₂", "Not carbonate; sulphate forms from the acid"),
      row("Conc. H₂SO₄ + Cu", "Brown NO₂ fumes", "NO₃⁻ may be present"),
    ],
    anionTests: nitrateAnion,
    cationTests: bariumCation,
    anionEquations: nitrateEq,
    cationEquations: [
      "Ba²⁺ + CrO₄²⁻ → BaCrO₄ ↓",
    ],
    related: [
      { cation: "Ba²⁺", anion: "Cl⁻" },
      { cation: "Pb²⁺", anion: "NO₃⁻" },
      { cation: "Al³⁺", anion: "NO₃⁻" },
    ],
    faqs: [
      { q: "Barium nitrate salt analysis?", a: "Apple-green flame + brown ring. Group V barium, nitrate anion." },
      { q: "Why not BaCl₂ tests only?", a: "There is no chloride here. Skip AgNO₃ / chromyl chloride." },
      { q: "Formula?", a: "Ba(NO₃)₂." },
    ],
    viva: [
      { q: "Why apple-green and brown ring together?", a: "Cation Ba²⁺, anion NO₃⁻." },
      { q: "Why brown fumes on heating?", a: "Decomposition of nitrate to NO₂." },
      { q: "Why BaSO₄ with dilute H₂SO₄?", a: "Barium salts + sulphate ions ppt BaSO₄. Not a carbonate test." },
      { q: "Why K₂CrO₄?", a: "Confirmatory for barium in Group V." },
      { q: "Why freshly prepared FeSO₄?", a: "Brown ring fails with oxidised ferrous sulphate." },
      { q: "Flame wire?", a: "Conc. HCl, non-luminous flame, clean nichrome / platinum." },
      { q: "Group?", a: "V." },
      { q: "Difference from BaCl₂?", a: "Anion tests: brown ring vs chloride tests." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Ca²⁺",
    anion: "CO₃²⁻",
    prelims: [
      row("Physical examination", "White chalky solid; odourless", "Chalk / limestone / marble type"),
      row("Solubility", "Insoluble in water; dissolves in dilute acid with effervescence", "Insoluble carbonate"),
      row("Dry heating", "CO₂ evolved; residue is CaO (lime), alkaline to moist litmus", "Calcium carbonate"),
      row("Flame test", "Brick-red flame", "Ca²⁺ indicated"),
      row("Dilute H₂SO₄ / HCl", "Brisk effervescence of CO₂; lime water milky", "CO₃²⁻ present"),
      row("Conc. H₂SO₄", "CO₂; no halide fumes", "Not a halide"),
    ],
    anionTests: carbonateAnion,
    cationTests: calciumCation,
    anionEquations: carbonateEq,
    cationEquations: [
      "CaCO₃ → CaO + CO₂ ↑ (heat)",
      "Ca²⁺ + C₂O₄²⁻ → CaC₂O₄ ↓",
    ],
    related: [
      { cation: "NH₄⁺", anion: "CO₃²⁻" },
      { cation: "Sr²⁺", anion: "Cl⁻" },
      { cation: "Ba²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "Why chalky and insoluble?", a: "Group II carbonates are water-insoluble. Ammonium carbonate is soluble. Different salt." },
      { q: "Flame?", a: "Brick-red." },
      { q: "Lime water?", a: "CO₂ from the carbonate turns it milky." },
    ],
    viva: [
      { q: "Why insoluble in water but soluble in acid?", a: "Acid converts CO₃²⁻ to CO₂ and leaves soluble Ca²⁺." },
      { q: "How is original solution prepared?", a: "Dissolve in dilute HCl, then proceed with cation groups (CO₂ must be boiled off)." },
      { q: "Why brick-red flame?", a: "Calcium emission." },
      { q: "Why oxalate confirmatory?", a: "CaC₂O₄ is insoluble in acetic acid." },
      { q: "How from Sr / Ba?", a: "Flame colours and (NH₄)₂SO₄ / K₂CrO₄ distinctions." },
      { q: "What is the residue after heating?", a: "CaO; it turns moist red litmus blue." },
      { q: "Why milkiness disappears with excess CO₂?", a: "Bicarbonate formation." },
      { q: "Is this a Group V salt?", a: "Yes. Ca²⁺ is Group V. The anion is carbonate, so do the dilute-acid test first." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Zn²⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "White deliquescent solid; odourless", "Not copper"),
      row("Solubility", "Soluble in water", "Soluble chloride"),
      row("Dry heating", "May give white fumes of ZnO on very strong heating; no NH₃", "Not NH₄Cl"),
      row("Dilute H₂SO₄", "No CO₂", "Not carbonate"),
      row("Conc. H₂SO₄", "HCl gas; white fumes with NH₄OH", "Cl⁻ may be present"),
      row("Flame test", "No characteristic alkali-earth colour", "Not Ba / Ca / Sr"),
    ],
    anionTests: chlorideAnion,
    cationTests: zincCation,
    anionEquations: chlorideEq,
    cationEquations: [
      "Zn²⁺ + H₂S → ZnS ↓ (white)  (ammoniacal)",
      "Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻",
    ],
    related: [
      { cation: "Zn²⁺", anion: "SO₄²⁻" },
      { cation: "Al³⁺", anion: "SO₄²⁻" },
      { cation: "Ba²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "School file experiment?", a: "ZnCl₂ is a common assigned salt: Group IV zinc + chloride confirmatory." },
      { q: "White ZnS?", a: "Yes. Black would be copper / lead / nickel sulphide." },
      { q: "Formula Zn(Cl)₂?", a: "No. Write ZnCl₂." },
    ],
    viva: [
      { q: "Why Group IV?", a: "ZnS ppts with H₂S in ammoniacal medium." },
      { q: "Why excess NaOH?", a: "Amphoteric zinc hydroxide dissolves." },
      { q: "Why AgNO₃?", a: "Chloride anion." },
      { q: "Difference from ZnSO₄?", a: "Anion tests: chloride vs BaCl₂ sulphate." },
      { q: "Difference from AlCl₃ / alum?", a: "Al is Group III gelatinous hydroxide and blue lake." },
      { q: "Why white fumes with NH₄OH in the anion test?", a: "HCl + NH₃ → NH₄Cl smoke." },
      { q: "Why chromyl chloride?", a: "Second confirmatory for chloride." },
      { q: "Why not Nessler?", a: "Cation is Zn²⁺." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "NH₄⁺",
    anion: "C₂O₄²⁻",
    prelims: [
      row("Physical examination", "White solid; ammoniacal smell", "Ammonium salt"),
      row("Solubility", "Soluble in water", "Ammonium oxalate is soluble"),
      row("Dry heating", "NH₃ evolved; residue may char slightly; CO / CO₂ on stronger heating with acid later", "Ammonium + oxalate"),
      row("Dilute H₂SO₄", "No brisk CO₂ like carbonate", "Not carbonate"),
      row("Conc. H₂SO₄", "CO + CO₂; CO burns with a blue flame", "Oxalate indicated"),
      row("Flame test", "No characteristic colour", "Not Ba / Ca / Sr"),
    ],
    anionTests: oxalateAnion,
    cationTests: ammoniumCation,
    anionEquations: [
      "C₂O₄²⁻ + 2H⁺ + conc. H₂SO₄ → CO ↑ + CO₂ ↑ + H₂O",
      "Ca²⁺ + C₂O₄²⁻ → CaC₂O₄ ↓",
      "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O",
    ],
    cationEquations: ammoniumEq,
    related: [
      { cation: "NH₄⁺", anion: "Cl⁻" },
      { cation: "NH₄⁺", anion: "CO₃²⁻" },
      { cation: "Ca²⁺", anion: "CO₃²⁻" },
    ],
    faqs: [
      { q: "School experiment 10?", a: "Ammonium oxalate: CaCl₂ white ppt of oxalate + Nessler for NH₄⁺." },
      { q: "Why KMnO₄ decolourises?", a: "Oxalate reduces permanganate in warm dilute H₂SO₄." },
      { q: "Group 0 then stop?", a: "Yes." },
    ],
    viva: [
      { q: "Why blue flame at the mouth with conc. H₂SO₄?", a: "CO burns with a blue flame; CO₂ does not burn." },
      { q: "Why CaCl₂ in acetic acid?", a: "Calcium oxalate is insoluble in acetic acid; calcium phosphate / carbonate would not survive acetic acid the same way." },
      { q: "Why warm KMnO₄?", a: "The redox reaction is slow in the cold; it is autocatalysed by Mn²⁺ on warming." },
      { q: "Why Nessler?", a: "Ammonium cation." },
      { q: "Why not lime water as the main anion test?", a: "CO₂ from oxalate + conc. H₂SO₄ is mixed with CO; dilute acid does not give brisk carbonate-like CO₂." },
      { q: "Why Group 0 first?", a: "Always, for any ammonium salt." },
      { q: "Difference from ammonium carbonate?", a: "Carbonate: dilute acid, lime water. Oxalate: conc. H₂SO₄, CaCl₂, KMnO₄." },
      { q: "Why is the salt used as a Group V reagent?", a: "(NH₄)₂C₂O₄ ppts Ca²⁺ as oxalate. Here it is the unknown itself." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Ba²⁺",
    anion: "Br⁻",
    prelims: [
      row("Physical examination", "White solid; odourless", "Not copper / ammonium"),
      row("Solubility", "Soluble in water", "Soluble barium halide"),
      row("Flame test", "Apple-green flame", "Ba²⁺"),
      row("Dilute H₂SO₄", "No CO₂; BaSO₄ may ppt", "Not carbonate"),
      row("Conc. H₂SO₄", "Reddish-brown vapours of Br₂", "Br⁻ may be present"),
      row("Dry heating", "No brown NO₂ of nitrate", "Not Ba(NO₃)₂"),
    ],
    anionTests: bromideAnion,
    cationTests: bariumCation,
    anionEquations: [
      "2Br⁻ + 2H₂SO₄ (conc.) → Br₂ ↑ + SO₂ + 2H₂O + SO₄²⁻",
      "Ag⁺ + Br⁻ → AgBr ↓ (pale yellow)",
    ],
    cationEquations: [
      "Ba²⁺ + CrO₄²⁻ → BaCrO₄ ↓",
    ],
    related: [
      { cation: "Ba²⁺", anion: "Cl⁻" },
      { cation: "Ba²⁺", anion: "NO₃⁻" },
      { cation: "Zn²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "Why reddish-brown fumes?", a: "Conc. H₂SO₄ liberates Br₂ from bromides. Chlorides give colourless HCl; iodides give violet I₂." },
      { q: "School file salt?", a: "BaBr₂ shows up in school practical files even if it is uncommon in search." },
      { q: "Flame + halide?", a: "Apple-green barium, pale-yellow AgBr." },
    ],
    viva: [
      { q: "Why reddish-brown vapours?", a: "Bromine." },
      { q: "Why layer test?", a: "Br₂ is more soluble in CCl₄ / CHCl₃ and colours the organic layer orange-brown." },
      { q: "AgBr vs AgCl vs AgI?", a: "AgCl white, AgBr pale yellow, AgI yellow. AgCl readily soluble in NH₄OH; AgBr sparingly; AgI insoluble." },
      { q: "Why apple-green?", a: "Barium flame." },
      { q: "Why K₂CrO₄?", a: "Group V confirmatory for Ba²⁺." },
      { q: "Why not chromyl chloride?", a: "That test is for chlorides, not bromides." },
      { q: "Why not brown ring?", a: "Anion is bromide, not nitrate." },
      { q: "Formula Ba(Br)₂?", a: "No. Write BaBr₂." },
    ],
    precautions: commonPrecautions,
  },
  {
    cation: "Fe²⁺",
    anion: "SO₄²⁻",
    prelims: [
      row("Physical examination", "Pale green crystals (green vitriol, FeSO₄·7H₂O); odourless. Old samples have yellowish-brown patches", "Fe²⁺ may be present; brown patches are Fe³⁺ from air oxidation"),
      row("Solubility", "Soluble in water giving a pale green solution; slightly turbid unless a few drops of dilute H₂SO₄ are added", "Hydrated Fe²⁺ ions; the salt hydrolyses slightly"),
      row("Dry heating", "Water of crystallisation lost and the crystals turn white; on strong heating SO₂ (burning-sulphur smell) and white fumes of SO₃; reddish-brown residue of Fe₂O₃", "Ferrous sulphate indicated"),
      row("Flame test", "No characteristic flame colour", "Not Na⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺"),
      row("Dilute H₂SO₄", "No characteristic gas", "CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, CH₃COO⁻ absent"),
      row("Conc. H₂SO₄", "No HCl / Br₂ / I₂ / NO₂ fumes", "Cl⁻, Br⁻, I⁻, NO₃⁻ absent; test for SO₄²⁻"),
    ],
    anionTests: sulphateAnion,
    cationTests: ironIICation,
    anionEquations: [
      "FeSO₄·7H₂O → FeSO₄ + 7H₂O (gentle heating)",
      "2FeSO₄ → Fe₂O₃ + SO₂ ↑ + SO₃ ↑ (strong heating)",
      ...sulphateEq,
    ],
    cationEquations: ironIIEq,
    related: [
      { cation: "Cu²⁺", anion: "SO₄²⁻" },
      { cation: "Zn²⁺", anion: "SO₄²⁻" },
      { cation: "NH₄⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "What colour is ferrous sulphate?", a: "Pale green. FeSO₄·7H₂O is called green vitriol. A yellowish-brown crust means part of it has been oxidised to Fe³⁺ by air." },
      { q: "Which group is Fe²⁺ in?", a: "Fe²⁺ is not detected through Groups I-VI. Test it directly on the fresh original solution with NaOH and K₃[Fe(CN)₆]. If you run the groups, conc. HNO₃ oxidises it and iron comes down as reddish-brown Fe(OH)₃ in Group III, which looks the same as an Fe³⁺ salt." },
      { q: "What is the confirmatory test for Fe²⁺?", a: "Potassium ferricyanide, K₃[Fe(CN)₆], gives a dark blue ppt (Turnbull’s blue)." },
    ],
    viva: [
      { q: "Why is ferrous sulphate pale green?", a: "The hydrated ion [Fe(H₂O)₆]²⁺ (3d⁶) absorbs red light and looks pale green." },
      { q: "Why does the dirty green ppt with NaOH turn brown?", a: "Fe(OH)₂ is oxidised by air to reddish-brown Fe(OH)₃." },
      { q: "Why add dilute H₂SO₄ when dissolving the salt?", a: "It stops hydrolysis, which makes the solution turbid, and slows air oxidation of Fe²⁺." },
      { q: "How do you tell Fe²⁺ from Fe³⁺?", a: "Fe²⁺ gives dark blue Turnbull’s blue with K₃[Fe(CN)₆] and no colour with KSCN. Fe³⁺ gives Prussian blue with K₄[Fe(CN)₆] and blood red with KSCN." },
      { q: "Why is conc. HNO₃ added before Group III?", a: "To oxidise Fe²⁺ to Fe³⁺. Fe(OH)₃ is far less soluble and precipitates completely with NH₄Cl + NH₄OH; Fe(OH)₂ would not." },
      { q: "What happens when FeSO₄ is heated strongly?", a: "It loses water, then decomposes: 2FeSO₄ → Fe₂O₃ + SO₂ + SO₃. The residue is reddish-brown Fe₂O₃." },
      { q: "Why must FeSO₄ for the brown ring test be freshly prepared?", a: "Old solution has been oxidised to Fe³⁺, which does not form the brown nitroso ferrous sulphate, [Fe(NO)]SO₄." },
      { q: "Why BaCl₂ for the anion?", a: "Sulphate gives white BaSO₄, insoluble in conc. HCl." },
    ],
    hindi: {
      title: "फेरस सल्फेट (FeSO₄·7H₂O) (हिन्दी में)",
      paragraphs: [
        "नमक: फेरस सल्फेट (हरा कसीस)। अम्लीय मूलक: सल्फेट (SO₄²⁻)। क्षारीय मूलक: फेरस (Fe²⁺)।",
        "नमक हल्के हरे रंग के क्रिस्टल हैं। शुष्क गर्म करने पर पहले क्रिस्टलन जल निकलता है, फिर SO₂ और SO₃ गैसें निकलती हैं और भूरा-लाल Fe₂O₃ अवशेष बचता है।",
        "सल्फेट की पुष्टि BaCl₂ से सफेद BaSO₄ अवक्षेप से होती है। Fe²⁺ की जाँच ताज़े मूल विलयन में सीधे की जाती है: पोटैशियम फेरीसायनाइड से गहरा नीला अवक्षेप (टर्नबुल ब्लू)।",
      ],
    },
    precautions: [
      ...commonPrecautions,
      "Prepare the Fe²⁺ solution fresh with a few drops of dilute H₂SO₄ and test it at once; air slowly oxidises Fe²⁺ to Fe³⁺.",
    ],
  },
  {
    cation: "Na⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not a coloured, ammonium or acetate salt"),
      row("Solubility", "Readily soluble in water", "Water-soluble salt"),
      row("Dry heating", "Crackles (decrepitates); no sublimate, no gas", "Not NH₄Cl; not a nitrate"),
      row("Flame test", "Intense golden-yellow flame that persists", "Na⁺ may be present"),
      row("Dilute H₂SO₄", "No characteristic gas", "CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, CH₃COO⁻ absent"),
      row("Conc. H₂SO₄", "Colourless pungent gas; white fumes with a rod dipped in NH₄OH", "Cl⁻ may be present"),
    ],
    anionTests: chlorideAnion,
    cationTests: sodiumCation,
    anionEquations: [
      ...chlorideEq,
      "4NaCl + K₂Cr₂O₇ + 6H₂SO₄ → 2KHSO₄ + 2CrO₂Cl₂ ↑ + 4NaHSO₄ + 3H₂O",
      "CrO₂Cl₂ + 4NaOH → Na₂CrO₄ + 2NaCl + 2H₂O",
      "Na₂CrO₄ + (CH₃COO)₂Pb → PbCrO₄ ↓ (yellow) + 2CH₃COONa",
    ],
    cationEquations: sodiumEq,
    related: [
      { cation: "NH₄⁺", anion: "Cl⁻" },
      { cation: "Ba²⁺", anion: "Cl⁻" },
      { cation: "Na⁺", anion: "CO₃²⁻" },
    ],
    faqs: [
      { q: "Which group is Na⁺ in?", a: "None. Na⁺ gives no ppt with any group reagent (Groups 0-VI). It is identified by the flame test and zinc uranyl acetate." },
      { q: "Is a yellow flame enough to say Na⁺?", a: "No. Traces of sodium in almost every salt give a brief yellow flash. Only an intense, persistent golden-yellow flame counts, and zinc uranyl acetate confirms it." },
      { q: "What is the confirmatory test for chloride in NaCl?", a: "AgNO₃ gives a curdy white ppt of AgCl, soluble in NH₄OH. The chromyl chloride test is a second confirmatory." },
    ],
    viva: [
      { q: "Why is there no group reagent for Na⁺?", a: "Almost all sodium salts are soluble in water, so no reagent in the scheme precipitates it." },
      { q: "Why does sodium give a golden-yellow flame?", a: "Excited sodium atoms emit light at about 589 nm (the sodium D line), which is yellow." },
      { q: "Why view the flame through blue cobalt glass?", a: "Blue glass absorbs the yellow sodium light, so it can reveal a lilac K⁺ flame hidden by sodium." },
      { q: "Why does NaCl crackle on heating?", a: "Water trapped inside the crystals turns to steam and bursts them (decrepitation)." },
      { q: "Why scratch the tube with zinc uranyl acetate?", a: "The yellow ppt crystallises slowly; scratching gives sites for crystals to start." },
      { q: "What are the orange-red vapours in the chromyl chloride test?", a: "Chromyl chloride, CrO₂Cl₂. Passed into NaOH it gives yellow Na₂CrO₄, which gives yellow PbCrO₄ with lead acetate." },
      { q: "Why does AgCl dissolve in NH₄OH?", a: "It forms the soluble complex [Ag(NH₃)₂]Cl." },
      { q: "How is NaCl told apart from NH₄Cl?", a: "NaCl is odourless, does not sublime and gives no ammonia with NaOH. NH₄Cl smells of ammonia and sublimes." },
    ],
    hindi: {
      title: "सोडियम क्लोराइड (NaCl) (हिन्दी में)",
      paragraphs: [
        "नमक: सोडियम क्लोराइड (साधारण नमक)। अम्लीय मूलक: क्लोराइड (Cl⁻)। क्षारीय मूलक: सोडियम (Na⁺)।",
        "Na⁺ किसी भी वर्ग (0-VI) में अवक्षेप नहीं देता। ज्वाला परीक्षण में तेज़ और देर तक रहने वाली सुनहरी पीली ज्वाला मिलती है। जिंक यूरेनिल एसीटेट से पीला क्रिस्टलीय अवक्षेप Na⁺ की पुष्टि करता है।",
        "क्लोराइड की पुष्टि AgNO₃ से सफेद दहीनुमा अवक्षेप (NH₄OH में घुलनशील) और क्रोमिल क्लोराइड परीक्षण से होती है।",
      ],
    },
    precautions: [
      ...commonPrecautions,
      "Judge the flame by a persistent golden-yellow colour; a brief yellow flash comes from traces of sodium in most salts.",
      "Zinc uranyl acetate contains uranium; handle it with care and do not spill it.",
    ],
  },
  {
    cation: "Ca²⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "White solid, deliquescent (absorbs moisture and becomes wet); odourless", "Not a coloured, ammonium or acetate salt"),
      row("Solubility", "Readily soluble in water; the anhydrous salt dissolves with evolution of heat", "Soluble chloride"),
      row("Dry heating", "Hydrated salt loses water; no sublimate, no brown fumes", "Not NH₄Cl; not a nitrate"),
      row("Flame test", "Brick-red flame", "Ca²⁺ may be present"),
      row("Dilute H₂SO₄", "No gas; a white ppt of CaSO₄ may appear in a strong solution", "CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, CH₃COO⁻ absent"),
      row("Conc. H₂SO₄", "Colourless pungent gas; white fumes with a rod dipped in NH₄OH", "Cl⁻ may be present"),
    ],
    anionTests: chlorideAnion,
    cationTests: calciumCation,
    anionEquations: chlorideEq,
    cationEquations: [
      "Ca²⁺ + CO₃²⁻ → CaCO₃ ↓ (white)",
      "CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂ ↑ + H₂O",
      "Ca²⁺ + C₂O₄²⁻ → CaC₂O₄ ↓ (white, insoluble in acetic acid)",
    ],
    related: [
      { cation: "Ca²⁺", anion: "CO₃²⁻" },
      { cation: "Sr²⁺", anion: "Cl⁻" },
      { cation: "Ba²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "What is the flame colour of calcium?", a: "Brick-red. Strontium is crimson-red and barium is apple-green." },
      { q: "Which group is Ca²⁺ in?", a: "Group V. (NH₄)₂CO₃ in the presence of NH₄Cl + NH₄OH gives white CaCO₃ once Groups I-IV are absent." },
      { q: "Why does CaCl₂ become wet in the bottle?", a: "It is deliquescent: it absorbs water from the air and dissolves in it. That is why fused CaCl₂ is used as a drying agent." },
    ],
    viva: [
      { q: "Why brick-red flame?", a: "Characteristic emission of calcium." },
      { q: "Why is the carbonate ppt dissolved in acetic acid?", a: "Acetic acid dissolves CaCO₃ but does not dissolve the calcium oxalate formed next, so the oxalate ppt is a clean confirmatory." },
      { q: "How is Ca²⁺ told apart from Sr²⁺?", a: "Ca gives a brick-red flame and a white oxalate ppt; CaSO₄ is fairly soluble, so (NH₄)₂SO₄ gives little or no ppt. Sr gives a crimson flame and white SrSO₄." },
      { q: "Why is the solution only warmed, not boiled, with (NH₄)₂CO₃?", a: "Ammonium carbonate decomposes on boiling and is lost before the Group V carbonates precipitate." },
      { q: "Why is NH₄Cl present in Group V?", a: "It keeps [CO₃²⁻] and [OH⁻] low enough that Mg²⁺ does not ppt with the Group V cations." },
      { q: "Why can fused CaCl₂ not dry ammonia?", a: "It combines with NH₃ to form an addition compound (CaCl₂·8NH₃)." },
      { q: "Why AgNO₃ for the anion?", a: "Cl⁻ gives curdy white AgCl, soluble in NH₄OH." },
      { q: "Is the formula Ca(Cl)₂?", a: "No. Cl is monoatomic; write CaCl₂." },
    ],
    hindi: {
      title: "कैल्शियम क्लोराइड (CaCl₂) (हिन्दी में)",
      paragraphs: [
        "नमक: कैल्शियम क्लोराइड। अम्लीय मूलक: क्लोराइड (Cl⁻)। क्षारीय मूलक: कैल्शियम (Ca²⁺), वर्ग V।",
        "नमक सफेद और प्रस्वेद्य (हवा से नमी सोखने वाला) है। ज्वाला परीक्षण में ईंट जैसी लाल ज्वाला मिलती है।",
        "Ca²⁺ की पुष्टि अमोनियम ऑक्सलेट से सफेद कैल्शियम ऑक्सलेट अवक्षेप से होती है। क्लोराइड की पुष्टि AgNO₃ से सफेद अवक्षेप से होती है।",
      ],
    },
    precautions: [
      ...commonPrecautions,
      "Keep the CaCl₂ bottle tightly closed; the salt absorbs moisture from the air.",
    ],
  },
  {
    cation: "Sr²⁺",
    anion: "NO₃⁻",
    prelims: [
      row("Physical examination", "White crystalline solid; odourless", "Not a coloured, ammonium or acetate salt"),
      row("Solubility", "Soluble in water", "Nitrates are soluble"),
      row("Dry heating", "Crackles; brown fumes of NO₂; white residue of SrO", "Nitrate of an alkaline earth metal"),
      row("Flame test", "Crimson-red flame", "Sr²⁺ may be present"),
      row("Dilute H₂SO₄", "No gas; a white ppt of SrSO₄ may form", "CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, CH₃COO⁻ absent"),
      row("Conc. H₂SO₄ + Cu turnings", "Brown fumes of NO₂; solution turns bluish", "NO₃⁻ may be present"),
    ],
    anionTests: nitrateAnion,
    cationTests: strontiumCation,
    anionEquations: [
      "2Sr(NO₃)₂ → 2SrO + 4NO₂ ↑ + O₂ ↑ (dry heating)",
      "Cu + 4H⁺ + 2NO₃⁻ → Cu²⁺ + 2NO₂ ↑ + 2H₂O",
      ...nitrateEq,
    ],
    cationEquations: [
      "Sr²⁺ + CO₃²⁻ → SrCO₃ ↓ (white)",
      "SrCO₃ + 2CH₃COOH → (CH₃COO)₂Sr + CO₂ ↑ + H₂O",
      "Sr²⁺ + SO₄²⁻ → SrSO₄ ↓ (white)",
    ],
    related: [
      { cation: "Sr²⁺", anion: "Cl⁻" },
      { cation: "Ba²⁺", anion: "NO₃⁻" },
      { cation: "Pb²⁺", anion: "NO₃⁻" },
    ],
    faqs: [
      { q: "What is the flame colour of strontium?", a: "Crimson (carmine) red. Strontium nitrate is used in red fireworks and flares for this reason." },
      { q: "Which group is Sr²⁺ in?", a: "Group V. White SrCO₃ with (NH₄)₂CO₃ after Groups I-IV are absent; white SrSO₄ with (NH₄)₂SO₄ confirms it." },
      { q: "What is the confirmatory test for nitrate?", a: "The brown ring test with freshly prepared FeSO₄ and conc. H₂SO₄. For a strontium salt, do it on the sodium carbonate extract." },
    ],
    viva: [
      { q: "Why crimson flame?", a: "Characteristic emission of strontium." },
      { q: "Why use the soda extract for the brown ring test here?", a: "FeSO₄ and H₂SO₄ would ppt white SrSO₄ from the salt solution and hide the ring. Boiling with Na₂CO₃ removes Sr²⁺ as SrCO₃ and leaves NO₃⁻ in the filtrate; acidify it with dilute H₂SO₄ before the test." },
      { q: "Why brown fumes on heating?", a: "The nitrate decomposes to NO₂: 2Sr(NO₃)₂ → 2SrO + 4NO₂ + O₂." },
      { q: "Why copper turnings with conc. H₂SO₄?", a: "Copper reduces the nitric acid formed to NO₂, giving denser brown fumes and a blue Cu²⁺ solution." },
      { q: "How is Sr²⁺ told apart from Ba²⁺?", a: "Ba gives an apple-green flame and a yellow BaCrO₄ ppt with K₂CrO₄ in acetic acid. Sr gives a crimson flame and no ppt with chromate in acetic acid." },
      { q: "How is Sr²⁺ told apart from Ca²⁺?", a: "Ca gives a brick-red flame and a white oxalate ppt; CaSO₄ is too soluble to ppt well with (NH₄)₂SO₄." },
      { q: "Why freshly prepared FeSO₄?", a: "Old FeSO₄ is oxidised to Fe³⁺ and the ring does not form." },
      { q: "Is the formula SrNO₃₂?", a: "No. Write Sr(NO₃)₂; brackets go round the polyatomic nitrate because its subscript is 2." },
    ],
    hindi: {
      title: "स्ट्रॉन्शियम नाइट्रेट (Sr(NO₃)₂) (हिन्दी में)",
      paragraphs: [
        "नमक: स्ट्रॉन्शियम नाइट्रेट। अम्लीय मूलक: नाइट्रेट (NO₃⁻)। क्षारीय मूलक: स्ट्रॉन्शियम (Sr²⁺), वर्ग V।",
        "शुष्क गर्म करने पर चटचटाहट और भूरे NO₂ धुएँ निकलते हैं। ज्वाला परीक्षण में किरमिजी लाल ज्वाला मिलती है।",
        "नाइट्रेट की पुष्टि सोडा निष्कर्ष में ब्राउन रिंग परीक्षण से होती है। Sr²⁺ की पुष्टि अमोनियम सल्फेट से सफेद SrSO₄ अवक्षेप से होती है।",
      ],
    },
    precautions: [
      ...commonPrecautions,
      "Do the brown ring test on the sodium carbonate extract so that SrSO₄ does not precipitate and hide the ring.",
    ],
  },
  {
    cation: "NH₄⁺",
    anion: "CH₃COO⁻",
    prelims: [
      row("Physical examination", "White crystalline, deliquescent solid; smells of both ammonia and vinegar", "Ammonium salt of acetic acid may be present"),
      row("Solubility", "Very soluble in water; solution is nearly neutral to litmus", "Salt of a weak acid and a weak base"),
      row("Dry heating", "Melts; vapours smell of ammonia and vinegar; little or no residue", "Volatile ammonium salt"),
      row("Flame test", "No characteristic flame colour", "Not Na⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺"),
      row("Dilute H₂SO₄", "Vinegar-like smell of acetic acid on warming", "CH₃COO⁻ may be present"),
      row("Conc. H₂SO₄", "Vinegar vapours; no HCl / Br₂ / I₂ / NO₂ fumes", "Acetate, not a halide or nitrate"),
    ],
    anionTests: acetateAnion,
    cationTests: ammoniumCation,
    anionEquations: [
      "CH₃COO⁻ + H⁺ → CH₃COOH (vinegar smell)",
      "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄; fruity smell)",
      "6CH₃COO⁻ + 3Fe³⁺ + 2H₂O → [Fe₃(OH)₂(CH₃COO)₆]⁺ (deep red) + 2H⁺",
      "[Fe₃(OH)₂(CH₃COO)₆]⁺ + 4H₂O → 3Fe(OH)₂(CH₃COO) ↓ (brown-red) + 3CH₃COOH + H⁺ (on boiling)",
    ],
    cationEquations: ammoniumEq,
    related: [
      { cation: "NH₄⁺", anion: "Cl⁻" },
      { cation: "Pb²⁺", anion: "CH₃COO⁻" },
      { cation: "NH₄⁺", anion: "SO₄²⁻" },
    ],
    faqs: [
      { q: "What does ammonium acetate smell of?", a: "Both ammonia and vinegar. The salt slowly gives off NH₃ and CH₃COOH, so both smells are present." },
      { q: "Is ammonium acetate solution acidic or basic?", a: "Nearly neutral. Acetic acid and ammonia are about equally weak (Ka ≈ Kb), so the hydrolysis effects cancel." },
      { q: "Which group is NH₄⁺?", a: "Group 0. Confirm it with NaOH and Nessler’s reagent and stop; do not run Groups I-VI." },
    ],
    viva: [
      { q: "Why does the salt smell of both ammonia and vinegar?", a: "It is a salt of a weak acid and a weak base, and both NH₃ and CH₃COOH are volatile." },
      { q: "Why is the solution nearly neutral?", a: "NH₄⁺ makes it acidic and CH₃COO⁻ makes it basic by hydrolysis; Ka of acetic acid and Kb of ammonia are almost equal, so the effects cancel." },
      { q: "Why does NaOH give ammonia but dilute H₂SO₄ give acetic acid?", a: "A strong base displaces the weak base NH₃; a strong acid displaces the weak acid CH₃COOH." },
      { q: "Why must FeCl₃ be neutral for the acetate test?", a: "Free acid stops the deep-red acetate complex [Fe₃(OH)₂(CH₃COO)₆]⁺ from forming." },
      { q: "Why conc. H₂SO₄ in the ester test?", a: "It is a catalyst and dehydrating agent for esterification." },
      { q: "Why is Nessler’s reagent used?", a: "It gives a brown ppt with ammonia, confirming NH₄⁺ even in small amounts." },
      { q: "How is this told apart from lead acetate?", a: "Both smell of vinegar, but ammonium acetate also smells of ammonia, gives NH₃ with NaOH and no PbCl₂ ppt with dilute HCl." },
      { q: "Why stop after Group 0?", a: "Once NH₄⁺ is confirmed, the salt has only one cation; the groups are not run." },
    ],
    hindi: {
      title: "अमोनियम एसीटेट (CH₃COONH₄) (हिन्दी में)",
      paragraphs: [
        "नमक: अमोनियम एसीटेट। अम्लीय मूलक: एसीटेट (CH₃COO⁻)। क्षारीय मूलक: अमोनियम (NH₄⁺), वर्ग 0।",
        "नमक में अमोनिया और सिरके दोनों जैसी गंध होती है। इसका जलीय विलयन लगभग उदासीन होता है।",
        "एसीटेट की पुष्टि एस्टर परीक्षण (फल जैसी गंध) और उदासीन FeCl₃ से गहरे लाल रंग से होती है। अमोनियम की पुष्टि नैस्लर अभिकर्मक से भूरे अवक्षेप से होती है।",
      ],
    },
    precautions: [
      ...commonPrecautions,
      "Smell vapours by wafting them towards the nose; do not inhale directly from the tube.",
    ],
  },
  {
    cation: "Al³⁺",
    anion: "Cl⁻",
    prelims: [
      row("Physical examination", "Anhydrous AlCl₃: white to pale yellow, hygroscopic, fumes in moist air with a pungent smell of HCl. School labs use the hydrated salt AlCl₃·6H₂O: white deliquescent crystals", "Not a coloured or ammonium salt; HCl fumes suggest a hydrolysing chloride"),
      row("Solubility", "Soluble in water; solution is acidic to litmus (anhydrous salt reacts vigorously with water, hissing and giving HCl)", "Hydrolysis of Al³⁺"),
      row("Dry heating", "Hydrated salt gives steamy HCl fumes (white fumes with a rod dipped in NH₄OH); white residue of Al₂O₃", "Hydrated aluminium chloride; it does not give back anhydrous AlCl₃"),
      row("Flame test", "No characteristic flame colour", "Not Na⁺, Ca²⁺, Sr²⁺, Ba²⁺, Cu²⁺"),
      row("Dilute H₂SO₄", "No characteristic gas", "CO₃²⁻, S²⁻, SO₃²⁻, NO₂⁻, CH₃COO⁻ absent"),
      row("Conc. H₂SO₄", "Colourless pungent gas; white fumes with a rod dipped in NH₄OH", "Cl⁻ may be present"),
    ],
    anionTests: chlorideAnion,
    cationTests: aluminiumCation,
    anionEquations: [
      "AlCl₃ + 3H₂O → Al(OH)₃ + 3HCl (fuming in moist air)",
      "2AlCl₃·6H₂O → Al₂O₃ + 6HCl ↑ + 9H₂O (dry heating)",
      ...chlorideEq,
    ],
    cationEquations: [
      "Al³⁺ + 3NH₄OH → Al(OH)₃ ↓ (white, gelatinous) + 3NH₄⁺",
      "Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻ (soluble)",
    ],
    related: [
      { cation: "Al³⁺", anion: "SO₄²⁻" },
      { cation: "Al³⁺", anion: "NO₃⁻" },
      { cation: "Zn²⁺", anion: "Cl⁻" },
    ],
    faqs: [
      { q: "Why does aluminium chloride fume in air?", a: "Anhydrous AlCl₃ reacts with moisture in the air and gives off HCl gas, which forms misty fumes." },
      { q: "Is AlCl₃ solution acidic?", a: "Yes. Al³⁺ hydrolyses and releases H⁺, so the solution turns blue litmus red." },
      { q: "Which group is Al³⁺?", a: "Group III. NH₄Cl + NH₄OH gives a white gelatinous Al(OH)₃ ppt. The blue lake test confirms it." },
    ],
    viva: [
      { q: "Why does anhydrous AlCl₃ fume in moist air?", a: "It hydrolyses: AlCl₃ + 3H₂O → Al(OH)₃ + 3HCl, and the HCl forms fumes with moisture." },
      { q: "Why can anhydrous AlCl₃ not be made by heating the hydrate?", a: "The hydrate hydrolyses on heating and loses HCl, leaving Al₂O₃." },
      { q: "Why is AlCl₃ largely covalent?", a: "The small, highly charged Al³⁺ strongly polarises the large Cl⁻ ion (Fajans’ rules). In the vapour it exists as the dimer Al₂Cl₆." },
      { q: "Why is NH₄Cl added before NH₄OH in Group III?", a: "Common-ion effect lowers [OH⁻] so Mg(OH)₂ and Group IV hydroxides do not ppt." },
      { q: "Why does Al(OH)₃ dissolve in excess NaOH?", a: "It is amphoteric and forms soluble [Al(OH)₄]⁻ (aluminate)." },
      { q: "What is the blue lake?", a: "Al(OH)₃ adsorbs blue litmus and floats as a blue mass in a colourless solution." },
      { q: "How is Al³⁺ told apart from Fe³⁺ in Group III?", a: "Fe(OH)₃ is reddish-brown and does not dissolve in excess NaOH; Al(OH)₃ is white and gelatinous and does." },
      { q: "Is the formula Al(Cl)₃?", a: "No. Cl is monoatomic; write AlCl₃." },
    ],
    hindi: {
      title: "ऐलुमिनियम क्लोराइड (AlCl₃) (हिन्दी में)",
      paragraphs: [
        "नमक: ऐलुमिनियम क्लोराइड। अम्लीय मूलक: क्लोराइड (Cl⁻)। क्षारीय मूलक: ऐलुमिनियम (Al³⁺), वर्ग III।",
        "निर्जल AlCl₃ आर्द्रताग्राही है और नम हवा में HCl के धुएँ देता है। विद्यालय प्रयोगशाला में जलयोजित लवण AlCl₃·6H₂O प्रयोग होता है।",
        "Al³⁺ की पुष्टि NH₄Cl + NH₄OH से सफेद जिलेटिनी अवक्षेप और ब्लू लेक परीक्षण से होती है। क्लोराइड की पुष्टि AgNO₃ से सफेद अवक्षेप से होती है।",
      ],
    },
    precautions: [
      ...commonPrecautions,
      "Do not add water directly to anhydrous AlCl₃; it reacts vigorously and gives off HCl. Keep the bottle closed.",
    ],
  },
];

export const WRITEUPS_BY_ID: Record<string, SaltWriteup> = Object.fromEntries(
  WRITEUP_LIST.map(({ cation, anion, ...writeup }) => [
    formulaToUrl(cation, anion),
    writeup,
  ])
);

export const getWriteup = (
  cationFormula: string,
  anionFormula: string
): SaltWriteup | undefined =>
  WRITEUPS_BY_ID[formulaToUrl(cationFormula, anionFormula)];
