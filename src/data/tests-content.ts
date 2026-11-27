import { NamedTest } from "@/types/content";

export const TESTS_CONTENT: NamedTest[] = [
  {
    slug: "brown-ring-test",
    name: "Brown ring test",
    aka: ["ring test for nitrate", "brown ring test for nitrate", "ferrous sulphate test for nitrate", "nitroso ferrous sulphate test"],
    detects: ["NO₃⁻"],
    quickAnswer: {
      q: "What is the brown ring test?",
      a: "It is the confirmatory test for nitrate: 2 mL of conc. H₂SO₄ is mixed with 1 mL of the salt solution and cooled, then freshly prepared FeSO₄ solution is added slowly along the side of the tube. A dark brown ring of nitroso ferrous sulphate, [Fe(NO)]SO₄, forms at the junction of the two layers.",
    },
    summary:
      "The brown ring test confirms the nitrate ion. It is done after conc. H₂SO₄ on the salt gives brown fumes of NO₂ (made stronger with copper turnings). The ring forms where the heavy acid layer meets the aqueous layer.",
    reagents: ["Freshly prepared ferrous sulphate (FeSO₄) solution", "Concentrated sulphuric acid (H₂SO₄)", "Water extract or salt solution"],
    procedure: [
      "Take 1 mL of the salt solution (water extract) in a clean test tube.",
      "Add 2 mL of conc. H₂SO₄ slowly, mix thoroughly and cool the tube under the tap.",
      "Add freshly prepared ferrous sulphate solution dropwise along the sides of the tube, without shaking, so that it forms a layer on top of the liquid.",
      "Keep the tube still for a minute and look at the junction of the two layers. (NCERT also allows the reverse order: ferrous sulphate first, then conc. H₂SO₄ poured down the side.)",
    ],
    observation: "A dark brown ring forms at the junction of the acid layer and the aqueous layer.",
    equations: [
      "NaNO₃ + H₂SO₄ → NaHSO₄ + HNO₃",
      "6FeSO₄ + 3H₂SO₄ + 2HNO₃ → 3Fe₂(SO₄)₃ + 4H₂O + 2NO",
      "FeSO₄ + NO → [Fe(NO)]SO₄ (brown, nitroso ferrous sulphate)",
    ],
    principle:
      "In strongly acidic solution Fe²⁺ reduces nitrate to nitric oxide (NO) and is itself oxidised to Fe³⁺. The NO combines with the remaining ferrous sulphate to give brown nitroso ferrous sulphate, [Fe(NO)]SO₄ (in modern notation the complex ion [Fe(H₂O)₅(NO)]²⁺). Reduction happens only where the acid is concentrated, so the colour appears as a ring at the interface.",
    precautions: [
      "Use freshly prepared FeSO₄ solution; old solution has oxidised to Fe³⁺ and gives a poor ring.",
      "Add the FeSO₄ solution (or the acid) slowly along the wall and do not shake, or the layers mix and the ring is lost.",
      "Nitrite (NO₂⁻) gives a brown colour even with dilute H₂SO₄ or acetic acid; remove nitrite first (warm with NH₄Cl or add sulphamic acid) before testing for nitrate.",
      "Bromide and iodide give brown Br₂ or violet I₂ with conc. H₂SO₄ which can be mistaken for the ring; remove them with silver sulphate first.",
      "The complex decomposes on warming, so keep the tube cool.",
    ],
    viva: [
      { q: "What is the brown ring due to?", a: "Nitroso ferrous sulphate, [Fe(NO)]SO₄ (written in modern notation as the complex ion [Fe(H₂O)₅(NO)]²⁺)." },
      { q: "Why must FeSO₄ be freshly prepared?", a: "Ferrous sulphate is oxidised by air to ferric sulphate, and Fe³⁺ cannot reduce nitrate to NO." },
      { q: "What is the oxidation state of iron in the brown ring complex?", a: "It is taken as +1, with NO bound as NO⁺." },
      { q: "Why does the ring form only at the junction?", a: "Nitrate is reduced to NO only where the acid is concentrated, which is at the interface of the two layers." },
      { q: "Which other anion gives a brown ring?", a: "Nitrite, and it does so even with dilute acid, so it must be removed before the nitrate test." },
      { q: "Why does the ring disappear on shaking or warming?", a: "Shaking dilutes the acid and warming drives out NO, so the unstable complex breaks up." },
    ],
  },
  {
    slug: "chromyl-chloride-test",
    name: "Chromyl chloride test",
    aka: ["chromyl chloride test for chloride", "K2Cr2O7 test for chloride", "potassium dichromate test for chloride"],
    detects: ["Cl⁻"],
    quickAnswer: {
      q: "What is the chromyl chloride test?",
      a: "It confirms chloride: the dry salt is heated with solid K₂Cr₂O₇ and conc. H₂SO₄, giving orange-red vapours of chromyl chloride (CrO₂Cl₂). The vapours passed into NaOH give a yellow solution that gives a yellow ppt of PbCrO₄ with acetic acid and lead acetate, and a blue amyl alcohol layer (CrO₅) with dilute H₂SO₄ and H₂O₂.",
    },
    summary:
      "The chromyl chloride test confirms Cl⁻ after conc. H₂SO₄ on the salt has given colourless HCl fumes. It separates chloride from bromide and iodide, which do not form a chromyl compound.",
    reagents: ["Solid potassium dichromate (K₂Cr₂O₇)", "Concentrated sulphuric acid", "Sodium hydroxide solution", "Dilute acetic acid", "Lead acetate solution", "Amyl alcohol and 10% hydrogen peroxide"],
    procedure: [
      "Mix a little of the dry salt with an equal amount of solid K₂Cr₂O₇ in a dry test tube.",
      "Add 1 mL of conc. H₂SO₄ and heat gently; fit a delivery tube.",
      "Pass the orange-red vapours into a test tube containing NaOH solution.",
      "Divide the yellow NaOH solution into two parts. Acidify one part with dilute acetic acid and add lead acetate solution.",
      "Acidify the second part with dilute H₂SO₄, add a little amyl alcohol and 1 mL of 10% H₂O₂, and shake gently.",
    ],
    observation: "Orange-red vapours are evolved; the NaOH solution turns yellow and gives a yellow ppt of lead chromate with acetic acid and lead acetate. In the second part the amyl alcohol layer turns blue.",
    equations: [
      "4NaCl + K₂Cr₂O₇ + 6H₂SO₄ → 2KHSO₄ + 4NaHSO₄ + 2CrO₂Cl₂ ↑ + 3H₂O",
      "CrO₂Cl₂ + 4NaOH → Na₂CrO₄ + 2NaCl + 2H₂O",
      "Na₂CrO₄ + (CH₃COO)₂Pb → PbCrO₄ ↓ (yellow) + 2CH₃COONa",
      "CrO₄²⁻ + 2H⁺ + 2H₂O₂ → CrO₅ (blue in amyl alcohol) + 3H₂O",
    ],
    principle:
      "Ionic chlorides heated with dichromate and conc. H₂SO₄ give volatile chromyl chloride, CrO₂Cl₂. In NaOH it hydrolyses to yellow sodium chromate, and chromate is precipitated as yellow PbCrO₄. Bromide and iodide are oxidised to free Br₂ and I₂ instead, so no chromium is carried over and no yellow PbCrO₄ forms.",
    precautions: [
      "The salt, the dichromate and the test tube must be dry.",
      "Chromyl chloride vapours are toxic and corrosive; do the test in a fume cupboard and do not inhale.",
      "Covalent chlorides such as HgCl₂ do not give this test.",
      "Heat gently; strong heating can crack the tube and spurt hot acid.",
    ],
    viva: [
      { q: "What is the colour of chromyl chloride vapours?", a: "Orange-red (deep red-brown)." },
      { q: "Why is the test not given by bromide?", a: "Bromide is oxidised to free Br₂; no chromyl bromide is formed, so the NaOH solution gives no lead chromate." },
      { q: "What is the yellow ppt formed at the end?", a: "Lead chromate, PbCrO₄." },
      { q: "What is the oxidation state of chromium in CrO₂Cl₂?", a: "+6." },
      { q: "Which chloride does not give the chromyl chloride test?", a: "Mercuric chloride (HgCl₂), because it is covalent." },
      { q: "Why is acetic acid added before lead acetate?", a: "To neutralise the excess NaOH so that PbCrO₄ precipitates and Pb(OH)₂ does not form." },
    ],
  },
  {
    slug: "nesslers-reagent-test",
    name: "Nessler’s reagent test",
    aka: ["Nessler test", "Nessler’s test for ammonium", "Nessler reagent test for ammonia", "K2HgI4 test"],
    detects: ["NH₄⁺"],
    quickAnswer: {
      q: "What is Nessler’s reagent test used for?",
      a: "It confirms the ammonium ion (Group 0). The ammonia gas given off when the salt is heated with NaOH is passed into Nessler’s reagent (alkaline K₂[HgI₄]), which gives a brown colour or brown ppt.",
    },
    summary:
      "Nessler’s reagent test is the confirmatory test for NH₄⁺. It is done on the original salt at the start of cation analysis, before any ammonium reagent is added for the later groups. It detects even traces of ammonia.",
    reagents: ["Sodium hydroxide solution", "Nessler’s reagent (K₂[HgI₄] in KOH)"],
    procedure: [
      "Take 0.1 g of the salt in a test tube and add 1-2 mL of NaOH solution.",
      "Heat the mixture gently.",
      "Pass the gas evolved into a test tube containing Nessler’s reagent (or hold a filter paper moistened with the reagent at the mouth).",
    ],
    observation: "A brown colouration or brown ppt of basic mercury(II) amido-iodide (iodide of Millon’s base) is formed.",
    equations: [
      "NH₄⁺ + OH⁻ → NH₃ ↑ + H₂O",
      "2K₂[HgI₄] + NH₃ + 3KOH → HgO·Hg(NH₂)I ↓ (brown) + 7KI + 2H₂O",
    ],
    principle:
      "NH₄⁺ is the conjugate acid of the weak base NH₃, so a strong base such as NaOH sets free NH₃, which escapes on heating. Ammonia reacts with the tetraiodomercurate(II) ion in alkaline solution to form the brown, insoluble iodide of Millon’s base.",
    precautions: [
      "Nessler’s reagent contains mercury and is poisonous; never pipette it by mouth.",
      "Test the original salt, before NH₄Cl, NH₄OH or (NH₄)₂CO₃ are added for later groups.",
      "Use only a small amount of salt; the test is very sensitive.",
      "Keep the reagent alkaline; it is stored in KOH.",
    ],
    viva: [
      { q: "What is Nessler’s reagent?", a: "An alkaline solution of potassium tetraiodomercurate(II), K₂[HgI₄], in KOH." },
      { q: "What is the brown ppt?", a: "Basic mercury(II) amido-iodide, HgO·Hg(NH₂)I, the iodide of Millon’s base." },
      { q: "Why is the ammonium test done on the original salt?", a: "Later group reagents contain NH₄⁺ (NH₄Cl, NH₄OH, (NH₄)₂CO₃), so the test would always be positive." },
      { q: "Which other tests show ammonia gas?", a: "Its smell, red litmus turning blue, and dense white fumes of NH₄Cl with a rod dipped in conc. HCl." },
      { q: "Why is NaOH used to release ammonia?", a: "OH⁻ is a strong base and takes H⁺ from NH₄⁺, giving volatile NH₃." },
    ],
  },
  {
    slug: "silver-nitrate-test",
    name: "Silver nitrate test",
    aka: ["AgNO3 test", "silver nitrate test for halides", "test for chloride bromide iodide"],
    detects: ["Cl⁻", "Br⁻", "I⁻"],
    quickAnswer: {
      q: "What does the silver nitrate test show?",
      a: "It confirms halides: the sodium carbonate extract is acidified with dilute HNO₃ and AgNO₃ is added. Cl⁻ gives a curdy white ppt soluble in NH₄OH, Br⁻ a pale yellow ppt sparingly soluble in NH₄OH, and I⁻ a yellow ppt insoluble in NH₄OH.",
    },
    summary:
      "The silver nitrate test confirms Cl⁻, Br⁻ and I⁻ after conc. H₂SO₄ has shown which halide is likely. The colour of the silver halide and its solubility in ammonium hydroxide tell the three apart.",
    reagents: ["Sodium carbonate extract (or water extract)", "Dilute nitric acid", "Silver nitrate solution", "Ammonium hydroxide solution"],
    procedure: [
      "Take 1 mL of the sodium carbonate extract and acidify it with dilute HNO₃; boil to expel CO₂.",
      "Add a few drops of silver nitrate solution.",
      "Note the colour of the ppt.",
      "Add ammonium hydroxide solution to the ppt and shake.",
    ],
    observation:
      "Cl⁻: curdy white ppt of AgCl, readily soluble in NH₄OH. Br⁻: pale yellow ppt of AgBr, sparingly soluble in NH₄OH. I⁻: yellow ppt of AgI, insoluble in NH₄OH.",
    equations: [
      "Ag⁺ + Cl⁻ → AgCl ↓ (curdy white)",
      "AgCl + 2NH₄OH → [Ag(NH₃)₂]Cl + 2H₂O",
      "[Ag(NH₃)₂]⁺ + Cl⁻ + 2H⁺ → AgCl ↓ + 2NH₄⁺",
      "Ag⁺ + Br⁻ → AgBr ↓ (pale yellow)",
      "Ag⁺ + I⁻ → AgI ↓ (yellow)",
    ],
    principle:
      "Silver halides are sparingly soluble, and their solubility product falls from AgCl to AgBr to AgI. Ammonia forms the complex [Ag(NH₃)₂]⁺, which lowers [Ag⁺] enough to dissolve AgCl, only partly dissolve AgBr, and leave AgI undissolved.",
    precautions: [
      "Acidify the soda extract with dilute HNO₃, never HCl (adds Cl⁻) or H₂SO₄ (can give Ag₂SO₄).",
      "Boil off CO₂ after acidifying, or Ag₂CO₃ may precipitate.",
      "AgCl turns grey-violet in sunlight; note the colour at once.",
      "Sulphide in the extract gives black Ag₂S; boil the acidified extract to remove H₂S first.",
    ],
    viva: [
      { q: "Why is the soda extract acidified with HNO₃ and not HCl?", a: "HCl adds chloride ions and would give a white AgCl ppt even if the salt had no chloride." },
      { q: "Why does AgCl dissolve in NH₄OH?", a: "It forms the soluble diamminesilver(I) complex, [Ag(NH₃)₂]Cl." },
      { q: "Which silver halide is insoluble in NH₄OH?", a: "Silver iodide, AgI." },
      { q: "What happens when dilute HNO₃ is added to the ammoniacal solution of AgCl?", a: "The complex breaks down and the white ppt of AgCl reappears." },
      { q: "Why does AgCl turn violet in light?", a: "Light decomposes it to finely divided silver metal." },
      { q: "Why is a sodium carbonate extract made?", a: "To bring the anions into solution as sodium salts and remove interfering cations as insoluble carbonates." },
    ],
  },
  {
    slug: "layer-test",
    name: "Layer test",
    aka: ["chlorine water test", "CCl4 layer test", "chloroform layer test", "layer test for bromide and iodide"],
    detects: ["Br⁻", "I⁻"],
    quickAnswer: {
      q: "What is the layer test for bromide and iodide?",
      a: "The salt solution is shaken with CCl₄ or CHCl₃ and chlorine water. Br⁻ gives an orange-brown organic layer and I⁻ gives a violet organic layer.",
    },
    summary:
      "The layer test confirms Br⁻ and I⁻ after conc. H₂SO₄ has given brown Br₂ or violet I₂ vapours. Chlorine sets free the halogen, which dissolves in the heavier organic layer at the bottom and shows its colour.",
    reagents: ["Water extract or sodium carbonate extract neutralised with dilute HCl", "Carbon tetrachloride (CCl₄) or chloroform (CHCl₃)", "Chlorine water (freshly prepared)"],
    procedure: [
      "Take 1 mL of the water extract (or the soda extract neutralised with dilute HCl) in a test tube.",
      "Add 1 mL of CCl₄ or CHCl₃.",
      "Add chlorine water dropwise and shake the tube well after each addition.",
      "Allow the layers to separate and note the colour of the lower organic layer.",
    ],
    observation: "Br⁻: orange-brown organic layer. I⁻: violet organic layer.",
    equations: [
      "2Br⁻ + Cl₂ → Br₂ + 2Cl⁻",
      "2I⁻ + Cl₂ → I₂ + 2Cl⁻",
      "I₂ + 5Cl₂ + 6H₂O → 2HIO₃ + 10HCl (violet colour fades with excess chlorine water)",
    ],
    principle:
      "Chlorine is a stronger oxidising agent than bromine and iodine, so it displaces them from bromide and iodide. Free Br₂ and I₂ are far more soluble in CCl₄ or CHCl₃ than in water, so they collect in the organic layer and show their colours clearly.",
    precautions: [
      "Add chlorine water drop by drop; excess oxidises I₂ to colourless iodate and turns the Br₂ colour pale yellow.",
      "Use freshly prepared chlorine water.",
      "Shake well so the halogen passes into the organic layer.",
      "CCl₄ and CHCl₃ are toxic; do not inhale and dispose of them in the residue jar.",
    ],
    viva: [
      { q: "Why does chlorine water liberate bromine and iodine?", a: "Chlorine is a stronger oxidising agent and lies above bromine and iodine in the reactivity series of halogens." },
      { q: "Why is CCl₄ or CHCl₃ used?", a: "Halogens dissolve much more in these organic solvents than in water, so the colour concentrates in the lower layer." },
      { q: "What colour does iodine give in the organic layer?", a: "Violet." },
      { q: "What colour does bromine give in the organic layer?", a: "Orange-brown." },
      { q: "Why does the violet colour disappear with excess chlorine water?", a: "Iodine is oxidised further to colourless iodic acid, HIO₃." },
      { q: "Is the organic layer the upper or the lower layer?", a: "The lower layer, because CCl₄ and CHCl₃ are denser than water." },
    ],
  },
  {
    slug: "lime-water-test",
    name: "Lime water test",
    aka: ["lime water test for CO2", "test for carbonate", "limewater turns milky"],
    detects: ["CO₃²⁻"],
    quickAnswer: {
      q: "What is the lime water test for carbonate?",
      a: "Dilute H₂SO₄ is added to the salt and the colourless, odourless gas evolved with brisk effervescence is passed through lime water. The lime water turns milky (CaCO₃) and the milkiness disappears when excess CO₂ is passed.",
    },
    summary:
      "The lime water test confirms carbonate. It is done as part of the dilute H₂SO₄ test, the first anion test on the solid salt. The milkiness shows CO₂.",
    reagents: ["Dilute sulphuric acid", "Lime water (clear saturated Ca(OH)₂ solution)"],
    procedure: [
      "Take 0.1 g of the salt in a test tube and add 1-2 mL of dilute H₂SO₄.",
      "Note the effervescence and the smell of the gas.",
      "Pass the gas through lime water with a delivery tube.",
      "Continue passing the gas for some time.",
    ],
    observation: "Brisk effervescence of a colourless, odourless gas that turns lime water milky; the milkiness disappears on passing excess gas.",
    equations: [
      "CO₃²⁻ + 2H⁺ → CO₂ ↑ + H₂O",
      "Ca(OH)₂ + CO₂ → CaCO₃ ↓ (milky) + H₂O",
      "CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ (soluble, milkiness disappears)",
    ],
    principle:
      "Carbonates are salts of the weak, unstable carbonic acid, so a stronger acid sets free CO₂. CO₂ precipitates insoluble calcium carbonate from lime water, and excess CO₂ converts it into soluble calcium hydrogencarbonate.",
    precautions: [
      "Use clear, freshly filtered lime water.",
      "SO₂ from sulphites also turns lime water milky; SO₂ smells of burning sulphur and turns acidified K₂Cr₂O₇ paper green, while CO₂ is odourless and does not.",
      "Do not pass the gas too long before observing, or the milkiness may clear before it is seen.",
      "Some carbonates (e.g. BaCO₃) react slowly with dilute H₂SO₄ because an insoluble sulphate coats them; warm gently or use dilute HCl.",
    ],
    viva: [
      { q: "What is lime water?", a: "A clear saturated solution of calcium hydroxide, Ca(OH)₂." },
      { q: "Why does lime water turn milky?", a: "CO₂ forms insoluble calcium carbonate, CaCO₃." },
      { q: "Why does the milkiness disappear with excess CO₂?", a: "CaCO₃ changes to soluble calcium hydrogencarbonate, Ca(HCO₃)₂." },
      { q: "Which other gas turns lime water milky?", a: "Sulphur dioxide, which forms insoluble CaSO₃." },
      { q: "How do you tell CO₂ from SO₂?", a: "SO₂ has a burning-sulphur smell and turns acidified potassium dichromate paper green; CO₂ is odourless and does not." },
    ],
  },
  {
    slug: "ester-test",
    name: "Ester test",
    aka: ["ethyl acetate test", "fruity smell test", "ester test for acetate"],
    detects: ["CH₃COO⁻"],
    quickAnswer: {
      q: "What is the ester test for acetate?",
      a: "0.1 g of the salt is taken in a china dish with 1 mL of ethanol and about 0.2 mL of conc. H₂SO₄ and heated. A fruity smell of ethyl acetate confirms the acetate ion.",
    },
    summary:
      "The ester test confirms CH₃COO⁻ after dilute H₂SO₄ has given a vinegar-like smell. Acetic acid set free from the salt is esterified by ethanol in the presence of conc. H₂SO₄.",
    reagents: ["Ethanol (ethyl alcohol)", "Concentrated sulphuric acid", "Water"],
    procedure: [
      "Take 0.1 g of the salt in a china dish (or a dry test tube) and add 1 mL of ethanol.",
      "Add about 0.2 mL of conc. H₂SO₄.",
      "Heat the mixture gently.",
      "Smell the vapours by wafting. If the vinegar smell masks the ester, pour the mixture into a beaker of water and smell again.",
    ],
    observation: "A pleasant fruity smell of ethyl acetate.",
    equations: [
      "CH₃COONa + H₂SO₄ → CH₃COOH + NaHSO₄",
      "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄)",
    ],
    principle:
      "Conc. H₂SO₄ sets free acetic acid from the acetate and catalyses its esterification with ethanol. It also absorbs the water formed, which pushes the equilibrium towards ethyl acetate. If needed, pouring into water dilutes the sharp smell of acetic acid so the fruity ester smell can be noticed.",
    precautions: [
      "Heat gently; ethanol is flammable, so keep the mouth of the tube away from the flame.",
      "Smell by wafting the vapour towards the nose, not by inhaling directly.",
      "If the vinegar smell of acetic acid masks the ester, pour the mixture into water and smell again.",
    ],
    viva: [
      { q: "What is the fruity smell due to?", a: "Ethyl acetate, CH₃COOC₂H₅." },
      { q: "What is the role of conc. H₂SO₄ in the ester test?", a: "It sets free acetic acid, catalyses the esterification and removes water." },
      { q: "Why is the mixture sometimes poured into water?", a: "To dilute the acetic acid smell so the fruity smell of the ester is noticed." },
      { q: "Which preliminary test suggests acetate?", a: "A vinegar-like smell on warming the salt with dilute H₂SO₄." },
      { q: "What type of reaction is esterification?", a: "A reversible condensation reaction between a carboxylic acid and an alcohol." },
    ],
  },
  {
    slug: "ferric-chloride-test",
    name: "Ferric chloride test",
    aka: ["neutral ferric chloride test", "FeCl3 test for acetate", "iron(III) chloride test"],
    detects: ["CH₃COO⁻"],
    quickAnswer: {
      q: "What is the ferric chloride test for acetate?",
      a: "Neutral FeCl₃ solution is added to the neutral salt solution. A deep red colour appears, which disappears on boiling and a brown-red ppt of iron(III) dihydroxyacetate (basic ferric acetate) forms.",
    },
    summary:
      "The neutral ferric chloride test is a confirmatory test for CH₃COO⁻, done with the ester test after dilute H₂SO₄ gives a vinegar smell. The solution must be neutral for the red complex to form.",
    reagents: ["Neutral ferric chloride solution", "Neutral salt solution (water extract)"],
    procedure: [
      "Take 1 mL of the neutral salt solution (water extract) in a test tube.",
      "Add 1-2 mL of neutral ferric chloride solution.",
      "Note the colour.",
      "Boil the solution.",
    ],
    observation: "A deep red colour appears; on boiling it disappears and a brown-red ppt of iron(III) dihydroxyacetate (basic ferric acetate) forms.",
    equations: [
      "6CH₃COO⁻ + 3Fe³⁺ + 2H₂O → [Fe₃(OH)₂(CH₃COO)₆]⁺ (deep red) + 2H⁺",
      "[Fe₃(OH)₂(CH₃COO)₆]⁺ + 4H₂O → 3[Fe(OH)₂(CH₃COO)] ↓ (brown-red, iron(III) dihydroxyacetate) + 3CH₃COOH + H⁺",
    ],
    principle:
      "Acetate ions form a deep red basic iron(III) acetate complex with Fe³⁺ in neutral solution. On boiling the complex hydrolyses and iron(III) dihydroxyacetate (basic ferric acetate) precipitates. In acid the complex does not form, so the reagent and the solution must both be neutral.",
    precautions: [
      "Use neutral FeCl₃: add dilute NaOH to FeCl₃ solution drop by drop with shaking until a small permanent ppt of Fe(OH)₃ forms, then filter and use the filtrate.",
      "Use the water extract, or neutralise the soda extract, because carbonate precipitates Fe(OH)₃.",
      "Phosphate, oxalate and fluoride decolourise or interfere with the red colour.",
    ],
    viva: [
      { q: "Why must the ferric chloride be neutral?", a: "Ordinary FeCl₃ is acidic from hydrolysis, and in acid the red acetate complex does not form." },
      { q: "How is neutral FeCl₃ prepared?", a: "By adding dilute NaOH to FeCl₃ solution drop by drop until a small permanent ppt of Fe(OH)₃ appears, then filtering and using the filtrate." },
      { q: "What is the brown-red ppt formed on boiling?", a: "Iron(III) dihydroxyacetate (basic ferric acetate), Fe(OH)₂(CH₃COO)." },
      { q: "What gives the deep red colour?", a: "The basic iron(III) acetate complex [Fe₃(OH)₂(CH₃COO)₆]⁺." },
      { q: "Which other test confirms acetate?", a: "The ester test, giving a fruity smell of ethyl acetate." },
    ],
  },
  {
    slug: "flame-test",
    name: "Flame test",
    aka: ["flame colour test", "flame test for cations", "flame test colours", "platinum wire test"],
    detects: ["Na⁺", "K⁺", "Ca²⁺", "Sr²⁺", "Ba²⁺", "Cu²⁺"],
    quickAnswer: {
      q: "What are the flame test colours in salt analysis?",
      a: "Na⁺ gives a golden yellow flame, K⁺ lilac (pinkish-violet through blue glass), Ca²⁺ brick red, Sr²⁺ crimson red, Ba²⁺ apple (grassy) green and Cu²⁺ green with a blue centre. The salt is made into a paste with conc. HCl and held on a clean wire in the non-luminous flame.",
    },
    summary:
      "The flame test is a dry test done in the preliminary examination and again to confirm Group V cations. It quickly points to Na⁺, K⁺, Ca²⁺, Sr²⁺, Ba²⁺ or Cu²⁺ from the colour the salt gives to the flame.",
    reagents: ["Concentrated hydrochloric acid", "Platinum or nichrome wire (or a glass rod with a wire)", "Blue (cobalt) glass"],
    procedure: [
      "Clean the platinum or nichrome wire by dipping it in conc. HCl and heating it in the flame until it gives no colour.",
      "Make a paste of a little salt with a drop of conc. HCl on a watch glass.",
      "Take some paste on the wire and hold it in the outer, non-luminous part of the Bunsen flame.",
      "Note the flame colour first with the naked eye and then through blue glass.",
    ],
    observation:
      "Na⁺: golden yellow, cut out by blue glass. K⁺: lilac, pinkish-violet (crimson) through blue glass. Ca²⁺: brick red (green, or greenish-yellow, through blue glass). Sr²⁺: crimson red (purple through blue glass). Ba²⁺: apple (grassy) green (bluish green through blue glass). Cu²⁺: green flame with a blue centre (same through blue glass).",
    equations: [
      "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ ↑ (volatile chloride formed)",
      "BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂ ↑",
    ],
    principle:
      "The heat of the flame excites outer electrons of the metal atoms or ions to higher energy levels. When they fall back they emit light of definite wavelengths in the visible region, which gives each metal its own flame colour (sodium emits at 589 nm). Chlorides are used because they are the most volatile salts.",
    precautions: [
      "Clean the wire with conc. HCl until it gives no colour; traces of sodium give a yellow flame that masks others.",
      "Use the non-luminous (blue) flame.",
      "View potassium through blue glass, which absorbs the yellow light of sodium impurity.",
      "Use a separate clean wire for each salt.",
    ],
    viva: [
      { q: "Why is conc. HCl used in the flame test?", a: "It converts the salt into its chloride, which is more volatile and gives a brighter flame colour." },
      { q: "Why is blue glass used?", a: "Cobalt glass absorbs the yellow light of sodium, so the lilac colour of potassium can be seen." },
      { q: "Why do metals give colours in the flame?", a: "Electrons excited by heat fall back to lower levels and emit light of characteristic wavelengths." },
      { q: "Which Group V cation gives an apple green flame?", a: "Barium, Ba²⁺." },
      { q: "How do you distinguish the flames of calcium and strontium?", a: "Calcium gives a brick red flame and strontium a crimson red flame." },
      { q: "Why is platinum or nichrome wire used?", a: "It does not melt or give any colour of its own in the flame." },
    ],
  },
  {
    slug: "blue-lake-test",
    name: "Blue lake test",
    aka: ["blue lake test for aluminium", "litmus lake test", "aluminium confirmatory test"],
    detects: ["Al³⁺"],
    quickAnswer: {
      q: "What is the blue lake test for aluminium?",
      a: "Blue litmus is added to the Group III white ppt dissolved in dilute HCl, and NH₄OH is added dropwise along the sides. A blue floating mass (blue lake) appears in a colourless solution, confirming Al³⁺.",
    },
    summary:
      "The blue lake test confirms Al³⁺ after Group III (NH₄Cl + NH₄OH) gives a white gelatinous ppt. Aluminium hydroxide adsorbs the blue dye of litmus and floats as a blue mass.",
    reagents: ["Dilute hydrochloric acid", "Blue litmus solution", "Ammonium hydroxide solution"],
    procedure: [
      "Dissolve the white gelatinous Group III ppt in a little dilute HCl.",
      "Add 2 drops of blue litmus solution; the solution turns red.",
      "Add NH₄OH dropwise along the sides of the test tube until the solution is just alkaline.",
      "Let the tube stand and note the colour of the ppt and of the solution.",
    ],
    observation: "A blue floating mass (blue lake) appears in a colourless solution.",
    equations: [
      "Al³⁺ + 3NH₄OH → Al(OH)₃ ↓ (white gelatinous) + 3NH₄⁺",
      "Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O",
      "Al(OH)₃ + blue litmus → blue lake (dye adsorbed on Al(OH)₃)",
    ],
    principle:
      "Freshly precipitated Al(OH)₃ is gelatinous and has a large surface, so it adsorbs the litmus dye. In the alkaline solution the adsorbed dye is blue, and the dye is drawn out of the solution, which becomes colourless. A coloured dye adsorbed on a metal hydroxide is called a lake.",
    precautions: [
      "Add NH₄OH slowly along the sides so the ppt forms gently and floats.",
      "Do not add a large excess of litmus, or the solution stays blue.",
      "Make sure Fe³⁺ is absent; reddish-brown Fe(OH)₃ masks the blue colour.",
    ],
    viva: [
      { q: "What is a lake?", a: "A coloured compound formed when a dye is adsorbed on a gelatinous metal hydroxide." },
      { q: "Why does the solution become colourless?", a: "The litmus dye is adsorbed on Al(OH)₃ and removed from the solution." },
      { q: "What is the white gelatinous ppt in Group III?", a: "Aluminium hydroxide, Al(OH)₃." },
      { q: "Which property of Al(OH)₃ makes the test work?", a: "Its gelatinous ppt has a large surface area and adsorbs the dye." },
      { q: "Which other test confirms Al³⁺?", a: "The white ppt with NaOH dissolves in excess NaOH, forming sodium aluminate." },
    ],
  },
  {
    slug: "ammonium-molybdate-test",
    name: "Ammonium molybdate test",
    aka: ["molybdate test for phosphate", "canary yellow ppt test", "ammonium phosphomolybdate test"],
    detects: ["PO₄³⁻", "As³⁺"],
    quickAnswer: {
      q: "What is the ammonium molybdate test for phosphate?",
      a: "The salt solution is acidified with conc. HNO₃, ammonium molybdate solution is added in excess and the mixture is heated to boiling. A canary yellow ppt of ammonium phosphomolybdate confirms PO₄³⁻.",
    },
    summary:
      "The ammonium molybdate test confirms phosphate, an independent anion with no preliminary acid test. It is also used for arsenic in Group II, which gives a similar yellow ammonium arsenomolybdate after oxidation to arsenate with conc. HNO₃.",
    reagents: ["Concentrated nitric acid", "Ammonium molybdate solution"],
    procedure: [
      "Take 1 mL of the salt solution (or soda extract) and acidify it with conc. HNO₃.",
      "Add an excess of ammonium molybdate solution.",
      "Heat the mixture to boiling.",
      "Keep aside for a few minutes and note the ppt.",
    ],
    observation: "A canary yellow crystalline ppt of ammonium phosphomolybdate.",
    equations: [
      "PO₄³⁻ + 12MoO₄²⁻ + 3NH₄⁺ + 24H⁺ → (NH₄)₃[P(Mo₃O₁₀)₄] ↓ (canary yellow) + 12H₂O",
      "AsO₄³⁻ + 12MoO₄²⁻ + 3NH₄⁺ + 24H⁺ → (NH₄)₃[As(Mo₃O₁₀)₄] ↓ (yellow) + 12H₂O",
    ],
    principle:
      "In nitric acid, molybdate ions condense around a phosphate ion to form the heteropoly anion [P(Mo₃O₁₀)₄]³⁻, whose ammonium salt is insoluble and canary yellow. Arsenate forms the same type of compound, but only on boiling, which is why arsenic interferes and is used as a test for As³⁺ after it is oxidised to arsenate.",
    precautions: [
      "Use an excess of ammonium molybdate; the ppt dissolves in excess phosphate.",
      "Arsenic gives the same yellow ppt; remove it in Group II before testing for phosphate.",
      "Reducing agents such as sulphide or sulphite reduce molybdate to a blue colour (molybdenum blue); boil them off with HNO₃ first.",
      "The ppt dissolves in NH₄OH and alkalis, so keep the solution acidic.",
    ],
    viva: [
      { q: "What is the canary yellow ppt?", a: "Ammonium phosphomolybdate, (NH₄)₃[P(Mo₃O₁₀)₄], also written (NH₄)₃PO₄·12MoO₃." },
      { q: "Why is conc. HNO₃ added?", a: "The ppt forms only in acid, and HNO₃ also oxidises reducing agents that would turn molybdate blue." },
      { q: "Which other ion gives a yellow ppt with ammonium molybdate?", a: "Arsenate (from As³⁺ oxidised by conc. HNO₃), on boiling." },
      { q: "Why is ammonium molybdate used in excess?", a: "The ppt is soluble in excess phosphate." },
      { q: "Why is phosphate called an independent anion?", a: "It gives no gas with dilute or conc. H₂SO₄, so it is tested on its own." },
    ],
  },
  {
    slug: "sodium-nitroprusside-test",
    name: "Sodium nitroprusside test",
    aka: ["nitroprusside test for sulphide", "sodium nitroprusside test for S2-", "purple colour test for sulphide"],
    detects: ["S²⁻"],
    quickAnswer: {
      q: "What is the sodium nitroprusside test for sulphide?",
      a: "Sodium nitroprusside solution is added to the salt solution made alkaline with NH₄OH (or to the soda extract). A purple or violet colour confirms the sulphide ion.",
    },
    summary:
      "The sodium nitroprusside test confirms S²⁻ after dilute H₂SO₄ has given H₂S with a rotten-egg smell. It needs free sulphide ions, so the solution must be alkaline.",
    reagents: ["Sodium carbonate extract or salt solution", "Ammonium hydroxide solution", "Sodium nitroprusside solution (freshly prepared)"],
    procedure: [
      "Take 1 mL of the sodium carbonate extract, or salt solution made alkaline with NH₄OH, in a test tube.",
      "Add a few drops of freshly prepared sodium nitroprusside solution.",
      "Note the colour.",
    ],
    observation: "A purple or violet colour appears.",
    equations: [
      "S²⁻ + [Fe(CN)₅NO]²⁻ → [Fe(CN)₅NOS]⁴⁻ (purple)",
      "Na₂S + Na₂[Fe(CN)₅NO] → Na₄[Fe(CN)₅NOS]",
    ],
    principle:
      "Sulphide ions add to the nitrosyl group of the nitroprusside ion to form the purple complex [Fe(CN)₅NOS]⁴⁻. H₂S itself does not react; only free S²⁻ in alkaline solution does, which is why the test is done in alkaline medium.",
    precautions: [
      "Make the solution alkaline; in acid there is no free S²⁻ and no colour.",
      "The colour fades on standing, so observe at once.",
      "Use freshly prepared nitroprusside solution.",
    ],
    viva: [
      { q: "What is the formula of sodium nitroprusside?", a: "Na₂[Fe(CN)₅NO], sodium pentacyanonitrosylferrate(III)." },
      { q: "What causes the purple colour?", a: "The complex Na₄[Fe(CN)₅NOS] formed by sulphide ions with nitroprusside." },
      { q: "Why does H₂S gas not give the colour directly?", a: "The test needs free S²⁻ ions, which are present only in alkaline solution." },
      { q: "Which other test confirms sulphide?", a: "Lead acetate paper turns black with H₂S (PbS)." },
      { q: "Which preliminary observation suggests sulphide?", a: "A rotten-egg smell of H₂S on warming the salt with dilute H₂SO₄." },
    ],
  },
  {
    slug: "lead-acetate-test",
    name: "Lead acetate test",
    aka: ["lead acetate paper test", "lead acetate test for sulphide", "lead acetate test for sulphate"],
    detects: ["S²⁻", "SO₄²⁻"],
    quickAnswer: {
      q: "What is the lead acetate test used for?",
      a: "It is used for sulphide and sulphate. H₂S from a sulphide turns filter paper dipped in lead acetate black (PbS); a sulphate solution acidified with acetic acid gives a white ppt of PbSO₄ with lead acetate, soluble in ammonium acetate.",
    },
    summary:
      "The lead acetate test has two uses in salt analysis. As lead acetate paper it confirms H₂S from sulphides in the dilute H₂SO₄ test. As lead acetate solution it is a confirmatory test for sulphate after the BaCl₂ test.",
    reagents: ["Lead acetate solution", "Filter paper", "Dilute acetic acid", "Ammonium acetate solution", "Dilute sulphuric acid (for sulphide)"],
    procedure: [
      "For sulphide: warm a little salt with dilute H₂SO₄ and hold a filter paper moistened with lead acetate solution at the mouth of the tube.",
      "For sulphate: take 1 mL of the water extract, acidify it with dilute acetic acid and add lead acetate solution.",
      "To check the sulphate ppt, add ammonium acetate solution and warm.",
    ],
    observation:
      "S²⁻: the lead acetate paper turns black. SO₄²⁻: a white ppt of PbSO₄ forms, which dissolves in ammonium acetate solution.",
    equations: [
      "S²⁻ + 2H⁺ → H₂S ↑",
      "(CH₃COO)₂Pb + H₂S → PbS ↓ (black) + 2CH₃COOH",
      "(CH₃COO)₂Pb + SO₄²⁻ → PbSO₄ ↓ (white) + 2CH₃COO⁻",
      "PbSO₄ + 2CH₃COONH₄ → (CH₃COO)₂Pb + (NH₄)₂SO₄",
    ],
    principle:
      "Lead sulphide has an extremely low solubility product, so even traces of H₂S precipitate black PbS on the paper. Lead sulphate is also sparingly soluble and precipitates in acetic acid; it dissolves in ammonium acetate because lead acetate is a weakly ionised, soluble salt.",
    precautions: [
      "Use freshly moistened lead acetate paper.",
      "Acidify with acetic acid, not HCl, for the sulphate test, or white PbCl₂ may precipitate.",
      "Lead compounds are poisonous; wash hands after use.",
    ],
    viva: [
      { q: "Why does lead acetate paper turn black?", a: "H₂S forms black lead sulphide, PbS." },
      { q: "What is the white ppt in the sulphate test?", a: "Lead sulphate, PbSO₄." },
      { q: "In what does PbSO₄ dissolve?", a: "Ammonium acetate solution, forming soluble lead acetate." },
      { q: "Why is acetic acid used and not HCl?", a: "HCl would precipitate white PbCl₂ and give a false result." },
      { q: "Which other test confirms sulphide?", a: "Sodium nitroprusside gives a purple colour with the alkaline solution." },
    ],
  },
  {
    slug: "barium-chloride-test",
    name: "Barium chloride test",
    aka: ["BaCl2 test", "barium chloride test for sulphate", "barium chloride test for sulphite"],
    detects: ["SO₄²⁻", "SO₃²⁻"],
    quickAnswer: {
      q: "What is the barium chloride test for sulphate?",
      a: "The salt solution is acidified with dilute HCl and BaCl₂ solution is added. A white ppt of BaSO₄, insoluble in conc. HCl and conc. HNO₃, confirms sulphate; a sulphite gives a white BaSO₃ ppt in neutral solution that dissolves in dilute HCl with evolution of SO₂.",
    },
    summary:
      "The barium chloride test is the main test for sulphate, an independent anion that gives no gas with acids. It also confirms sulphite: BaSO₃ dissolves in dilute HCl while BaSO₄ does not.",
    reagents: ["Water extract or sodium carbonate extract", "Dilute hydrochloric acid", "Barium chloride solution", "Conc. HCl or conc. HNO₃ (to check the ppt)"],
    procedure: [
      "For sulphate: take 1 mL of the water extract (or soda extract), acidify it with dilute HCl and boil off any CO₂.",
      "Add barium chloride solution and note the ppt.",
      "Add conc. HCl or conc. HNO₃ to a portion of the ppt.",
      "For sulphite: add BaCl₂ to the neutral water extract, then add dilute HCl to the white ppt and smell the gas.",
    ],
    observation:
      "SO₄²⁻: white ppt of BaSO₄, insoluble in conc. HCl and conc. HNO₃. SO₃²⁻: white ppt of BaSO₃ that dissolves in dilute HCl with a burning-sulphur smell of SO₂.",
    equations: [
      "Ba²⁺ + SO₄²⁻ → BaSO₄ ↓ (white, insoluble in acids)",
      "Ba²⁺ + SO₃²⁻ → BaSO₃ ↓ (white)",
      "BaSO₃ + 2HCl → BaCl₂ + SO₂ ↑ + H₂O",
    ],
    principle:
      "Barium sulphate has a very low solubility product and, as the salt of a strong acid, is not dissolved by acids. Barium sulphite and carbonate are salts of weak, volatile acids, so dilute HCl dissolves them with release of SO₂ or CO₂. Adding acid first therefore makes the test specific for sulphate.",
    precautions: [
      "For sulphate, always acidify with dilute HCl first; carbonate and sulphite also give white barium ppts in neutral solution.",
      "A white ppt from the soda extract that dissolves in HCl with an odourless gas is BaCO₃, not sulphite.",
      "Sulphite slowly oxidises in air to sulphate, so a little ppt may remain after adding HCl; use fresh solution.",
      "Do not use H₂SO₄ to acidify, as it adds sulphate.",
    ],
    viva: [
      { q: "Why is the extract acidified with dilute HCl before adding BaCl₂?", a: "To decompose carbonate and sulphite, which would otherwise give white barium ppts." },
      { q: "What is the white ppt insoluble in conc. HNO₃?", a: "Barium sulphate, BaSO₄." },
      { q: "How do you tell sulphite from sulphate with BaCl₂?", a: "BaSO₃ dissolves in dilute HCl giving SO₂; BaSO₄ does not dissolve even in conc. acid." },
      { q: "Why is sulphate called an independent anion?", a: "It does not react with dilute or conc. H₂SO₄ to give a gas, so it is tested separately." },
      { q: "Which other test confirms sulphate?", a: "Lead acetate in acetic acid gives white PbSO₄, soluble in ammonium acetate." },
    ],
  },
  {
    slug: "potassium-ferrocyanide-test",
    name: "Potassium ferrocyanide test",
    aka: ["K4[Fe(CN)6] test", "Prussian blue test", "ferrocyanide test for iron copper zinc"],
    detects: ["Fe³⁺", "Cu²⁺", "Zn²⁺"],
    quickAnswer: {
      q: "What colour does potassium ferrocyanide give with Fe³⁺, Cu²⁺ and Zn²⁺?",
      a: "Potassium ferrocyanide, K₄[Fe(CN)₆], gives a Prussian blue ppt or colouration, Fe₄[Fe(CN)₆]₃, with Fe³⁺, a chocolate-brown ppt of Cu₂[Fe(CN)₆] with Cu²⁺ in acetic acid, and a white or bluish-white ppt of zinc ferrocyanide, Zn₂[Fe(CN)₆], with Zn²⁺.",
    },
    summary:
      "Potassium ferrocyanide is a confirmatory reagent for three cations: Fe³⁺ after Group III, Cu²⁺ after Group II and Zn²⁺ after Group IV. The colour of the ferrocyanide ppt identifies the metal.",
    reagents: ["Potassium ferrocyanide solution, K₄[Fe(CN)₆]", "Dilute HCl (for Fe³⁺)", "Dilute acetic acid (for Cu²⁺)", "NH₄OH or dilute HCl to neutralise (for Zn²⁺)"],
    procedure: [
      "For Fe³⁺: dissolve the reddish-brown Group III ppt in dilute HCl and add potassium ferrocyanide solution.",
      "For Cu²⁺: acidify the blue solution obtained in Group II with dilute acetic acid and add potassium ferrocyanide solution.",
      "For Zn²⁺: dissolve the white ZnS ppt in dilute HCl by boiling (this drives off H₂S), neutralise with NH₄OH and add potassium ferrocyanide solution.",
    ],
    observation:
      "Fe³⁺: blue ppt or colouration (Prussian blue). Cu²⁺: chocolate-brown ppt of copper ferrocyanide. Zn²⁺: white or bluish-white ppt of zinc ferrocyanide.",
    equations: [
      "4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃ ↓ (Prussian blue)",
      "2Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆] ↓ (chocolate brown)",
      "2Zn²⁺ + [Fe(CN)₆]⁴⁻ → Zn₂[Fe(CN)₆] ↓ (bluish white)",
    ],
    principle:
      "The ferrocyanide ion [Fe(CN)₆]⁴⁻ forms insoluble salts with many metal ions, and each has its own colour. With Fe³⁺ the product, iron(III) hexacyanoferrate(II), is intensely blue because of electron transfer between Fe²⁺ and Fe³⁺ in the lattice.",
    precautions: [
      "For Cu²⁺, acidify with acetic acid; in ammoniacal solution the deep blue copper complex does not give the ppt.",
      "For Zn²⁺, boil off all H₂S before adding the reagent.",
      "Do not use strong alkali; it decomposes the ferrocyanide ppts.",
    ],
    viva: [
      { q: "What is Prussian blue?", a: "Iron(III) hexacyanoferrate(II), Fe₄[Fe(CN)₆]₃." },
      { q: "What is the chocolate-brown ppt in the copper test?", a: "Copper ferrocyanide, Cu₂[Fe(CN)₆]." },
      { q: "Why is the copper solution acidified with acetic acid?", a: "To break the [Cu(NH₃)₄]²⁺ complex so that free Cu²⁺ ions react with ferrocyanide." },
      { q: "What colour ppt does zinc give with potassium ferrocyanide?", a: "Bluish white (zinc ferrocyanide)." },
      { q: "What is the IUPAC name of potassium ferrocyanide?", a: "Potassium hexacyanoferrate(II), K₄[Fe(CN)₆]." },
      { q: "Which reagent gives Turnbull’s blue with Fe²⁺?", a: "Potassium ferricyanide, K₃[Fe(CN)₆]." },
    ],
  },
  {
    slug: "potassium-iodide-test",
    name: "Potassium iodide test",
    aka: ["golden spangles test", "KI test for lead", "lead iodide test", "golden rain test"],
    detects: ["Pb²⁺"],
    quickAnswer: {
      q: "What is the golden spangles test for lead?",
      a: "Potassium iodide solution is added to a hot aqueous solution of the Group I ppt (PbCl₂). A yellow ppt of PbI₂ forms; it dissolves in boiling water and reappears on cooling as shining crystals (golden spangles), confirming Pb²⁺.",
    },
    summary:
      "The potassium iodide test confirms Pb²⁺ after dilute HCl gives a white ppt of PbCl₂ in Group I. Lead iodide is much more soluble in hot water than in cold, so it recrystallises as golden spangles.",
    reagents: ["Potassium iodide solution", "Hot water", "Group I ppt (PbCl₂)"],
    procedure: [
      "Dissolve the white Group I ppt in hot water.",
      "Add potassium iodide solution to the hot solution.",
      "Boil the mixture with a little water until the yellow ppt dissolves.",
      "Cool the solution under the tap and observe.",
    ],
    observation: "A yellow ppt of PbI₂ forms; it dissolves on boiling and separates as shining golden yellow spangles on cooling.",
    equations: [
      "Pb²⁺ + 2Cl⁻ → PbCl₂ ↓ (white)",
      "PbCl₂ + 2KI → PbI₂ ↓ (yellow) + 2KCl",
    ],
    principle:
      "PbI₂ has a lower solubility product than PbCl₂, so iodide converts the lead into yellow PbI₂. Its solubility rises sharply with temperature, so it dissolves in boiling water and crystallises on cooling as thin, shiny golden plates.",
    precautions: [
      "Avoid a large excess of KI; PbI₂ dissolves in excess iodide as [PbI₄]²⁻.",
      "Cool slowly to get good spangles.",
      "Lead salts are poisonous; wash hands after the test.",
    ],
    viva: [
      { q: "What are golden spangles?", a: "Shining yellow crystals of lead iodide, PbI₂, formed on cooling a hot solution." },
      { q: "Why does PbI₂ dissolve on boiling?", a: "Its solubility in water increases greatly with temperature." },
      { q: "Why does PbI₂ dissolve in excess KI?", a: "It forms the soluble complex [PbI₄]²⁻." },
      { q: "Which group reagent precipitates lead?", a: "Dilute HCl (Group I), as white PbCl₂." },
      { q: "Which other test confirms Pb²⁺?", a: "Potassium chromate gives a yellow ppt of PbCrO₄." },
    ],
  },
  {
    slug: "potassium-chromate-test",
    name: "Potassium chromate test",
    aka: ["K2CrO4 test", "chromate test for lead", "chromate test for barium", "yellow ppt with potassium chromate"],
    detects: ["Pb²⁺", "Ba²⁺"],
    quickAnswer: {
      q: "What is the potassium chromate test for lead and barium?",
      a: "Potassium chromate gives a yellow ppt of PbCrO₄ with Pb²⁺ and a yellow ppt of BaCrO₄ with Ba²⁺. For barium the Group V carbonate ppt is first dissolved in acetic acid, where only BaCrO₄ precipitates.",
    },
    summary:
      "Potassium chromate confirms Pb²⁺ in Group I and Ba²⁺ in Group V. Done in acetic acid, it separates barium from strontium and calcium, whose chromates stay dissolved.",
    reagents: ["Potassium chromate solution (K₂CrO₄)", "Dilute acetic acid", "Hot water (for PbCl₂)"],
    procedure: [
      "For Pb²⁺: dissolve the Group I ppt in hot water and add potassium chromate solution. (In Group II, the PbSO₄ ppt is first dissolved in ammonium acetate and acidified with acetic acid.)",
      "For Ba²⁺: dissolve the white Group V ppt by boiling with dilute acetic acid.",
      "Add potassium chromate solution and note the colour of the ppt.",
    ],
    observation: "Pb²⁺: yellow ppt of PbCrO₄, soluble in NaOH and insoluble in ammonium acetate solution. Ba²⁺: yellow ppt of BaCrO₄ in acetic acid.",
    equations: [
      "Pb²⁺ + CrO₄²⁻ → PbCrO₄ ↓ (yellow)",
      "BaCO₃ + 2CH₃COOH → (CH₃COO)₂Ba + H₂O + CO₂ ↑",
      "Ba²⁺ + CrO₄²⁻ → BaCrO₄ ↓ (yellow)",
    ],
    principle:
      "PbCrO₄ and BaCrO₄ have very low solubility products. In acetic acid the chromate concentration is lowered by the equilibrium 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O, so only the least soluble chromates (Pb, Ba) precipitate, while SrCrO₄ and CaCrO₄ do not.",
    precautions: [
      "Use acetic acid, not HCl or HNO₃; BaCrO₄ dissolves in mineral acids.",
      "For barium, all lead must already be removed, since PbCrO₄ is also yellow.",
      "Chromates are toxic; avoid skin contact.",
    ],
    viva: [
      { q: "What is the yellow ppt formed by lead with potassium chromate?", a: "Lead chromate, PbCrO₄ (chrome yellow)." },
      { q: "Why is the Group V ppt dissolved in acetic acid and not HCl?", a: "BaCrO₄ dissolves in mineral acids but not in acetic acid." },
      { q: "Why do Sr²⁺ and Ca²⁺ not give a ppt with K₂CrO₄ in acetic acid?", a: "Their chromates are more soluble, and in acetic acid the chromate concentration is too low to exceed their Ksp." },
      { q: "In what does PbCrO₄ dissolve?", a: "Sodium hydroxide solution." },
      { q: "Which flame colour supports Ba²⁺?", a: "Apple (grassy) green." },
    ],
  },
  {
    slug: "dimethylglyoxime-test",
    name: "Dimethylglyoxime test",
    aka: ["DMG test", "DMG test for nickel", "nickel dimethylglyoxime test", "red ppt with DMG"],
    detects: ["Ni²⁺"],
    quickAnswer: {
      q: "What is the DMG test for nickel?",
      a: "Dimethylglyoxime (DMG) is added to the nickel solution made alkaline with NH₄OH. A bright red (rosy red) ppt of nickel dimethylglyoximate confirms Ni²⁺.",
    },
    summary:
      "The dimethylglyoxime test confirms Ni²⁺ in Group IV. The black Group IV sulphide that does not dissolve in dilute HCl is dissolved in aqua regia, made ammoniacal and tested with DMG.",
    reagents: ["Aqua regia", "Ammonium hydroxide solution", "Dimethylglyoxime (1% solution in ethanol)"],
    procedure: [
      "Dissolve the black Group IV ppt (insoluble in dilute HCl) in a few drops of aqua regia, heat the solution to dryness and cool.",
      "Dissolve the residue in water.",
      "Make the solution alkaline with NH₄OH.",
      "Add a few drops of dimethylglyoxime solution.",
    ],
    observation: "A bright red (brilliant rosy red) ppt.",
    equations: [
      "NiS + 2HCl + [O] → NiCl₂ + S + H₂O (aqua regia)",
      "Ni²⁺ + 2C₄H₈N₂O₂ + 2NH₃ → Ni(C₄H₇N₂O₂)₂ ↓ (rosy red) + 2NH₄⁺",
    ],
    principle:
      "Each DMG molecule loses one proton and binds nickel through two nitrogen atoms, so two DMG ions chelate one Ni²⁺ to form a square planar, neutral complex that is insoluble in water. Ammonia takes up the H⁺ released, so the ppt forms completely in ammoniacal solution.",
    precautions: [
      "Make the solution alkaline with NH₄OH; the red ppt dissolves in acid.",
      "Do not add a large excess of DMG; it is dissolved in ethanol and excess alcohol can dissolve the ppt.",
      "Cobalt gives a brown colour with DMG, which can mask a little nickel.",
      "Remove excess aqua regia by evaporation before testing.",
    ],
    viva: [
      { q: "What is the red ppt in the DMG test?", a: "Nickel dimethylglyoximate, Ni(dmgH)₂." },
      { q: "What type of ligand is DMG?", a: "A bidentate chelating ligand that binds through two nitrogen atoms." },
      { q: "What is the geometry of nickel dimethylglyoximate?", a: "Square planar." },
      { q: "Why is NH₄OH added before DMG?", a: "The complex forms in alkaline medium; ammonia neutralises the H⁺ set free." },
      { q: "Why are NiS and CoS dissolved in aqua regia?", a: "Once formed they do not dissolve in dilute HCl, so a strong oxidising acid is needed." },
    ],
  },
  {
    slug: "potassium-thiocyanate-test",
    name: "Potassium thiocyanate test",
    aka: ["KSCN test", "thiocyanate test for iron", "blood red colour test", "sulphocyanide test"],
    detects: ["Fe³⁺"],
    quickAnswer: {
      q: "What is the potassium thiocyanate test for Fe³⁺?",
      a: "Potassium thiocyanate solution is added to the Group III reddish-brown ppt dissolved in dilute HCl. A blood-red colour of [Fe(SCN)]²⁺ confirms Fe³⁺.",
    },
    summary:
      "The potassium thiocyanate test confirms Fe³⁺ in Group III, along with the Prussian blue test. The blood-red colour appears even with traces of ferric ion.",
    reagents: ["Dilute hydrochloric acid", "Potassium thiocyanate solution (KSCN)"],
    procedure: [
      "Dissolve the reddish-brown Group III ppt in dilute HCl.",
      "Divide the solution into two parts and keep one for the potassium ferrocyanide test.",
      "To the second part add a few drops of potassium thiocyanate solution.",
    ],
    observation: "A blood-red colour appears.",
    equations: [
      "Fe(OH)₃ + 3HCl → FeCl₃ + 3H₂O",
      "Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (blood red)",
    ],
    principle:
      "Thiocyanate ions coordinate to Fe³⁺ to form intensely red thiocyanato complexes such as [Fe(SCN)]²⁺. Fe²⁺ does not form a coloured thiocyanate complex, so the test is specific for the ferric state.",
    precautions: [
      "Keep the solution acidic; in alkali Fe(OH)₃ precipitates and the colour is lost.",
      "Fluoride, phosphate and oxalate form colourless iron complexes and can bleach the red colour.",
      "A faint red with an iron(II) salt only means some Fe³⁺ formed by air oxidation.",
    ],
    viva: [
      { q: "What gives the blood-red colour?", a: "The thiocyanato iron(III) complex, [Fe(SCN)]²⁺." },
      { q: "Does Fe²⁺ give the blood-red colour?", a: "No. Only Fe³⁺ does; Fe²⁺ must first be oxidised." },
      { q: "Why is conc. HNO₃ added before Group III?", a: "To oxidise Fe²⁺ to Fe³⁺, so that iron precipitates completely as Fe(OH)₃." },
      { q: "Which other test confirms Fe³⁺?", a: "Potassium ferrocyanide gives a Prussian blue ppt." },
      { q: "Which cobalt test uses thiocyanate?", a: "Co²⁺ with solid NH₄SCN gives a blue colour of [Co(SCN)₄]²⁻ that passes into amyl alcohol." },
    ],
  },
  {
    slug: "disodium-hydrogen-phosphate-test",
    name: "Disodium hydrogen phosphate test",
    aka: ["Na2HPO4 test", "test for magnesium", "magnesium ammonium phosphate test", "Group VI test"],
    detects: ["Mg²⁺"],
    quickAnswer: {
      q: "What is the test for Mg²⁺ in salt analysis?",
      a: "When Groups I to V are absent, disodium hydrogen phosphate (Na₂HPO₄) is added to the ammoniacal solution and the inner walls of the test tube are scratched with a glass rod. A white crystalline ppt of magnesium ammonium phosphate, Mg(NH₄)PO₄, confirms Mg²⁺.",
    },
    summary:
      "The disodium hydrogen phosphate test is the Group VI test for Mg²⁺. In the NCERT scheme it is done on the original solution once Groups I to V are absent (or on the filtrate of Group V). The ppt forms slowly, so warming and scratching the tube help crystals to start.",
    reagents: ["Ammonium chloride", "Ammonium hydroxide solution", "Disodium hydrogen phosphate solution (Na₂HPO₄)"],
    procedure: [
      "Take the original solution (Groups I to V being absent), or the filtrate of Group V.",
      "Add NH₄OH (with a little NH₄Cl) to make it ammoniacal.",
      "Add disodium hydrogen phosphate solution.",
      "Warm the solution and scratch the inner walls of the test tube with a glass rod.",
    ],
    observation: "A white crystalline ppt of magnesium ammonium phosphate.",
    equations: [
      "Mg²⁺ + HPO₄²⁻ + NH₄OH → Mg(NH₄)PO₄ ↓ (white crystalline) + H₂O",
      "MgCl₂ + Na₂HPO₄ + NH₄OH → Mg(NH₄)PO₄ ↓ + 2NaCl + H₂O",
    ],
    principle:
      "In ammoniacal solution HPO₄²⁻ combines with Mg²⁺ and NH₄⁺ to form sparingly soluble magnesium ammonium phosphate. The solution easily becomes supersaturated, and scratching the glass gives rough sites on which crystals start to grow. NH₄Cl keeps [OH⁻] low so that Mg(OH)₂ does not precipitate instead.",
    precautions: [
      "Groups I to V must be completely removed; Ca²⁺, Sr²⁺ and Ba²⁺ also give white phosphate ppts.",
      "Scratch the walls and wait; the ppt is slow to form from dilute solutions.",
      "Add NH₄Cl before NH₄OH so that gelatinous Mg(OH)₂ does not form.",
    ],
    viva: [
      { q: "What is the white crystalline ppt in the Mg²⁺ test?", a: "Magnesium ammonium phosphate, Mg(NH₄)PO₄." },
      { q: "Why are the walls of the test tube scratched?", a: "Scratching gives rough points where crystals of the supersaturated ppt can start forming." },
      { q: "Why must Group V be absent?", a: "Barium, strontium and calcium also give white ppts with phosphate." },
      { q: "Why is NH₄Cl added?", a: "Its common NH₄⁺ ion lowers [OH⁻] from NH₄OH, so Mg(OH)₂ does not precipitate." },
      { q: "Which other test confirms Mg²⁺?", a: "Magneson I reagent in alkaline solution gives a blue ppt (blue lake)." },
    ],
  },
  {
    slug: "kmno4-decolourisation-test",
    name: "KMnO₄ decolourisation test",
    aka: ["potassium permanganate test", "KMnO4 test for oxalate", "KMnO4 test for sulphite", "permanganate decolourisation"],
    detects: ["C₂O₄²⁻", "SO₃²⁻"],
    quickAnswer: {
      q: "What is the KMnO₄ test for oxalate?",
      a: "The calcium oxalate ppt is dissolved in dilute H₂SO₄, warmed to about 60-70 °C, and dilute KMnO₄ is added drop by drop. The pink colour of KMnO₄ is discharged, confirming oxalate; a sulphite (BaSO₃ ppt in dilute H₂SO₄) also decolourises KMnO₄.",
    },
    summary:
      "The KMnO₄ decolourisation test confirms oxalate after the CaCl₂ test, and sulphite after the BaCl₂ test. Both anions are reducing agents that reduce purple permanganate to almost colourless Mn²⁺ in acid.",
    reagents: ["Dilute sulphuric acid", "Dilute potassium permanganate solution (KMnO₄)", "Calcium chloride solution (for oxalate)", "Barium chloride solution (for sulphite)"],
    procedure: [
      "For oxalate: acidify the extract with acetic acid, add CaCl₂ solution and filter off the white ppt.",
      "Dissolve the ppt in dilute H₂SO₄ and warm the solution to about 60-70 °C.",
      "Add dilute KMnO₄ solution drop by drop and shake.",
      "For sulphite: to the BaSO₃ ppt add a few drops of KMnO₄ solution acidified with dilute H₂SO₄.",
    ],
    observation: "The pink (purple) colour of KMnO₄ is discharged. With oxalate, colourless CO₂ is evolved, which turns lime water milky.",
    equations: [
      "Ca²⁺ + C₂O₄²⁻ → CaC₂O₄ ↓ (white)",
      "CaC₂O₄ + H₂SO₄ → CaSO₄ + H₂C₂O₄",
      "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ ↑ + 8H₂O",
      "2MnO₄⁻ + 5SO₃²⁻ + 6H⁺ → 2Mn²⁺ + 5SO₄²⁻ + 3H₂O",
    ],
    principle:
      "In acid, permanganate (Mn +7, purple) is a strong oxidising agent and is reduced to Mn²⁺, which is almost colourless. Oxalate is oxidised to CO₂ and sulphite to sulphate. The oxalate reaction is slow at room temperature, so the solution is warmed; Mn²⁺ formed then catalyses the reaction (autocatalysis).",
    precautions: [
      "Acidify with dilute H₂SO₄, not HCl, because KMnO₄ oxidises Cl⁻ to Cl₂.",
      "Warm the oxalate solution to 60-70 °C but do not boil, or oxalic acid decomposes.",
      "Add KMnO₄ drop by drop; excess gives a lasting pink colour.",
      "Nitrite, sulphide and Fe²⁺ also decolourise KMnO₄; use the ppt (CaC₂O₄ or BaSO₃), not the extract.",
    ],
    viva: [
      { q: "Why is the oxalate solution warmed before adding KMnO₄?", a: "The reaction is slow at room temperature; warming to 60-70 °C speeds it up." },
      { q: "Why is H₂SO₄ used and not HCl?", a: "KMnO₄ would oxidise HCl to chlorine and be used up." },
      { q: "What is the colourless product formed from permanganate?", a: "Mn²⁺ ions." },
      { q: "What is autocatalysis in this reaction?", a: "Mn²⁺ formed in the reaction catalyses further oxidation of oxalate." },
      { q: "What gas is evolved when oxalate decolourises KMnO₄?", a: "Carbon dioxide." },
      { q: "Why does sulphite decolourise KMnO₄?", a: "It is a reducing agent and is oxidised to sulphate." },
    ],
  },
  {
    slug: "dry-heating-test",
    name: "Dry heating test",
    aka: ["heating in a dry test tube", "dry test", "action of heat on salt", "heating the salt"],
    detects: ["NH₄⁺", "Cu²⁺", "Zn²⁺", "Pb²⁺", "NO₃⁻", "CO₃²⁻"],
    quickAnswer: {
      q: "What does the dry heating test show in salt analysis?",
      a: "Heating a little salt in a dry test tube gives clues from the gas, sublimate or residue: a white sublimate suggests NH₄⁺, brown NO₂ suggests a nitrate, CO₂ suggests a carbonate, blue CuSO₄·5H₂O turns white, and a residue yellow when hot and white when cold is ZnO.",
    },
    summary:
      "The dry heating test is a preliminary test done before the acid tests. It does not confirm an ion, but the colour change, sublimate, gas or residue points to the likely anion and cation.",
    reagents: ["Dry test tube", "Small amount of salt"],
    procedure: [
      "Take a pinch of the dry salt in a clean, dry test tube.",
      "Heat it gently at first, then strongly, holding the tube slanting.",
      "Note any crackling, colour change, sublimate on the cooler part, water droplets and gas evolved.",
      "Test any gas (litmus, lime water, smell) and note the colour of the residue when hot and when cold.",
    ],
    observation:
      "White sublimate: NH₄⁺ salts (NH₄Cl). Water drops on the cooler walls: hydrated salt. Blue salt turns white: CuSO₄·5H₂O. Residue yellow when hot, white when cold: ZnO (Zn²⁺). Residue reddish-brown when hot, yellow when cold, with crackling: PbO (Pb²⁺, e.g. Pb(NO₃)₂). Brown fumes of NO₂: nitrates of heavy metals. Colourless gas turning lime water milky: carbonates (CO₂). Pink cobalt salt turns blue: Co²⁺. Green salt turns dirty white or yellow: Fe²⁺.",
    equations: [
      "NH₄Cl ⇌ NH₃ + HCl (white sublimate on cooling)",
      "CuSO₄·5H₂O → CuSO₄ (white) + 5H₂O",
      "ZnCO₃ → ZnO (yellow hot, white cold) + CO₂ ↑",
      "2Pb(NO₃)₂ → 2PbO + 4NO₂ ↑ (brown) + O₂ ↑",
      "2NaNO₃ → 2NaNO₂ + O₂ ↑",
      "CaCO₃ → CaO + CO₂ ↑",
      "(NH₄)₂CO₃ → 2NH₃ ↑ + CO₂ ↑ + H₂O",
    ],
    principle:
      "Heat drives off water of crystallisation and decomposes thermally unstable salts. Ammonium salts dissociate and recombine on the cool walls, nitrates of heavy metals give NO₂ and O₂, and carbonates other than Na₂CO₃ and K₂CO₃ lose CO₂. The colour of the oxide left behind is itself a clue, as with ZnO and PbO.",
    precautions: [
      "Use a perfectly dry test tube and only a small amount of salt.",
      "Point the mouth of the tube away from yourself and others.",
      "Heat gently first; hydrated salts can spurt.",
      "Treat the results as indications only; confirm every ion with its own test.",
    ],
    viva: [
      { q: "Why does NH₄Cl form a white sublimate?", a: "It dissociates into NH₃ and HCl on heating, and they recombine as NH₄Cl on the cooler walls." },
      { q: "Why does blue copper sulphate turn white on heating?", a: "It loses its water of crystallisation and forms anhydrous CuSO₄." },
      { q: "Which oxide is yellow when hot and white when cold?", a: "Zinc oxide, ZnO." },
      { q: "Why does lead nitrate crackle on heating?", a: "Water trapped in the crystals turns to steam and bursts them (decrepitation)." },
      { q: "Do sodium and potassium nitrates give brown fumes on heating?", a: "No. They give only oxygen and form nitrites." },
      { q: "Which carbonates do not decompose on heating in the laboratory?", a: "Sodium and potassium carbonates." },
    ],
  },
];
