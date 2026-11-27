// The one-page salt analysis chart. Kept as plain rows so the page, the PDF and the PNG match.

export const CHART_PRELIM = [
  ["Blue", "Cu²⁺"],
  ["Light green", "Fe²⁺ (Ni²⁺ is bright green)"],
  ["Yellowish-brown", "Fe³⁺"],
  ["Pink / light pink", "Co²⁺ (pink), Mn²⁺ (light pink)"],
  ["Ammonia smell", "NH₄⁺"],
  ["Vinegar smell", "CH₃COO⁻"],
  ["Rotten-egg smell", "S²⁻"],
];

export const CHART_FLAME = [
  ["Golden yellow", "Na⁺"],
  ["Lilac; crimson through blue glass", "K⁺"],
  ["Brick red", "Ca²⁺"],
  ["Crimson red", "Sr²⁺"],
  ["Apple green", "Ba²⁺"],
  ["Green with blue centre", "Cu²⁺"],
];

/** [reagent stage, ion, observation, confirmatory test] */
export const CHART_ANIONS = [
  ["Dilute H₂SO₄", "CO₃²⁻", "Brisk effervescence; CO₂ turns lime water milky", "Lime water milky, clears with excess CO₂"],
  ["Dilute H₂SO₄", "S²⁻", "Rotten-egg smell; lead acetate paper black", "Sodium nitroprusside: purple"],
  ["Dilute H₂SO₄", "SO₃²⁻", "Burning-sulphur smell; K₂Cr₂O₇ paper green", "BaCl₂: white ppt soluble in dil. HCl; KMnO₄ decolourised"],
  ["Dilute H₂SO₄", "NO₂⁻", "Brown fumes; KI–starch paper blue", "KI + starch + acetic acid: blue"],
  ["Dilute H₂SO₄", "CH₃COO⁻", "Vinegar smell", "Ester test: fruity smell; neutral FeCl₃: deep red"],
  ["Conc. H₂SO₄", "Cl⁻", "Colourless gas; white fumes with NH₄OH rod", "AgNO₃: curdy white ppt soluble in NH₄OH; chromyl chloride"],
  ["Conc. H₂SO₄", "Br⁻", "Reddish-brown vapours", "Layer test: orange-brown; AgNO₃: pale yellow ppt"],
  ["Conc. H₂SO₄", "I⁻", "Violet vapours", "Layer test: violet; AgNO₃: yellow ppt insoluble in NH₄OH"],
  ["Conc. H₂SO₄", "NO₃⁻", "Brown fumes, denser with Cu turnings", "Brown ring test"],
  ["Conc. H₂SO₄", "C₂O₄²⁻", "CO + CO₂; CO burns blue", "CaCl₂: white ppt; decolourises warm KMnO₄"],
  ["Independent", "SO₄²⁻", "No gas with either acid", "BaCl₂: white ppt insoluble in conc. HCl"],
  ["Independent", "PO₄³⁻", "No gas with either acid", "Ammonium molybdate + HNO₃: canary yellow ppt"],
];

/** [group, reagent, ions, precipitate, confirmatory] */
export const CHART_CATIONS = [
  ["0", "NaOH, heat", "NH₄⁺", "NH₃ gas: red litmus blue", "Nessler's reagent: brown ppt"],
  ["I", "Dilute HCl", "Pb²⁺", "White PbCl₂, dissolves in hot water", "KI: yellow PbI₂ (golden spangles); K₂CrO₄: yellow"],
  ["II", "H₂S in dilute HCl", "Pb²⁺, Cu²⁺, As³⁺", "PbS, CuS black; As₂S₃ yellow", "Cu²⁺: NH₄OH deep blue; K₄[Fe(CN)₆] chocolate ppt"],
  ["III", "NH₄Cl + NH₄OH (after conc. HNO₃)", "Al³⁺, Fe³⁺", "Al(OH)₃ white gelatinous; Fe(OH)₃ reddish-brown", "Al³⁺: blue lake test; Fe³⁺: Prussian blue, KSCN blood red"],
  ["IV", "H₂S in NH₄Cl + NH₄OH", "Zn²⁺, Mn²⁺, Ni²⁺, Co²⁺", "ZnS white; MnS flesh; NiS, CoS black", "Zn²⁺: K₄[Fe(CN)₆] bluish-white; Ni²⁺: DMG red; Co²⁺: KNO₂ yellow"],
  ["V", "Solid (NH₄)₂CO₃ in NH₄Cl + NH₄OH", "Ba²⁺, Sr²⁺, Ca²⁺", "White carbonates", "Ba²⁺: K₂CrO₄ yellow; Sr²⁺: (NH₄)₂SO₄ white; Ca²⁺: (NH₄)₂C₂O₄ white; flame"],
  ["VI", "Na₂HPO₄ in NH₄OH", "Mg²⁺", "White crystalline Mg(NH₄)PO₄ (warm, scratch the tube)", "Na₂HPO₄ ppt; Magneson: blue ppt"],
];
