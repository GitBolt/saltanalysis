import { IdentifyContent } from "@/types/content";

export const IDENTIFY_CONTENT: IdentifyContent[] = [
  {
    slug: "blue-salt",
    title: "Blue salt",
    quickAnswer: {
      q: "Which salt is blue in salt analysis?",
      a: "A blue salt is most likely a hydrated copper(II) salt such as CuSO₄·5H₂O or Cu(NO₃)₂·3H₂O, so Cu²⁺ is expected. Anhydrous cobalt chloride and some other cobalt salts are also blue, but they give a pink solution in water.",
    },
    summary:
      "Blue colour in a school salt almost always means Cu²⁺, from the hydrated [Cu(H₂O)₆]²⁺ ion. Cobalt is the other possibility: anhydrous or partly dehydrated cobalt salts are blue, but their water solution is pink. Confirm in Group II for copper or Group IV for cobalt.",
    candidates: [
      {
        ion: "Cu²⁺",
        examples: "CuSO₄·5H₂O (copper sulphate, blue vitriol), Cu(NO₃)₂·3H₂O (copper nitrate)",
        check: "NH₄OH added in excess to the solution gives a deep blue solution of [Cu(NH₃)₄]²⁺; H₂S in dilute HCl gives a black ppt of CuS in Group II.",
      },
      {
        ion: "Co²⁺",
        examples: "Anhydrous CoCl₂ (cobalt chloride), some cobalt salts",
        check: "The salt dissolves in water to give a pink solution; in Group IV it gives a black CoS ppt, and KNO₂ in acetic acid gives a yellow ppt of K₃[Co(NO₂)₆].",
      },
    ],
    nextSteps: [
      "Dissolve a little salt in water and note the colour of the solution: blue suggests Cu²⁺, pink suggests Co²⁺.",
      "Do the flame test: a green flame with a blue centre supports Cu²⁺.",
      "Heat a little salt in a dry tube: blue CuSO₄·5H₂O turns white as it loses water.",
      "Do the anion tests (dilute and conc. H₂SO₄, BaCl₂) to find the anion; copper sulphate gives a white BaSO₄ ppt.",
      "Run the cation groups: Cu²⁺ appears in Group II, Co²⁺ in Group IV.",
    ],
  },
  {
    slug: "green-salt",
    title: "Green salt",
    quickAnswer: {
      q: "Which salt is green in salt analysis?",
      a: "A green salt usually contains Ni²⁺ (NiSO₄·7H₂O, NiCl₂·6H₂O) or Fe²⁺ (pale green FeSO₄·7H₂O or Mohr’s salt). Hydrated copper(II) chloride, CuCl₂·2H₂O, is also green.",
    },
    summary:
      "Green salts in the school practical are mostly nickel salts (bright green) or iron(II) salts (pale green). Hydrated copper(II) chloride and basic copper carbonate are also green. The DMG, ferricyanide and ammonia tests tell them apart.",
    candidates: [
      {
        ion: "Ni²⁺",
        examples: "NiSO₄·7H₂O (nickel sulphate), NiCl₂·6H₂O (nickel chloride), Ni(NO₃)₂·6H₂O (nickel nitrate)",
        check: "In Group IV a black ppt of NiS forms; dissolved in aqua regia and made ammoniacal, it gives a rosy red ppt with dimethylglyoxime.",
      },
      {
        ion: "Fe²⁺",
        examples: "FeSO₄·7H₂O (ferrous sulphate, pale green), FeSO₄·(NH₄)₂SO₄·6H₂O (Mohr’s salt, pale green)",
        check: "Potassium ferricyanide, K₃[Fe(CN)₆], gives a dark blue ppt (Turnbull’s blue); NaOH gives a dirty green ppt of Fe(OH)₂.",
      },
      {
        ion: "Cu²⁺",
        examples: "CuCl₂·2H₂O (copper(II) chloride), CuCO₃·Cu(OH)₂ (basic copper carbonate)",
        check: "NH₄OH in excess gives a deep blue solution; H₂S in dilute HCl gives a black ppt of CuS in Group II.",
      },
    ],
    nextSteps: [
      "Note the shade: bright green suggests Ni²⁺, pale green suggests Fe²⁺.",
      "Add NaOH to the solution: apple-green Ni(OH)₂, dirty green Fe(OH)₂ or pale blue Cu(OH)₂.",
      "Do the Group 0 test as well; Mohr’s salt also contains NH₄⁺.",
      "Remember that Fe²⁺ is oxidised to Fe³⁺ by conc. HNO₃ before Group III and then appears as reddish-brown Fe(OH)₃.",
      "Find the anion with the dilute and conc. H₂SO₄ tests and the BaCl₂ test.",
    ],
  },
  {
    slug: "pink-salt",
    title: "Pink salt",
    quickAnswer: {
      q: "Which salt is pink in salt analysis?",
      a: "A pink or red salt is usually a hydrated cobalt(II) salt such as CoCl₂·6H₂O or Co(NO₃)₂·6H₂O. A very pale, flesh-pink salt is usually a manganese(II) salt such as MnSO₄·4H₂O or MnCl₂·4H₂O.",
    },
    summary:
      "Pink colour points to Co²⁺ (deep pink to red) or Mn²⁺ (pale, flesh pink). Both are Group IV cations, so the colour of the Group IV sulphide and one confirmatory test settle it.",
    candidates: [
      {
        ion: "Co²⁺",
        examples: "CoCl₂·6H₂O (cobalt chloride), Co(NO₃)₂·6H₂O (cobalt nitrate), CoSO₄·7H₂O (cobalt sulphate)",
        check: "In Group IV a black ppt of CoS forms; after aqua regia, KNO₂ in acetic acid gives a yellow ppt of K₃[Co(NO₂)₆]. On dry heating the pink salt turns blue.",
      },
      {
        ion: "Mn²⁺",
        examples: "MnSO₄·4H₂O (manganese sulphate), MnCl₂·4H₂O (manganese chloride), MnCO₃ (manganese carbonate)",
        check: "In Group IV a flesh-coloured (buff) ppt of MnS forms; dissolved in dilute HCl by boiling, it gives with excess NaOH a white ppt of Mn(OH)₂ that turns brown on keeping.",
      },
    ],
    nextSteps: [
      "Compare the shade: deep pink or red suggests Co²⁺, very pale pink suggests Mn²⁺.",
      "Heat a little salt in a dry tube: hydrated cobalt chloride turns blue as it loses water.",
      "Find the anion with the dilute and conc. H₂SO₄ tests and the BaCl₂ test.",
      "Go through Groups I to III quickly; they should be negative.",
      "In Group IV, a black ppt insoluble in dilute HCl means Co²⁺; a buff ppt soluble in dilute HCl means Mn²⁺.",
    ],
  },
  {
    slug: "brown-salt",
    title: "Brown salt",
    quickAnswer: {
      q: "Which salt is brown in salt analysis?",
      a: "A yellowish-brown salt is usually an iron(III) salt such as FeCl₃ or Fe₂(SO₄)₃, so Fe³⁺ is expected. It is confirmed by a blood-red colour with KSCN and a Prussian blue ppt with K₄[Fe(CN)₆].",
    },
    summary:
      "Yellowish-brown or reddish-brown colour in a school salt points to Fe³⁺. Ferric chloride is also hygroscopic and may look wet. An iron(II) salt that has been stored badly can also turn yellowish-brown on the surface from air oxidation.",
    candidates: [
      {
        ion: "Fe³⁺",
        examples: "FeCl₃ (ferric chloride, yellowish-brown, hygroscopic), Fe₂(SO₄)₃ (ferric sulphate)",
        check: "Potassium thiocyanate gives a blood-red colour; in Group III, NH₄OH with NH₄Cl gives a reddish-brown ppt of Fe(OH)₃.",
      },
      {
        ion: "Fe²⁺",
        examples: "Old FeSO₄·7H₂O with brownish patches from oxidation",
        check: "Potassium ferricyanide gives a dark blue ppt (Turnbull’s blue); KSCN gives only a faint red from the oxidised part.",
      },
    ],
    nextSteps: [
      "Dissolve a little salt in water with a drop of dilute HCl and test one part with KSCN.",
      "Find the anion: ferric chloride gives HCl fumes with conc. H₂SO₄ and a white AgCl ppt.",
      "Run the groups: Fe³⁺ comes down in Group III as reddish-brown Fe(OH)₃.",
      "Confirm Fe³⁺ with K₄[Fe(CN)₆] (Prussian blue) and KSCN (blood red).",
    ],
  },
  {
    slug: "white-salt",
    title: "White salt",
    quickAnswer: {
      q: "How do you identify a white salt in salt analysis?",
      a: "A white salt has no coloured transition metal ion, so it may contain NH₄⁺, Pb²⁺, Al³⁺, Zn²⁺, Ba²⁺, Sr²⁺, Ca²⁺, Mg²⁺, Na⁺ or K⁺. Narrow it down with the ammonium test, the flame test, the dry heating test and the solubility in water before running the groups.",
    },
    summary:
      "Most practical salts are white, so colour alone tells you only that Cu²⁺, Ni²⁺, Co²⁺, Fe²⁺ and Fe³⁺ are unlikely (manganese(II) salts are very pale pink and can look almost white). The quickest clues come from Group 0, the flame test, dry heating and whether the salt dissolves in water.",
    candidates: [
      {
        ion: "NH₄⁺",
        examples: "NH₄Cl (ammonium chloride), (NH₄)₂SO₄ (ammonium sulphate), (NH₄)₂CO₃ (ammonium carbonate)",
        check: "Heating with NaOH gives NH₃, which gives a brown ppt with Nessler’s reagent.",
      },
      {
        ion: "Pb²⁺",
        examples: "Pb(NO₃)₂ (lead nitrate), (CH₃COO)₂Pb (lead acetate)",
        check: "Dilute HCl gives a white ppt of PbCl₂ soluble in hot water; KI gives yellow PbI₂.",
      },
      {
        ion: "Al³⁺",
        examples: "Al₂(SO₄)₃ (aluminium sulphate), potash alum K₂SO₄·Al₂(SO₄)₃·24H₂O",
        check: "Group III gives a white gelatinous ppt of Al(OH)₃; blue litmus and NH₄OH give a blue lake.",
      },
      {
        ion: "Zn²⁺",
        examples: "ZnSO₄·7H₂O (zinc sulphate), ZnCO₃ (zinc carbonate), (CH₃COO)₂Zn (zinc acetate)",
        check: "On dry heating the residue is yellow when hot and white when cold; Group IV gives a white ppt of ZnS.",
      },
      {
        ion: "Ba²⁺",
        examples: "BaCl₂ (barium chloride), Ba(NO₃)₂ (barium nitrate), BaCO₃ (barium carbonate)",
        check: "Yellow BaCrO₄ with K₂CrO₄ in acetic acid; apple (grassy) green flame.",
      },
      {
        ion: "Sr²⁺",
        examples: "SrCl₂ (strontium chloride), Sr(NO₃)₂ (strontium nitrate), SrCO₃ (strontium carbonate)",
        check: "Crimson red flame; white SrSO₄ with (NH₄)₂SO₄ in acetic acid.",
      },
      {
        ion: "Ca²⁺",
        examples: "CaCl₂ (calcium chloride), Ca(NO₃)₂ (calcium nitrate), CaCO₃ (calcium carbonate)",
        check: "Brick red flame; white calcium oxalate with (NH₄)₂C₂O₄.",
      },
      {
        ion: "Mg²⁺",
        examples: "MgSO₄·7H₂O (magnesium sulphate), MgCO₃ (magnesium carbonate), MgCl₂ (magnesium chloride)",
        check: "No ppt in Groups I to V; Na₂HPO₄ in ammoniacal solution gives a white crystalline ppt of Mg(NH₄)PO₄.",
      },
      {
        ion: "Na⁺",
        examples: "NaCl, Na₂CO₃, CH₃COONa",
        check: "Persistent golden yellow flame that disappears through blue glass; no ppt in any group.",
      },
    ],
    nextSteps: [
      "Check solubility in water: a white salt insoluble in water but dissolving in dilute HCl with effervescence is usually a carbonate (CaCO₃, BaCO₃, ZnCO₃, MgCO₃).",
      "Do the Group 0 test (NaOH, heat) on the solid salt first.",
      "Do the flame test: brick red, crimson or apple green points straight to Group V.",
      "Heat a little salt in a dry tube: a white sublimate suggests NH₄⁺, a residue yellow when hot and white when cold suggests Zn²⁺.",
      "Find the anion with dilute H₂SO₄, conc. H₂SO₄ and the independent tests, then run Groups I to VI on the original solution.",
    ],
  },
  {
    slug: "ammonia-smell",
    title: "Salt with an ammonia smell",
    quickAnswer: {
      q: "Which salt smells of ammonia in salt analysis?",
      a: "A salt that smells of ammonia contains the ammonium ion, NH₄⁺. Ammonium carbonate smells of ammonia even in the cold; other ammonium salts give the smell when heated with NaOH, confirmed by Nessler’s reagent.",
    },
    summary:
      "An ammoniacal smell points to NH₄⁺, the Group 0 cation. Most ammonium salts are odourless until warmed with NaOH, but ammonium carbonate slowly decomposes at room temperature and smells of ammonia straight from the bottle.",
    candidates: [
      {
        ion: "NH₄⁺",
        examples: "NH₄Cl (ammonium chloride), (NH₄)₂SO₄ (ammonium sulphate), NH₄NO₃ (ammonium nitrate)",
        check: "Heat with NaOH: the gas turns red litmus blue, gives white fumes with conc. HCl and a brown ppt with Nessler’s reagent.",
      },
      {
        ion: "CO₃²⁻",
        examples: "(NH₄)₂CO₃ (ammonium carbonate), which smells of ammonia without heating",
        check: "Dilute H₂SO₄ gives brisk effervescence of CO₂ that turns lime water milky.",
      },
    ],
    nextSteps: [
      "Confirm NH₄⁺ on the original salt with NaOH and Nessler’s reagent before adding any group reagent.",
      "In a single-salt practical, once NH₄⁺ is confirmed it is the cation.",
      "Find the anion: effervescence with dilute H₂SO₄ (carbonate), HCl fumes with conc. H₂SO₄ (chloride), or white BaSO₄ with BaCl₂ (sulphate).",
      "Heat a little salt in a dry tube: NH₄Cl forms a white sublimate on the cooler part.",
    ],
  },
  {
    slug: "vinegar-smell",
    title: "Salt with a vinegar smell",
    quickAnswer: {
      q: "Which salt smells of vinegar in salt analysis?",
      a: "A vinegar smell, especially on warming the salt with dilute H₂SO₄, shows the acetate ion, CH₃COO⁻, because acetic acid is set free. It is confirmed by the ester test (fruity smell) and the neutral FeCl₃ test (deep red colour).",
    },
    summary:
      "A vinegar-like smell comes from acetic acid, so it points to an acetate. Some acetates smell faintly of vinegar even in the bottle because of slight hydrolysis; dilute H₂SO₄ makes the smell strong. Common practical acetates are lead, sodium, ammonium and zinc acetate.",
    candidates: [
      {
        ion: "CH₃COO⁻",
        examples: "CH₃COONa (sodium acetate), CH₃COONH₄ (ammonium acetate), (CH₃COO)₂Zn (zinc acetate)",
        check: "Heat 0.1 g with 1 mL ethanol and 0.2 mL conc. H₂SO₄ in a china dish: a fruity smell of ethyl acetate.",
      },
      {
        ion: "Pb²⁺",
        examples: "(CH₃COO)₂Pb·3H₂O (lead acetate)",
        check: "Dilute HCl gives a white ppt of PbCl₂ soluble in hot water; KI gives yellow PbI₂ (golden spangles).",
      },
      {
        ion: "NH₄⁺",
        examples: "CH₃COONH₄ (ammonium acetate)",
        check: "Heating with NaOH gives NH₃, which gives a brown ppt with Nessler’s reagent.",
      },
    ],
    nextSteps: [
      "Warm the salt with dilute H₂SO₄ and smell cautiously to confirm the vinegar smell.",
      "Confirm acetate with the ester test and the neutral FeCl₃ test.",
      "Do the Group 0 test, then run the cation groups on the original solution.",
      "Do not rely on smell alone; record the confirmatory test in the file.",
    ],
  },
  {
    slug: "rotten-egg-smell",
    title: "Salt with a rotten egg smell",
    quickAnswer: {
      q: "Which salt gives a rotten egg smell in salt analysis?",
      a: "A rotten egg smell is H₂S gas, so the salt contains the sulphide ion, S²⁻. It is confirmed when the gas turns lead acetate paper black and the alkaline salt solution gives a purple colour with sodium nitroprusside.",
    },
    summary:
      "The rotten egg smell of H₂S is given by sulphides when they are warmed with dilute H₂SO₄; sodium sulphide may smell of H₂S even in the bottle because of hydrolysis in moist air. A sulphite gives a different, choking smell of burning sulphur (SO₂), and the two are often confused.",
    candidates: [
      {
        ion: "S²⁻",
        examples: "Na₂S (sodium sulphide), ZnS (zinc sulphide)",
        check: "The gas from dilute H₂SO₄ turns lead acetate paper black (PbS); sodium nitroprusside gives a purple colour with the alkaline solution.",
      },
      {
        ion: "SO₃²⁻",
        examples: "Na₂SO₃ (sodium sulphite), often mistaken for a sulphide",
        check: "The gas smells of burning sulphur, not rotten eggs, and does not blacken lead acetate paper; BaCl₂ gives a white ppt that dissolves in dilute HCl with SO₂.",
      },
    ],
    nextSteps: [
      "Warm a little salt with dilute H₂SO₄ and hold lead acetate paper at the mouth of the tube.",
      "Confirm S²⁻ with sodium nitroprusside on the sodium carbonate extract.",
      "Do the Group 0 test, then run the cation groups on the original solution.",
      "Smell gases by wafting only; H₂S is poisonous.",
    ],
  },
];
