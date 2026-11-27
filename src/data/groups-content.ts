import { GroupContent } from "@/types/content";

export const GROUPS_CONTENT: GroupContent[] = [
  {
    slug: "zero",
    name: "Group 0",
    ions: ["NH₄⁺"],
    reagent: "Sodium hydroxide (NaOH) solution, heat",
    condition: "Heat the solid salt with NaOH solution and test the gas evolved",
    precipitates: [
      { formula: "NH₄⁺", precipitate: "No ppt in the tube; NH₃ gas evolved, which gives a brown ppt with Nessler’s reagent" },
    ],
    quickAnswer: {
      q: "What is the group reagent for Group 0 cations?",
      a: "Group 0 has no precipitating reagent. The ammonium ion is detected by heating the original salt with NaOH solution: ammonia gas is evolved, which gives dense white fumes with conc. HCl and a brown ppt with Nessler’s reagent.",
    },
    summary:
      "Group 0 contains only the ammonium ion, NH₄⁺. It is tested first, on the original solid salt, because the reagents of Groups III, IV, V and VI all add ammonium salts. If NH₄⁺ is confirmed in a single-salt practical, it is the cation.",
    principle:
      "NH₄⁺ is the conjugate acid of the weak base NH₃. A strong base such as NaOH removes a proton from NH₄⁺ (NH₄⁺ + OH⁻ → NH₃ + H₂O), and heating drives out the volatile ammonia. No other common cation gives a gas with NaOH, so the test is specific. It must be done before NH₄Cl, NH₄OH and (NH₄)₂CO₃ are added in later groups, otherwise every salt would appear to contain ammonium.",
    procedure: [
      "Take 0.1 g of the salt in a test tube and add 1-2 mL of NaOH solution.",
      "Heat the mixture gently and smell the gas cautiously.",
      "Hold a moist red litmus paper at the mouth of the tube.",
      "Bring a glass rod dipped in HCl near the mouth of the tube; dense white fumes appear.",
      "Pass the gas into Nessler’s reagent; a brown ppt confirms NH₄⁺.",
    ],
    viva: [
      { q: "Why is NH₄⁺ tested on the original salt?", a: "Reagents for later groups (NH₄Cl, NH₄OH, (NH₄)₂CO₃) contain NH₄⁺, so the test would always be positive afterwards." },
      { q: "Why is Group 0 called zero group?", a: "It has no group reagent that precipitates the ion; NH₄⁺ is detected as NH₃ gas." },
      { q: "What are the white fumes with conc. HCl?", a: "Ammonium chloride, NH₄Cl, formed from NH₃ and HCl." },
      { q: "What is Nessler’s reagent?", a: "Alkaline potassium tetraiodomercurate(II), K₂[HgI₄] in KOH." },
      { q: "What colour does ammonia turn red litmus?", a: "Blue, because ammonia is basic." },
    ],
    mistakes: [
      "Testing for NH₄⁺ after Group III or V reagents have been added, which always gives a false positive.",
      "Not heating the mixture, so too little NH₃ escapes to be detected.",
      "Writing the Nessler ppt as white; it is brown.",
    ],
  },
  {
    slug: "1",
    name: "Group I",
    ions: ["Pb²⁺"],
    reagent: "Dilute HCl",
    condition: "Dilute HCl added to the cold original solution",
    precipitates: [
      { formula: "Pb²⁺", precipitate: "White ppt of PbCl₂, soluble in hot water" },
    ],
    quickAnswer: {
      q: "What is the group reagent for Group I cations?",
      a: "The Group I reagent is dilute HCl. In the school scheme it precipitates Pb²⁺ as white PbCl₂, which dissolves in hot water and is confirmed with KI (yellow PbI₂) and K₂CrO₄ (yellow PbCrO₄).",
    },
    summary:
      "Group I is the first group tested on the original solution. Dilute HCl precipitates the chlorides that are insoluble in cold water; in school salts this means lead. Older lists also put Ag⁺ and Hg₂²⁺ in this group.",
    principle:
      "The chlorides of Pb²⁺, Ag⁺ and Hg₂²⁺ have low solubility products, so the ionic product [Pb²⁺][Cl⁻]² exceeds Ksp when HCl is added; all other common chlorides are soluble and stay in solution. PbCl₂ has a fairly high Ksp and is quite soluble in hot water, so precipitation is never complete; the lead left in solution precipitates as black PbS in Group II. Dilute, not concentrated, HCl is used because excess chloride dissolves PbCl₂ as the complex [PbCl₄]²⁻.",
    procedure: [
      "Take 2 mL of the original solution in a test tube and add dilute HCl.",
      "If a white ppt forms, filter it and wash it with a little cold water.",
      "Boil the ppt with water; PbCl₂ dissolves in hot water.",
      "Divide the hot solution into three parts.",
      "To the first part add KI solution; a yellow ppt of PbI₂ that dissolves in boiling water and reappears as shining crystals (golden spangles) on cooling confirms Pb²⁺.",
      "To the second part add K₂CrO₄ solution; a yellow ppt of PbCrO₄, soluble in NaOH and insoluble in ammonium acetate, confirms Pb²⁺.",
      "To the third part add a few drops of alcohol and dilute H₂SO₄; a white ppt of PbSO₄, soluble in ammonium acetate, confirms Pb²⁺.",
    ],
    viva: [
      { q: "Why is dilute HCl the group reagent for Group I?", a: "Only Pb²⁺ (and Ag⁺, Hg₂²⁺) have chlorides with low enough solubility products to precipitate; other chlorides are soluble." },
      { q: "Why is lead also found in Group II?", a: "PbCl₂ is fairly soluble, so some Pb²⁺ stays in solution and precipitates as black PbS with H₂S." },
      { q: "Why is conc. HCl not used?", a: "Excess chloride dissolves PbCl₂ as the complex [PbCl₄]²⁻." },
      { q: "How do you separate PbCl₂ from other Group I chlorides?", a: "PbCl₂ dissolves in hot water; AgCl and Hg₂Cl₂ do not." },
      { q: "What are golden spangles?", a: "Shining yellow crystals of PbI₂ formed on cooling a hot solution." },
    ],
    mistakes: [
      "Adding conc. HCl, which dissolves the PbCl₂ ppt.",
      "Using hot original solution, in which PbCl₂ does not precipitate.",
      "Concluding Pb²⁺ is absent when Group I is negative, without checking for black PbS in Group II.",
    ],
  },
  {
    slug: "2",
    name: "Group II",
    ions: ["Pb²⁺", "Cu²⁺", "As³⁺"],
    reagent: "H₂S gas",
    condition: "H₂S gas passed through the solution acidified with dilute HCl",
    precipitates: [
      { formula: "Pb²⁺", precipitate: "Black ppt of PbS" },
      { formula: "Cu²⁺", precipitate: "Black ppt of CuS" },
      { formula: "As³⁺", precipitate: "Yellow ppt of As₂S₃" },
    ],
    quickAnswer: {
      q: "What is the group reagent for Group II cations?",
      a: "The Group II reagent is H₂S gas in the presence of dilute HCl. It precipitates Pb²⁺ and Cu²⁺ as black PbS and CuS and As³⁺ as yellow As₂S₃, while the Group IV sulphides stay in solution.",
    },
    summary:
      "Group II cations are precipitated as sulphides from acidic solution. It is done on the filtrate of Group I, or on the original solution with dilute HCl if Group I is absent. In the NCERT scheme the ions are Pb²⁺ and Cu²⁺ (Group IIA, copper group) and As³⁺ (Group IIB, arsenic group).",
    principle:
      "H₂S is a weak acid: H₂S ⇌ 2H⁺ + S²⁻. Dilute HCl supplies H⁺, the common ion, which pushes this equilibrium to the left and keeps [S²⁻] very low. Only sulphides with extremely low solubility products, such as CuS (Ksp of the order of 10⁻³⁶) and As₂S₃, have their ionic product exceeded at this low [S²⁻] and precipitate. The Group IV sulphides ZnS, NiS, CoS and MnS have much larger Ksp values, so their ionic products stay below Ksp and they remain in solution.",
    procedure: [
      "If Group I is absent, add excess of water to the same test tube (original solution with dilute HCl), or take the filtrate of Group I, and warm it.",
      "Pass H₂S gas for 1-2 minutes and shake.",
      "A black ppt indicates Pb²⁺ or Cu²⁺; a yellow ppt indicates As³⁺. Add yellow ammonium sulphide: an insoluble ppt is Group IIA, a soluble one is Group IIB.",
      "For Pb²⁺: boil the black ppt with dilute HNO₃ and add a few drops of alcohol and dilute H₂SO₄; a white ppt of PbSO₄ shows Pb²⁺ (dissolve it in ammonium acetate, acidify with acetic acid and test with K₂CrO₄ and KI: yellow ppts).",
      "For Cu²⁺: if no white ppt forms, add NH₄OH in excess; a deep blue solution confirms Cu²⁺.",
      "Acidify the blue solution with acetic acid and add K₄[Fe(CN)₆]; a chocolate-brown ppt of Cu₂[Fe(CN)₆] confirms Cu²⁺.",
      "For As³⁺: acidify the yellow ammonium sulphide solution with dilute HCl; a yellow ppt forms. Heat it with conc. HNO₃ and add ammonium molybdate; a canary yellow ppt confirms arsenic.",
      "For Group III, NCERT takes a fresh portion of the original solution. If you use the Group II filtrate instead, boil off H₂S first.",
    ],
    viva: [
      { q: "Why is H₂S passed in acidic medium in Group II?", a: "H⁺ from HCl suppresses ionisation of H₂S (common-ion effect), so [S²⁻] is low and only the very insoluble Group II sulphides precipitate." },
      { q: "Why do Group IV sulphides not precipitate in Group II?", a: "Their solubility products are higher and are not exceeded at the low [S²⁻] in acid solution." },
      { q: "What is the colour of CuS and As₂S₃?", a: "CuS is black and As₂S₃ is yellow." },
      { q: "Why is the solution turned deep blue by excess NH₄OH?", a: "Cu²⁺ forms the tetraamminecopper(II) complex, [Cu(NH₃)₄]²⁺." },
      { q: "How are Group IIA and IIB separated?", a: "Group IIB sulphides (As₂S₃) dissolve in yellow ammonium sulphide; Group IIA sulphides (CuS) do not." },
      { q: "Why is H₂S boiled off before Group III?", a: "Left in the solution, it would precipitate Group IV sulphides once NH₄OH is added in Group III." },
    ],
    mistakes: [
      "Adding too much HCl, which lowers [S²⁻] so much that some Group II sulphides do not precipitate.",
      "Adding too little HCl, so ZnS and other Group IV sulphides precipitate early.",
      "Forgetting to boil off H₂S when the Group II filtrate is used for Group III.",
    ],
  },
  {
    slug: "3",
    name: "Group III",
    ions: ["Al³⁺", "Fe³⁺"],
    reagent: "NH₄OH in the presence of NH₄Cl",
    condition: "Original solution heated with 2-3 drops of conc. HNO₃ and cooled; then solid NH₄Cl and NH₄OH in excess till it smells of ammonia",
    precipitates: [
      { formula: "Al³⁺", precipitate: "White gelatinous ppt of Al(OH)₃" },
      { formula: "Fe³⁺", precipitate: "Reddish-brown ppt of Fe(OH)₃" },
    ],
    quickAnswer: {
      q: "What is the group reagent for Group III cations?",
      a: "The Group III reagent is NH₄OH in the presence of NH₄Cl. It precipitates Al³⁺ as white gelatinous Al(OH)₃ and Fe³⁺ as reddish-brown Fe(OH)₃.",
    },
    summary:
      "Group III cations are precipitated as hydroxides from a buffered ammoniacal solution. In the NCERT scheme, when Group II is absent, a fresh portion of the original solution is heated with a few drops of conc. HNO₃, cooled, and then treated with solid NH₄Cl and excess NH₄OH. (If the Group II filtrate is used instead, H₂S must be boiled off first.) The ions are Al³⁺ and Fe³⁺.",
    principle:
      "NH₄OH is a weak base: NH₄OH ⇌ NH₄⁺ + OH⁻. NH₄Cl supplies NH₄⁺, the common ion, which suppresses this ionisation and keeps [OH⁻] low. Only hydroxides with very low solubility products, Fe(OH)₃ and Al(OH)₃, have their ionic products exceeded and precipitate. The hydroxides of Group IV metals and of Mg²⁺ have higher Ksp values and stay in solution. Conc. HNO₃ is added first to oxidise Fe²⁺ to Fe³⁺, because Fe(OH)₂ is much more soluble than Fe(OH)₃ and would not precipitate completely.",
    procedure: [
      "Take the original solution (Group II being absent). If you use the Group II filtrate instead, boil it first to remove H₂S.",
      "Add 2-3 drops of conc. HNO₃ and heat for a few minutes to oxidise Fe²⁺ to Fe³⁺, then cool.",
      "Add a small amount of solid NH₄Cl, then NH₄OH in excess till it smells of ammonia, and shake.",
      "A white gelatinous ppt indicates Al³⁺; a brown (reddish-brown) ppt indicates Fe³⁺.",
      "For Al³⁺: dissolve the ppt in dilute HCl and divide into two parts; NaOH gives a white gelatinous ppt soluble in excess, and blue litmus followed by NH₄OH dropwise gives a blue floating mass in a colourless solution (lake test).",
      "For Fe³⁺: dissolve the ppt in dilute HCl and divide into two parts; K₄[Fe(CN)₆] gives a blue ppt or colouration (Prussian blue, Fe₄[Fe(CN)₆]₃) and KSCN gives a blood-red colour.",
    ],
    viva: [
      { q: "Why is NH₄Cl added before NH₄OH in Group III?", a: "NH₄⁺ from NH₄Cl suppresses ionisation of NH₄OH (common-ion effect), lowering [OH⁻] so that only Group III hydroxides precipitate." },
      { q: "What would happen without NH₄Cl?", a: "[OH⁻] would be higher, and Zn(OH)₂, Mn(OH)₂ and Mg(OH)₂ could also precipitate." },
      { q: "Why is conc. HNO₃ added before Group III?", a: "To oxidise Fe²⁺ to Fe³⁺, because Fe(OH)₃ has a much lower Ksp than Fe(OH)₂ and precipitates completely." },
      { q: "Why is H₂S removed before Group III?", a: "In ammoniacal solution it would precipitate Group IV cations as sulphides. NCERT avoids this by taking a fresh portion of the original solution for Group III." },
      { q: "Can NaOH replace NH₄OH in Group III?", a: "No. NaOH is a strong base; it would precipitate other hydroxides and dissolve Al(OH)₃ as aluminate." },
      { q: "What is the colour of Fe(OH)₃?", a: "Reddish brown." },
    ],
    mistakes: [
      "Adding NH₄OH before NH₄Cl, so Group IV and Mg²⁺ hydroxides come down with Group III.",
      "Skipping conc. HNO₃, so iron is missed or wrongly appears in Group IV.",
      "Using the Group II filtrate without boiling off H₂S, so a black or white sulphide appears in Group III.",
    ],
  },
  {
    slug: "4",
    name: "Group IV",
    ions: ["Zn²⁺", "Ni²⁺", "Co²⁺", "Mn²⁺"],
    reagent: "H₂S gas",
    condition: "H₂S gas passed for a few minutes through the ammoniacal solution (NH₄Cl + NH₄OH) of Group III",
    precipitates: [
      { formula: "Zn²⁺", precipitate: "White ppt of ZnS" },
      { formula: "Ni²⁺", precipitate: "Black ppt of NiS" },
      { formula: "Co²⁺", precipitate: "Black ppt of CoS" },
      { formula: "Mn²⁺", precipitate: "Buff (flesh-coloured) ppt of MnS" },
    ],
    quickAnswer: {
      q: "What is the group reagent for Group IV cations?",
      a: "The Group IV reagent is H₂S gas in ammoniacal medium (NH₄Cl + NH₄OH). It precipitates ZnS (white), MnS (flesh-coloured, buff), NiS (black) and CoS (black).",
    },
    summary:
      "Group IV cations are precipitated as sulphides from alkaline solution. It is done on the solution of Group III, which already contains NH₄Cl and NH₄OH. In the school scheme the ions are Zn²⁺, Ni²⁺, Co²⁺ and Mn²⁺.",
    principle:
      "In ammoniacal solution OH⁻ removes the H⁺ produced by H₂S (H⁺ + OH⁻ → H₂O), so the ionisation H₂S ⇌ 2H⁺ + S²⁻ moves to the right and [S²⁻] becomes high. The ionic products of ZnS, NiS, CoS and MnS, whose solubility products are much larger than those of Group II sulphides, are now exceeded and they precipitate. This is why Group IV needs ammoniacal H₂S while Group II needs acidic H₂S. Group V and VI cations stay in solution because their sulphides are soluble, and NH₄Cl keeps [OH⁻] too low for Mg(OH)₂ to form.",
    procedure: [
      "Take the ammoniacal solution of Group III (Group III being absent) and pass H₂S gas through it for a few minutes.",
      "Note the colour of the ppt: white ZnS, flesh-coloured MnS, black NiS or CoS.",
      "For Zn²⁺: dissolve ZnS in dilute HCl by boiling and divide into two parts; NaOH gives a white ppt soluble in excess, and K₄[Fe(CN)₆] after neutralising with NH₄OH gives a bluish-white ppt of Zn₂[Fe(CN)₆].",
      "For Mn²⁺: dissolve MnS in dilute HCl by boiling and add NaOH in excess; a white ppt forms that turns brown on keeping.",
      "For Ni²⁺ or Co²⁺: the black ppt does not dissolve in dilute HCl; dissolve it in aqua regia, heat to dryness and cool, then dissolve the residue in water and divide into two parts.",
      "Ni²⁺: add NH₄OH till alkaline and a few drops of DMG; a bright red ppt confirms nickel.",
      "Co²⁺: neutralise with NH₄OH, acidify with dilute acetic acid and add solid KNO₂; a yellow ppt of K₃[Co(NO₂)₆] confirms cobalt.",
    ],
    viva: [
      { q: "Why is H₂S passed in ammoniacal medium in Group IV?", a: "OH⁻ removes H⁺, so H₂S ionises more and [S²⁻] becomes high enough to exceed the higher Ksp of Group IV sulphides." },
      { q: "Which Group IV sulphide is white?", a: "Zinc sulphide, ZnS." },
      { q: "What is the colour of MnS?", a: "Flesh coloured (buff)." },
      { q: "Why are NiS and CoS dissolved in aqua regia?", a: "Once precipitated they do not dissolve in dilute HCl, so a strong oxidising mixture is needed." },
      { q: "What is the confirmatory test for Ni²⁺?", a: "Dimethylglyoxime in ammoniacal solution gives a bright red ppt." },
      { q: "Why do Group V cations not precipitate in Group IV?", a: "Their sulphides are soluble in water." },
    ],
    mistakes: [
      "Forgetting that the Group IV solution must be ammoniacal before H₂S is passed.",
      "Trying to dissolve a black Group IV ppt in dilute HCl and calling it Mn or Zn when it does not dissolve.",
      "Using the Group IV filtrate for Group V without boiling off H₂S; NCERT takes a fresh portion of the original solution for Group V.",
    ],
  },
  {
    slug: "5",
    name: "Group V",
    ions: ["Ba²⁺", "Sr²⁺", "Ca²⁺"],
    reagent: "Ammonium carbonate, (NH₄)₂CO₃",
    condition: "Original solution + small amount of solid NH₄Cl + excess NH₄OH, followed by solid (NH₄)₂CO₃",
    precipitates: [
      { formula: "Ba²⁺", precipitate: "White ppt of BaCO₃" },
      { formula: "Sr²⁺", precipitate: "White ppt of SrCO₃" },
      { formula: "Ca²⁺", precipitate: "White ppt of CaCO₃" },
    ],
    quickAnswer: {
      q: "What is the group reagent for Group V cations?",
      a: "The Group V reagent is ammonium carbonate in the presence of NH₄Cl and NH₄OH. It precipitates Ba²⁺, Sr²⁺ and Ca²⁺ as white carbonates, while Mg²⁺ stays in solution.",
    },
    summary:
      "Group V cations (alkaline earth metals) are precipitated as carbonates. In the NCERT scheme, when Group IV is absent, a fresh portion of the original solution is used. The white ppt is dissolved by boiling with dilute acetic acid and the metal is identified, in the order Ba²⁺, Sr²⁺, Ca²⁺, with K₂CrO₄, (NH₄)₂SO₄, (NH₄)₂C₂O₄ and the flame test.",
    principle:
      "BaCO₃, SrCO₃ and CaCO₃ have low solubility products, while MgCO₃ is considerably more soluble. NH₄Cl supplies NH₄⁺, which suppresses the ionisation of ammonium carbonate (common-ion effect) and so lowers [CO₃²⁻]. At this reduced [CO₃²⁻] the ionic products of the Group V carbonates still exceed their Ksp, but that of MgCO₃ does not, so Mg²⁺ passes on to Group VI. NH₄OH keeps the solution alkaline so that carbonate is not converted to hydrogencarbonate, and NH₄Cl also prevents Mg(OH)₂ from precipitating.",
    procedure: [
      "Take the original solution (Group IV being absent). If you use the Group IV filtrate instead, boil off H₂S and concentrate it.",
      "Add a small amount of solid NH₄Cl and an excess of NH₄OH, then solid (NH₄)₂CO₃.",
      "Dissolve the white ppt by boiling with dilute acetic acid and divide the solution into three parts. Keep a little ppt for the flame test.",
      "Add K₂CrO₄ to the first part; a yellow ppt of BaCrO₄ shows Ba²⁺.",
      "If Ba²⁺ is absent, add (NH₄)₂SO₄ to the second part, heat, scratch the sides with a glass rod and cool; a white ppt of SrSO₄ shows Sr²⁺.",
      "If Ba²⁺ and Sr²⁺ are absent, add (NH₄)₂C₂O₄ to the third part and shake well; a white ppt of calcium oxalate shows Ca²⁺.",
      "Confirm with a flame test on the kept ppt: grassy (apple) green for Ba²⁺, crimson red for Sr²⁺, brick red for Ca²⁺ (greenish-yellow through blue glass).",
    ],
    viva: [
      { q: "Why is NH₄Cl added with (NH₄)₂CO₃ in Group V?", a: "NH₄⁺ suppresses ionisation of ammonium carbonate, lowering [CO₃²⁻] so that MgCO₃ does not precipitate while Ba, Sr and Ca carbonates do." },
      { q: "Why is NH₄OH added in Group V?", a: "To keep the solution alkaline so that carbonate ions are not converted to hydrogencarbonate." },
      { q: "Why is the Group V ppt dissolved in acetic acid?", a: "Acetic acid dissolves the carbonates, and BaCrO₄ precipitates in acetic acid but dissolves in mineral acids." },
      { q: "Why must the solution not be boiled after adding (NH₄)₂CO₃?", a: "Ammonium carbonate decomposes on boiling into NH₃ and CO₂." },
      { q: "What is the flame colour of strontium?", a: "Crimson red." },
      { q: "Why are Ba²⁺ and Sr²⁺ removed before the calcium oxalate test?", a: "Barium and strontium oxalates are also white and would give a false positive." },
    ],
    mistakes: [
      "Omitting NH₄Cl, so Mg²⁺ partly precipitates in Group V.",
      "Dissolving the carbonate ppt in HCl and then expecting BaCrO₄ to precipitate.",
      "Boiling after adding (NH₄)₂CO₃, which decomposes the reagent.",
    ],
  },
  {
    slug: "6",
    name: "Group VI",
    ions: ["Mg²⁺"],
    reagent: "Disodium hydrogen phosphate, Na₂HPO₄",
    condition: "Original solution made ammoniacal with NH₄OH, then Na₂HPO₄; warm and scratch the inner walls of the tube",
    precipitates: [
      { formula: "Mg²⁺", precipitate: "White crystalline ppt of Mg(NH₄)PO₄" },
    ],
    quickAnswer: {
      q: "What is the group reagent for Group VI cations?",
      a: "Group VI (Mg²⁺) is tested with disodium hydrogen phosphate, Na₂HPO₄, in ammoniacal solution after Groups I to V are absent. Scratching the walls of the tube gives a white crystalline ppt of magnesium ammonium phosphate, Mg(NH₄)PO₄.",
    },
    summary:
      "Group VI is the last group and contains Mg²⁺. In the NCERT scheme it is tested on the original solution when all earlier groups are negative (or on the filtrate of Group V). The ppt forms slowly, so the solution is warmed and the tube is scratched.",
    principle:
      "Magnesium passes through every earlier group. MgCl₂ and MgS are soluble, Mg(OH)₂ does not precipitate in Group III because NH₄Cl keeps [OH⁻] below the level needed to exceed its Ksp, and MgCO₃ does not precipitate in Group V because NH₄Cl lowers [CO₃²⁻]. Na₂HPO₄ also precipitates Ba²⁺, Sr²⁺ and Ca²⁺ as white phosphates, so it can only be used once Group V has been removed, which is why Mg²⁺ is tested last.",
    procedure: [
      "Take the original solution (Groups I to V being absent), or the filtrate of Group V.",
      "Add NH₄OH (with a little NH₄Cl) to make the solution ammoniacal.",
      "Add disodium hydrogen phosphate solution.",
      "Warm the solution and scratch the inner walls of the test tube with a glass rod.",
      "A white crystalline ppt of Mg(NH₄)PO₄ confirms Mg²⁺.",
      "Optionally, add Magneson I to the alkaline solution; a blue ppt (blue lake) confirms Mg²⁺.",
    ],
    viva: [
      { q: "Why is Mg²⁺ tested last?", a: "It is not precipitated by any earlier group reagent, and Na₂HPO₄ would also precipitate Group V cations if they were present." },
      { q: "Why does Mg(OH)₂ not precipitate in Group III?", a: "NH₄Cl suppresses ionisation of NH₄OH, so [OH⁻] is too low to exceed the Ksp of Mg(OH)₂." },
      { q: "Why does MgCO₃ not precipitate in Group V?", a: "NH₄Cl lowers [CO₃²⁻], and MgCO₃ has a higher Ksp than the Group V carbonates." },
      { q: "What is the white crystalline ppt?", a: "Magnesium ammonium phosphate, Mg(NH₄)PO₄." },
      { q: "Why are the walls of the tube scratched?", a: "To give rough sites on which crystals of the supersaturated ppt can start forming." },
    ],
    mistakes: [
      "Adding Na₂HPO₄ before Group V is fully removed, so a calcium or barium phosphate is taken for Mg²⁺.",
      "Not waiting or scratching, and recording Mg²⁺ as absent too early.",
      "Writing the ppt as Mg₃(PO₄)₂ instead of Mg(NH₄)PO₄.",
    ],
  },
];
