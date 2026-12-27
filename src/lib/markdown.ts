import {
  getAllSalts,
  getFeaturedSaltPages,
  getIonByFormula,
  getRelatedSaltPages,
  SaltSummary,
} from "@/data/salts";
import { getFeaturedSalt } from "@/data/featured";
import { getWriteup } from "@/data/writeups";
import {
  GROUPS_CONTENT,
  GROUP_NAMES,
  IDENTIFY_CONTENT,
  IONS_CONTENT,
  TESTS_CONTENT,
  groupBySlug,
  identifyBySlug,
  ionByFormula,
  ionBySlug,
  saltsWithIon,
  testBySlug,
  testLinks,
} from "@/data/content";
import {
  CHART_ANIONS,
  CHART_CATIONS,
  CHART_FLAME,
  CHART_PRELIM,
} from "@/data/chart";
import { VIVA_QUESTIONS } from "@/data/viva";
import {
  GUIDE_ANIONS,
  GUIDE_FAQS,
  GUIDE_GROUPS,
  GUIDE_STEPS,
} from "@/data/guide";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import {
  getSaltColour,
  getSaltOdour,
  getSaltPrelims,
  getSaltSolubility,
} from "@/utils/prelims";
import { isUnlistedSaltId } from "@/utils/listing";
import type { Test } from "@/types/ions";
import type { GroupContent, IdentifyContent, IonContent, NamedTest } from "@/types/content";

export const SITE_URL = "https://saltanalysis.com";

export interface MarkdownDocument {
  title: string;
  canonicalUrl: string;
  markdown: string;
}

const safeDecodeURIComponent = (value: string): string | null => {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
};

export const normalizeSaltPathId = (segment: string): string | null => {
  const value = safeDecodeURIComponent(segment);
  if (value === null) return null;
  return value
    .replace(/[⁺⁻¹²³]/g, "")
    .replace(/[₀-₉]/g, (d) => `_${d.charCodeAt(0) - 0x2080}`)
    .toLowerCase();
};

const mdCell = (value: string): string =>
  value.replace(/\r?\n+/g, " ").replace(/\|/g, "\\|").trim();

const mdTable = (headers: string[], rows: string[][]): string => {
  const head = `| ${headers.map(mdCell).join(" | ")} |`;
  const sep = `| ${headers.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${row.map(mdCell).join(" | ")} |`).join("\n");
  return [head, sep, body].filter(Boolean).join("\n");
};

const renderTestTable = (tests: Test[]): string =>
  mdTable(
    ["Experiment", "Observation", "Inference"],
    tests.map((t) => {
      const exp = t.confirmatory && t.name ? `**${t.name} (Confirmatory):** ${t.experiment}` : t.experiment;
      return [exp, t.observation, t.inference];
    })
  );

const ANION_CLASS_LABEL: Record<string, string> = {
  "dilute-acid": "Dilute H₂SO₄ test (preliminary)",
  "conc-acid": "Conc. H₂SO₄ test (preliminary)",
  independent: "Independent test on the extract",
  extra: "Outside the school scheme",
};

const renderHomeMarkdown = (): MarkdownDocument => {
  const featured = getFeaturedSaltPages();
  const lines: string[] = [
    "# Salt Analysis (Class 11 & 12 CBSE / ISC Qualitative Analysis)",
    "",
    `Canonical URL: ${SITE_URL}/`,
    "",
    "> Qualitative inorganic salt analysis tables, confirmatory tests, ionic equations, flowcharts, viva questions, and an unknown-salt exam simulator following the NCERT Class 11–12 laboratory manual.",
    "",
    "## Quick Navigation",
    "",
    `- [How to do salt analysis (full scheme)](${SITE_URL}/how-to-do-salt-analysis.md)`,
    `- [One-page salt analysis chart](${SITE_URL}/salt-analysis-chart.md) ([A4 PDF](${SITE_URL}/salt-analysis-chart.pdf))`,
    `- [Exam Mode simulator](${SITE_URL}/exam.md)`,
    `- [Create a salt (Lab)](${SITE_URL}/lab.md)`,
    `- [40 Viva questions](${SITE_URL}/viva.md)`,
    `- [15-question Quiz](${SITE_URL}/quiz.md)`,
    `- [Tests by ion (31 ions)](${SITE_URL}/ion.md)`,
    `- [Named tests (22 tests)](${SITE_URL}/test.md)`,
    `- [Cation groups (Groups 0–VI)](${SITE_URL}/group.md)`,
    `- [Identify by colour or smell](${SITE_URL}/identify.md)`,
    "",
    "## Common Exam Salts",
    "",
    ...featured.map(
      (s) =>
        `- [${s.name} (${s.formula})](${SITE_URL}/salt/${encodeURI(s.id)}/analysis.md): ${getSaltColour(s.cation, s.anion)}, ${getSaltOdour(s.cation, s.anion).toLowerCase()}`
    ),
    "",
  ];
  return {
    title: "CBSE Class 12 Salt Analysis | Practical Writeups",
    canonicalUrl: `${SITE_URL}/`,
    markdown: lines.join("\n"),
  };
};

const renderGuideMarkdown = (): MarkdownDocument => {
  const featured = getFeaturedSaltPages();
  const lines: string[] = [
    "# How to Do Salt Analysis (Class 12 CBSE & ISC Scheme)",
    "",
    `Canonical URL: ${SITE_URL}/how-to-do-salt-analysis`,
    "",
    "> Find the acidic radical (anion) and basic radical (cation) using systematic qualitative analysis tests, then record Experiment, Observation, and Inference.",
    "",
    "## Order of Tests",
    "",
    ...GUIDE_STEPS.map((step, idx) => `${idx + 1}. **${step.name}:** ${step.text}`),
    "",
    "## Anion Tests",
    "",
    mdTable(["Step", "Ions", "What you see"], GUIDE_ANIONS),
    "",
    "## Cation Groups (0 to VI)",
    "",
    mdTable(["Group", "Ions", "Reagent / Note"], GUIDE_GROUPS),
    "",
    "## Common Exam Salts",
    "",
    ...featured.map(
      (s) => `- [${s.name} (${s.formula})](${SITE_URL}/salt/${encodeURI(s.id)}/analysis.md)`
    ),
    "",
    "## Frequently Asked Questions",
    "",
    ...GUIDE_FAQS.flatMap((faq) => [`### ${faq.q}`, "", faq.a, ""]),
  ];
  return {
    title: "How to Do Salt Analysis | Class 12 CBSE Practical",
    canonicalUrl: `${SITE_URL}/how-to-do-salt-analysis`,
    markdown: lines.join("\n"),
  };
};

const renderVivaMarkdown = (): MarkdownDocument => {
  const lines: string[] = [
    "# Salt Analysis Viva Questions (Class 12 CBSE Practical)",
    "",
    `Canonical URL: ${SITE_URL}/viva`,
    "",
    "> 40 frequently asked Class 12 qualitative salt analysis viva questions with exact NCERT-aligned answers.",
    "",
    ...VIVA_QUESTIONS.flatMap((item, i) => [
      `## ${i + 1}. ${item.q}`,
      "",
      item.a,
      "",
    ]),
  ];
  return {
    title: "Salt Analysis Viva Questions | Class 12 CBSE Practical",
    canonicalUrl: `${SITE_URL}/viva`,
    markdown: lines.join("\n"),
  };
};

const renderQuizMarkdown = (): MarkdownDocument => {
  const lines: string[] = [
    "# Unknown Salt Quiz (Class 12 Salt Analysis)",
    "",
    `Canonical URL: ${SITE_URL}/quiz`,
    "",
    "> 15 practice questions on salt colours, cation groups, and confirmatory tests.",
    "",
    ...QUIZ_QUESTIONS.flatMap((item, i) => [
      `## ${i + 1}. ${item.q}`,
      "",
      ...item.options.map((opt, idx) => `- ${String.fromCharCode(65 + idx)}. ${opt}`),
      "",
      `**Answer:** ${String.fromCharCode(65 + item.answer)}. ${item.options[item.answer]}`,
      "",
    ]),
  ];
  return {
    title: "Unknown Salt Quiz | Class 12 Salt Analysis",
    canonicalUrl: `${SITE_URL}/quiz`,
    markdown: lines.join("\n"),
  };
};

const renderLabMarkdown = (): MarkdownDocument => {
  const salts = getAllSalts();
  const cations = Array.from(new Map(salts.map((s) => [s.cation.formula, s.cation])).values());
  const anions = Array.from(new Map(salts.map((s) => [s.anion.formula, s.anion])).values());
  const lines: string[] = [
    "# Create a Salt and View Its Analysis (Virtual Salt Analysis Lab)",
    "",
    `Canonical URL: ${SITE_URL}/lab`,
    "",
    "> Combine any of 17 cations and 14 anions—or search by common salt name—to generate the exact chemical formula and view the complete qualitative analysis table, equations, flowchart, and viva.",
    "",
    "## Available Cations (Basic Radicals)",
    "",
    ...cations.map((c) => {
      const content = ionByFormula(c.formula);
      return content
        ? `- [${c.formula} (${c.name})](${SITE_URL}/ion/${content.slug}.md) — ${c.category}`
        : `- ${c.formula} (${c.name}) — ${c.category}`;
    }),
    "",
    "## Available Anions (Acidic Radicals)",
    "",
    ...anions.map((a) => {
      const content = ionByFormula(a.formula);
      return content
        ? `- [${a.formula} (${a.name})](${SITE_URL}/ion/${content.slug}.md) — ${a.category}`
        : `- ${a.formula} (${a.name}) — ${a.category}`;
    }),
    "",
    "## Related Tools",
    "",
    `- [Exam Mode (unknown-salt simulator)](${SITE_URL}/exam.md)`,
    `- [One-page salt analysis chart](${SITE_URL}/salt-analysis-chart.md)`,
    `- [How to do salt analysis](${SITE_URL}/how-to-do-salt-analysis.md)`,
    "",
  ];
  return {
    title: "Create a Salt and View Its Analysis | Salt Analysis",
    canonicalUrl: `${SITE_URL}/lab`,
    markdown: lines.join("\n"),
  };
};

const renderExamMarkdown = (): MarkdownDocument => {
  const featured = getFeaturedSaltPages();
  const lines: string[] = [
    "# Exam Mode: Unknown Salt Practical Simulator",
    "",
    `Canonical URL: ${SITE_URL}/exam`,
    "",
    `> Practise the Class 12 CBSE and ISC salt analysis practical on ${featured.length} common exam salts. Run preliminary, anion, and cation group tests in order and identify the unknown salt.`,
    "",
    "## Rules of the Practical Scheme",
    "",
    "1. Run preliminary physical examination and dry/flame tests first.",
    "2. Test the anion using dilute H₂SO₄, conc. H₂SO₄, and independent reagents.",
    "3. Test Group 0 (NH₄⁺) on the original salt; stop cations if positive.",
    "4. Proceed sequentially through Cation Groups I to VI and stop at the first positive group.",
    "",
    "## Exam Salt Pool (24 Featured Salts)",
    "",
    ...featured.map(
      (s) =>
        `- [${s.name} (${s.formula})](${SITE_URL}/salt/${encodeURI(s.id)}/analysis.md): ${getSaltColour(s.cation, s.anion)}, ${getSaltOdour(s.cation, s.anion).toLowerCase()}, ${getSaltSolubility(s.cation, s.anion).toLowerCase()}`
    ),
    "",
  ];
  return {
    title: "Exam Mode: Unknown Salt Practical Simulator | Salt Analysis",
    canonicalUrl: `${SITE_URL}/exam`,
    markdown: lines.join("\n"),
  };
};

const renderChartMarkdown = (): MarkdownDocument => {
  const lines: string[] = [
    "# Salt Analysis Chart (One-Page Class 11–12 CBSE & ISC Reference)",
    "",
    `Canonical URL: ${SITE_URL}/salt-analysis-chart`,
    `Download PDF: ${SITE_URL}/salt-analysis-chart.pdf`,
    `Download PNG: ${SITE_URL}/salt-analysis-chart.png`,
    "",
    "> Complete Class 12 qualitative analysis scheme on one page: physical clues, flame test colours, anion tests, and cation groups 0 to VI.",
    "",
    "## 1. Physical Examination",
    "",
    mdTable(["Clue", "Likely Ion"], CHART_PRELIM),
    "",
    "## 2. Flame Test",
    "",
    mdTable(["Flame Colour", "Ion"], CHART_FLAME),
    "",
    "## 3. Anion (Acidic Radical)",
    "",
    mdTable(["Test Stage", "Ion", "Observation", "Confirmatory Test"], CHART_ANIONS),
    "",
    "## 4. Cation (Basic Radical): Run Groups in Order, Stop at First Precipitate",
    "",
    mdTable(["Group", "Group Reagent", "Ions", "Precipitate", "Confirmatory Test"], CHART_CATIONS),
    "",
  ];
  return {
    title: "Salt Analysis Chart PDF (Class 12) | One-Page Printable Chart",
    canonicalUrl: `${SITE_URL}/salt-analysis-chart`,
    markdown: lines.join("\n"),
  };
};

const renderIonHubMarkdown = (): MarkdownDocument => {
  const cations = IONS_CONTENT.filter((i) => i.kind === "cation");
  const anions = IONS_CONTENT.filter((i) => i.kind === "anion");
  const lines: string[] = [
    "# Tests for Every Cation and Anion (Class 12 Salt Analysis)",
    "",
    `Canonical URL: ${SITE_URL}/ion`,
    "",
    "> Confirmatory tests, observation tables, balanced ionic equations, and viva questions for all 17 cations and 14 anions.",
    "",
    "## Cations (Basic Radicals)",
    "",
    ...cations.map(
      (i) => `- [${i.formula} ${i.name}](${SITE_URL}/ion/${i.slug}.md): ${i.quickAnswer.a}`
    ),
    "",
    "## Anions (Acidic Radicals)",
    "",
    ...anions.map(
      (i) => `- [${i.formula} ${i.name}](${SITE_URL}/ion/${i.slug}.md): ${i.quickAnswer.a}`
    ),
    "",
  ];
  return {
    title: "Tests for Every Cation and Anion | Confirmatory Tests, Class 12 Salt Analysis",
    canonicalUrl: `${SITE_URL}/ion`,
    markdown: lines.join("\n"),
  };
};

const renderIonBody = (ion: IonContent, includeLinks: boolean): string[] => {
  const kindLabel = ion.kind === "cation" ? "Cation (basic radical)" : "Anion (acidic radical)";
  const placement =
    ion.kind === "cation"
      ? ion.group
        ? GROUP_NAMES[ion.group]
        : "No group: tested directly"
      : ANION_CLASS_LABEL[ion.anionClass ?? "extra"];
  const tests = getIonByFormula(ion.formula)?.tests ?? [];
  const usedTests = testLinks(ion.tests);
  const salts = saltsWithIon(ion.formula);

  const lines: string[] = [
    `**Type:** ${kindLabel}  `,
    `**${ion.kind === "cation" ? "Group" : "Detected by"}:** ${placement}  `,
    `**NCERT practical list:** ${ion.inSyllabus ? "In the NCERT ion list" : "Not in the NCERT list"}`,
    "",
    `> **${ion.quickAnswer.q}** ${ion.quickAnswer.a}`,
    "",
    ion.summary,
    "",
    `## How to Spot ${ion.formula}`,
    "",
    ...ion.clues.map((c) => `- ${c}`),
    "",
  ];

  if (tests.length > 0) {
    lines.push(`## Tests for ${ion.formula}`, "", renderTestTable(tests), "");
  }
  if (ion.equations.length > 0) {
    lines.push("## Equations", "", ...ion.equations.map((eq) => `- \`${eq}\``), "");
  }
  if (includeLinks && usedTests.length > 0) {
    lines.push(
      "## Named Tests Used",
      "",
      ...usedTests.map((t) => `- [${t.label}](${SITE_URL}${t.href}.md)`),
      ""
    );
  }
  if (includeLinks && salts.length > 0) {
    lines.push(
      `## Salts with ${ion.formula}`,
      "",
      ...salts.map(
        (s) => `- [${s.name} (${s.formula})](${SITE_URL}/salt/${encodeURI(s.id)}/analysis.md)`
      ),
      ""
    );
  }
  if (ion.mistakes.length > 0) {
    lines.push("## Common Mistakes", "", ...ion.mistakes.map((m) => `- ${m}`), "");
  }
  if (ion.viva.length > 0) {
    lines.push(
      `## Viva Questions on ${ion.formula}`,
      "",
      ...ion.viva.flatMap((v) => [`- **${v.q}** ${v.a}`]),
      ""
    );
  }
  return lines;
};

const renderIonMarkdown = (ion: IonContent): MarkdownDocument => {
  const title = `Test for ${ion.name} (${ion.formula}): Confirmatory Test | Salt Analysis`;
  const lines = [
    `# Test for ${ion.name} (${ion.formula})`,
    "",
    `Canonical URL: ${SITE_URL}/ion/${ion.slug}`,
    "",
    ...renderIonBody(ion, true),
  ];
  return {
    title,
    canonicalUrl: `${SITE_URL}/ion/${ion.slug}`,
    markdown: lines.join("\n"),
  };
};

const renderTestHubMarkdown = (): MarkdownDocument => {
  const lines: string[] = [
    "# Named Tests in Salt Analysis",
    "",
    `Canonical URL: ${SITE_URL}/test`,
    "",
    "> All 22 named confirmatory and preliminary tests in the Class 12 CBSE and ISC salt analysis scheme.",
    "",
    ...TESTS_CONTENT.map(
      (t) =>
        `- [${t.name}](${SITE_URL}/test/${t.slug}.md): Detects ${t.detects.join(", ")}. ${t.observation}`
    ),
    "",
  ];
  return {
    title: "Named Tests in Salt Analysis | Brown Ring, Chromyl Chloride, Nessler's and More",
    canonicalUrl: `${SITE_URL}/test`,
    markdown: lines.join("\n"),
  };
};

const renderTestBody = (test: NamedTest, includeLinks: boolean): string[] => {
  const lines: string[] = [
    `**Detects:** ${test.detects.join(", ")}  `,
    `**Also known as:** ${test.aka.join(", ")}  `,
    `**Positive result:** ${test.observation}`,
    "",
    `> **${test.quickAnswer.q}** ${test.quickAnswer.a}`,
    "",
    test.summary,
    "",
    "## Reagents",
    "",
    ...test.reagents.map((r) => `- ${r}`),
    "",
    "## Procedure",
    "",
    ...test.procedure.map((step, i) => `${i + 1}. ${step}`),
    "",
    "## Observation",
    "",
    test.observation,
    "",
    "## Equations",
    "",
    ...test.equations.map((eq) => `- \`${eq}\``),
    "",
    "## Why It Works",
    "",
    test.principle,
    "",
    "## Precautions",
    "",
    ...test.precautions.map((p) => `- ${p}`),
    "",
    `## Viva Questions on the ${test.name}`,
    "",
    ...test.viva.map((v) => `- **${v.q}** ${v.a}`),
    "",
  ];

  if (includeLinks) {
    const ions = test.detects
      .map((f) => ionByFormula(f))
      .filter((i): i is IonContent => Boolean(i));
    if (ions.length > 0) {
      lines.push(
        "## Ions Detected",
        "",
        ...ions.map((i) => `- [${i.formula} ${i.name}](${SITE_URL}/ion/${i.slug}.md)`),
        ""
      );
    }
  }
  return lines;
};

const renderTestMarkdown = (test: NamedTest): MarkdownDocument => {
  const detects = test.detects.join(", ");
  const title = `${test.name} for ${detects}: Procedure, Observation, Equation | Salt Analysis`;
  const lines = [
    `# ${test.name}`,
    "",
    `Canonical URL: ${SITE_URL}/test/${test.slug}`,
    "",
    ...renderTestBody(test, true),
  ];
  return {
    title,
    canonicalUrl: `${SITE_URL}/test/${test.slug}`,
    markdown: lines.join("\n"),
  };
};

const renderGroupHubMarkdown = (): MarkdownDocument => {
  const lines: string[] = [
    "# Cation Groups 0 to VI (Group Reagents in Salt Analysis)",
    "",
    `Canonical URL: ${SITE_URL}/group`,
    "",
    "> Cations are separated sequentially from Group 0 to Group VI using specific group reagents.",
    "",
    ...GROUPS_CONTENT.map(
      (g) =>
        `- [${g.name}: ${g.ions.join(", ")}](${SITE_URL}/group/${g.slug}.md): ${g.reagent}. ${g.condition}`
    ),
    "",
  ];
  return {
    title: "Cation Groups 0 to VI | Group Reagents in Salt Analysis",
    canonicalUrl: `${SITE_URL}/group`,
    markdown: lines.join("\n"),
  };
};

const renderGroupBody = (group: GroupContent, includeLinks: boolean): string[] => {
  const lines: string[] = [
    `**Cations:** ${group.ions.join(", ")}  `,
    `**Group reagent:** ${group.reagent}  `,
    `**Condition:** ${group.condition}`,
    "",
    `> **${group.quickAnswer.q}** ${group.quickAnswer.a}`,
    "",
    group.summary,
    "",
    "## Precipitates",
    "",
    mdTable(
      ["Ion", "Precipitate with Group Reagent"],
      group.precipitates.map((p) => [p.formula, p.precipitate])
    ),
    "",
    "## Principle",
    "",
    group.principle,
    "",
    "## Procedure",
    "",
    ...group.procedure.map((step, i) => `${i + 1}. ${step}`),
    "",
    "## Common Mistakes",
    "",
    ...group.mistakes.map((m) => `- ${m}`),
    "",
    `## Viva Questions on ${group.name}`,
    "",
    ...group.viva.map((v) => `- **${v.q}** ${v.a}`),
    "",
  ];

  if (includeLinks) {
    const seen = new Set<string>();
    const salts = group.ions
      .flatMap((f) => saltsWithIon(f, 8))
      .filter((s) => (seen.has(s.id) ? false : (seen.add(s.id), true)))
      .slice(0, 12);
    if (salts.length > 0) {
      lines.push(
        `## ${group.name} Salts`,
        "",
        ...salts.map(
          (s) => `- [${s.name} (${s.formula})](${SITE_URL}/salt/${encodeURI(s.id)}/analysis.md)`
        ),
        ""
      );
    }
  }
  return lines;
};

const renderGroupMarkdown = (group: GroupContent): MarkdownDocument => {
  const ionList = group.ions.join(", ");
  const title = `${group.name} Cations (${ionList}): Group Reagent and Tests | Salt Analysis`;
  const lines = [
    `# ${group.name} Cations: ${ionList}`,
    "",
    `Canonical URL: ${SITE_URL}/group/${group.slug}`,
    "",
    ...renderGroupBody(group, true),
  ];
  return {
    title,
    canonicalUrl: `${SITE_URL}/group/${group.slug}`,
    markdown: lines.join("\n"),
  };
};

const renderIdentifyHubMarkdown = (): MarkdownDocument => {
  const lines: string[] = [
    "# Identify a Salt by Colour or Smell",
    "",
    `Canonical URL: ${SITE_URL}/identify`,
    "",
    "> Use physical examination clues (colour and odour) to narrow down the cation or anion before running confirmatory tests.",
    "",
    ...IDENTIFY_CONTENT.map(
      (item) => `- [${item.title}](${SITE_URL}/identify/${item.slug}.md): ${item.quickAnswer.a}`
    ),
    "",
  ];
  return {
    title: "Identify a Salt by Colour or Smell | Salt Analysis",
    canonicalUrl: `${SITE_URL}/identify`,
    markdown: lines.join("\n"),
  };
};

const renderIdentifyBody = (item: IdentifyContent): string[] => [
  `> **${item.quickAnswer.q}** ${item.quickAnswer.a}`,
  "",
  item.summary,
  "",
  "## Likely Ions and How to Confirm",
  "",
  mdTable(
    ["Ion", "Example Salts", "Confirmatory Check"],
    item.candidates.map((c) => [c.ion, c.examples, c.check])
  ),
  "",
  "## Next Steps",
  "",
  ...item.nextSteps.map((s, i) => `${i + 1}. ${s}`),
  "",
];

const renderIdentifyMarkdown = (item: IdentifyContent): MarkdownDocument => {
  const title = `${item.quickAnswer.q} | Salt Analysis`;
  const lines = [
    `# ${item.quickAnswer.q}`,
    "",
    `Canonical URL: ${SITE_URL}/identify/${item.slug}`,
    "",
    ...renderIdentifyBody(item),
  ];
  return {
    title,
    canonicalUrl: `${SITE_URL}/identify/${item.slug}`,
    markdown: lines.join("\n"),
  };
};

const renderSaltBody = (salt: SaltSummary, includeLinks: boolean): string[] => {
  const writeup = getWriteup(salt.cation.formula, salt.anion.formula);
  const prelims = getSaltPrelims(salt.cation, salt.anion);
  const unlisted = isUnlistedSaltId(salt.id);
  const cationContent = ionByFormula(salt.cation.formula);
  const anionContent = ionByFormula(salt.anion.formula);

  const lines: string[] = [];

  if (!unlisted && cationContent && anionContent) {
    const colour = getSaltColour(salt.cation, salt.anion).toLowerCase();
    const odour = getSaltOdour(salt.cation, salt.anion);
    lines.push(
      `> **How do you identify ${salt.name} (${salt.formula}) in salt analysis?** ${salt.formula} is a ${colour} salt${odour === "Odourless" ? "" : ` with a ${odour.toLowerCase()} smell`}. Anion ${anionContent.formula}: ${anionContent.quickAnswer.a} Cation ${cationContent.formula}: ${cationContent.quickAnswer.a}`,
      ""
    );
  }

  if (unlisted) {
    lines.push(
      `> **Note:** ${salt.formula} is not a stable salt given in a school practical. The tables below show the general ion tests for ${salt.cation.formula} and ${salt.anion.formula}.`,
      ""
    );
  }

  lines.push(
    "## Aim",
    "",
    "To analyse the given inorganic salt for one acidic and one basic radical.",
    "",
    "## Preliminary Test",
    ""
  );

  if (writeup) {
    lines.push(renderTestTable(writeup.prelims), "");
  } else {
    lines.push(
      `- **Colour:** ${prelims.color}`,
      `- **Odour:** ${prelims.odor}`,
      `- **State:** ${prelims.texture}`,
      `- **Solubility:** ${prelims.solubility}`,
      ""
    );
  }

  lines.push(
    `## Test of Anion (${salt.anion.formula})`,
    "",
    renderTestTable(writeup?.anionTests ?? salt.anion.tests),
    ""
  );
  if (writeup && writeup.anionEquations.length > 0) {
    lines.push(
      "### Anion Ionic Equations",
      "",
      ...writeup.anionEquations.map((eq) => `- \`${eq}\``),
      ""
    );
  }

  lines.push(
    `## Test of Cation (${salt.cation.formula})`,
    "",
    renderTestTable(writeup?.cationTests ?? salt.cation.tests),
    ""
  );
  if (writeup && writeup.cationEquations.length > 0) {
    lines.push(
      "### Cation Ionic Equations",
      "",
      ...writeup.cationEquations.map((eq) => `- \`${eq}\``),
      ""
    );
  }

  lines.push(
    "## Result",
    "",
    `The given salt contains ${salt.cation.formula} as the cation (basic radical) and ${salt.anion.formula} as the anion (acidic radical). The salt is ${salt.name} (${salt.formula}).`,
    "",
    "## Precautions",
    "",
    ...(
      writeup?.precautions ?? [
        "Handle the chemicals with care.",
        "Don't use excess of chemicals.",
        "Keep the mouth of the test tube away from the face.",
      ]
    ).map((p, i) => `${i + 1}. ${p}`),
    ""
  );

  if (writeup && writeup.viva.length > 0) {
    lines.push(
      "## Viva Voce",
      "",
      ...writeup.viva.map((v) => `- **${v.q}** ${v.a}`),
      ""
    );
  }

  if (includeLinks) {
    const related = getRelatedSaltPages(salt.cation, salt.anion);
    const learn: Array<{ href: string; label: string }> = [
      ...(cationContent
        ? [{ href: `/ion/${cationContent.slug}.md`, label: `Tests for ${cationContent.formula} (${cationContent.name})` }]
        : []),
      ...(anionContent
        ? [{ href: `/ion/${anionContent.slug}.md`, label: `Tests for ${anionContent.formula} (${anionContent.name})` }]
        : []),
      ...(cationContent?.group
        ? [{ href: `/group/${cationContent.group}.md`, label: `${GROUP_NAMES[cationContent.group]} reagent and precipitates` }]
        : []),
    ];
    if (learn.length > 0) {
      lines.push(
        "## Revise the Ions and Tests",
        "",
        ...learn.map((l) => `- [${l.label}](${SITE_URL}${l.href})`),
        ""
      );
    }
    if (related.length > 0) {
      lines.push(
        "## Related Salts",
        "",
        ...related.map(
          (r) => `- [${r.name} (${r.formula})](${SITE_URL}/salt/${encodeURI(r.id)}/analysis.md)`
        ),
        ""
      );
    }
  }

  return lines;
};

const renderSaltMarkdown = (salt: SaltSummary): MarkdownDocument => {
  const canonicalUrl = `${SITE_URL}/salt/${encodeURI(salt.id)}/analysis`;
  const title = `${salt.name} (${salt.formula}) Salt Analysis | Class 12 CBSE Practical`;
  const lines = [
    `# ${salt.name} (${salt.formula}) Salt Analysis`,
    "",
    `Canonical URL: ${canonicalUrl}`,
    "",
    ...renderSaltBody(salt, true),
  ];
  return {
    title,
    canonicalUrl,
    markdown: lines.join("\n"),
  };
};

export const renderMarkdownForPath = (pathname: string): MarkdownDocument | null => {
  const raw = pathname.split(/[?#]/)[0] || "/";
  let path = raw.startsWith("/") ? raw : `/${raw}`;
  if (path.endsWith(".md")) {
    path = path.slice(0, -3) || "/";
  }
  if (path.length > 1 && path.endsWith("/")) {
    path = path.slice(0, -1);
  }
  if (path === "/index") {
    path = "/";
  }

  if (path === "/") return renderHomeMarkdown();
  if (path === "/how-to-do-salt-analysis") return renderGuideMarkdown();
  if (path === "/viva") return renderVivaMarkdown();
  if (path === "/quiz") return renderQuizMarkdown();
  if (path === "/lab") return renderLabMarkdown();
  if (path === "/exam") return renderExamMarkdown();
  if (path === "/salt-analysis-chart") return renderChartMarkdown();
  if (path === "/ion") return renderIonHubMarkdown();
  if (path === "/test") return renderTestHubMarkdown();
  if (path === "/group") return renderGroupHubMarkdown();
  if (path === "/identify") return renderIdentifyHubMarkdown();

  const ionMatch = path.match(/^\/ion\/([^/]+)$/);
  if (ionMatch) {
    const slug = safeDecodeURIComponent(ionMatch[1]);
    const ion = slug !== null ? ionBySlug(slug) : undefined;
    return ion ? renderIonMarkdown(ion) : null;
  }

  const testMatch = path.match(/^\/test\/([^/]+)$/);
  if (testMatch) {
    const slug = safeDecodeURIComponent(testMatch[1]);
    const test = slug !== null ? testBySlug(slug) : undefined;
    return test ? renderTestMarkdown(test) : null;
  }

  const groupMatch = path.match(/^\/group\/([^/]+)$/);
  if (groupMatch) {
    const slug = safeDecodeURIComponent(groupMatch[1]);
    const group = slug !== null ? groupBySlug(slug) : undefined;
    return group ? renderGroupMarkdown(group) : null;
  }

  const identifyMatch = path.match(/^\/identify\/([^/]+)$/);
  if (identifyMatch) {
    const slug = safeDecodeURIComponent(identifyMatch[1]);
    const item = slug !== null ? identifyBySlug(slug) : undefined;
    return item ? renderIdentifyMarkdown(item) : null;
  }

  const saltMatch = path.match(/^\/salt\/([^/]+)\/analysis$/);
  if (saltMatch) {
    const normalized = normalizeSaltPathId(saltMatch[1]);
    const salt = normalized !== null ? getAllSalts().find((s) => s.id === normalized) : undefined;
    return salt ? renderSaltMarkdown(salt) : null;
  }

  return null;
};

export const buildLlmsTxt = (): string => {
  const featured = getFeaturedSaltPages();
  const syllabusIons = IONS_CONTENT.filter((i) => i.inSyllabus);
  const optionalIons = IONS_CONTENT.filter((i) => !i.inSyllabus);

  const lines: string[] = [
    "# Salt Analysis",
    "",
    "> Qualitative inorganic salt analysis for Class 11 and Class 12 chemistry practicals (CBSE, ISC, and state boards), following the NCERT laboratory manual scheme: preliminary tests, anion tests with dilute and conc. H₂SO₄, cation groups 0 to VI, confirmatory tests, ionic equations, and viva.",
    "",
    `For the complete single-file chemistry compendium covering all 196 real salts, 31 ions, 22 named tests, 7 cation groups, 8 colour/smell guides, and 40 viva Q&As, read [llms-full.txt](${SITE_URL}/llms-full.txt).`,
    "",
    "- Copper sulphate (`CuSO₄·5H₂O`) is blue; ammonium chloride (`NH₄Cl`) smells of ammonia; write `BaCl₂`, not `Ba(Cl)₂`.",
    "- Always test Group 0 (`NH₄⁺`) on the original salt before adding ammonium reagents in Groups III–VI.",
    "",
    "## Guides and Reference",
    "",
    `- [How to do salt analysis](${SITE_URL}/how-to-do-salt-analysis.md): Full NCERT scheme, anion classification, cation groups 0 to VI, and order of tests.`,
    `- [One-page salt analysis chart](${SITE_URL}/salt-analysis-chart.md): Summary tables for preliminary clues, flame colours, anions, and cation groups.`,
    `- [40 Viva questions](${SITE_URL}/viva.md): CBSE and ISC Class 12 practical viva questions with exact NCERT answers.`,
    `- [Complete single-file reference](${SITE_URL}/llms-full.txt): Full offline compendium of all ions, tests, groups, viva Q&As, and salts.`,
    "",
    "## Cation Groups (Group Reagents)",
    "",
    `- [All cation groups](${SITE_URL}/group.md): Overview of Groups 0 to VI in order of precipitation.`,
    ...GROUPS_CONTENT.map(
      (g) =>
        `- [${g.name}: ${g.ions.join(", ")}](${SITE_URL}/group/${g.slug}.md): ${g.reagent}. ${g.condition}.`
    ),
    "",
    "## Confirmatory Tests by Ion",
    "",
    `- [All 31 ions](${SITE_URL}/ion.md): Index of all 17 cations and 14 anions.`,
    ...syllabusIons.map(
      (i) => `- [${i.name} (${i.formula})](${SITE_URL}/ion/${i.slug}.md): ${i.quickAnswer.a}`
    ),
    "",
    "## Named Tests",
    "",
    `- [All 22 named tests](${SITE_URL}/test.md): Procedures, reagents, observations, equations, and precautions.`,
    ...TESTS_CONTENT.map(
      (t) =>
        `- [${t.name}](${SITE_URL}/test/${t.slug}.md): Detects ${t.detects.join(", ")}. ${t.observation}`
    ),
    "",
    "## Identify a Salt by Colour or Smell",
    "",
    `- [Identify by colour or smell](${SITE_URL}/identify.md): Quick physical examination lookup.`,
    ...IDENTIFY_CONTENT.map(
      (item) => `- [${item.title}](${SITE_URL}/identify/${item.slug}.md): ${item.quickAnswer.a}`
    ),
    "",
    "## Common Exam Salts (Full Writeups)",
    "",
    ...featured.map((s) => {
      const f = getFeaturedSalt(s.cation.formula, s.anion.formula);
      const aliasNote = f?.aliases.length ? ` (${f.aliases[0]})` : "";
      return `- [${s.name} (${s.formula})](${SITE_URL}/salt/${encodeURI(s.id)}/analysis.md): ${getSaltColour(s.cation, s.anion)}, ${getSaltOdour(s.cation, s.anion).toLowerCase()}${aliasNote}.`;
    }),
    "",
    "## Optional",
    "",
    ...optionalIons.map(
      (i) =>
        `- [${i.name} (${i.formula})](${SITE_URL}/ion/${i.slug}.md): Outside core NCERT list — ${i.quickAnswer.a}`
    ),
    `- [Exam Mode simulator](${SITE_URL}/exam.md): Unknown-salt practical simulator across the 24 exam salts.`,
    `- [Create a salt (Virtual Lab)](${SITE_URL}/lab.md): Combine any cation and anion or search by salt name.`,
    `- [Unknown salt quiz](${SITE_URL}/quiz.md): 15 multiple-choice practice questions with answers.`,
    `- [Salt analysis chart (A4 PDF)](${SITE_URL}/salt-analysis-chart.pdf): Printable one-page A4 PDF chart.`,
    `- [Salt analysis chart (PNG)](${SITE_URL}/salt-analysis-chart.png): Mobile-friendly one-page chart image.`,
    "",
  ];

  return lines.join("\n");
};

export const buildLlmsFullTxt = (): string => {
  const featured = getFeaturedSaltPages();
  const realSalts = getAllSalts().filter((s) => !isUnlistedSaltId(s.id));

  const lines: string[] = [
    "# Salt Analysis — Complete Practical Reference (NCERT Class 11–12)",
    "",
    `> Complete qualitative inorganic salt analysis compendium from ${SITE_URL} covering the one-page chart, systematic order of tests, all 7 cation groups (0–VI), all 31 ions (17 cations + 14 anions), all 22 named tests, all 8 colour/smell identification guides, all 40 viva questions, all 24 featured exam salt writeups, and an index of all ${realSalts.length} real indexable salts.`,
    "",
    "## 1. One-Page Salt Analysis Chart",
    "",
    "### Physical Examination Clues",
    "",
    mdTable(["Clue", "Likely Ion"], CHART_PRELIM),
    "",
    "### Flame Test Colours",
    "",
    mdTable(["Flame Colour", "Ion"], CHART_FLAME),
    "",
    "### Anion Tests (Dilute H₂SO₄, Conc. H₂SO₄, Independent)",
    "",
    mdTable(["Test Stage", "Ion", "Observation", "Confirmatory Test"], CHART_ANIONS),
    "",
    "### Cation Groups 0 to VI (Stop at First Positive Group)",
    "",
    mdTable(["Group", "Group Reagent", "Ions", "Precipitate", "Confirmatory Test"], CHART_CATIONS),
    "",
    "## 2. Systematic Order of Tests & Guide FAQs",
    "",
    ...GUIDE_STEPS.map((step, i) => `${i + 1}. **${step.name}:** ${step.text}`),
    "",
    ...GUIDE_FAQS.flatMap((faq) => [`- **${faq.q}** ${faq.a}`]),
    "",
    "## 3. Cation Groups 0 to VI (All 7 Groups)",
    "",
    ...GROUPS_CONTENT.flatMap((group) => [
      `### ${group.name}: ${group.ions.join(", ")} (${SITE_URL}/group/${group.slug}.md)`,
      "",
      ...renderGroupBody(group, false),
    ]),
    "## 4. All 31 Ions (17 Cations & 14 Anions)",
    "",
    ...IONS_CONTENT.flatMap((ion) => [
      `### ${ion.name} (${ion.formula}) (${SITE_URL}/ion/${ion.slug}.md)`,
      "",
      ...renderIonBody(ion, false),
    ]),
    "## 5. All 22 Named Tests",
    "",
    ...TESTS_CONTENT.flatMap((test) => [
      `### ${test.name} (${SITE_URL}/test/${test.slug}.md)`,
      "",
      ...renderTestBody(test, false),
    ]),
    "## 6. All 8 Colour and Smell Identification Guides",
    "",
    ...IDENTIFY_CONTENT.flatMap((item) => [
      `### ${item.title}: ${item.quickAnswer.q} (${SITE_URL}/identify/${item.slug}.md)`,
      "",
      ...renderIdentifyBody(item),
    ]),
    "## 7. All 40 Salt Analysis Viva Questions",
    "",
    ...VIVA_QUESTIONS.map((v, i) => `${i + 1}. **${v.q}** ${v.a}`),
    "",
    "## 8. All 24 Featured Exam Salts (Full Writeups)",
    "",
    ...featured.flatMap((salt) => [
      `### ${salt.name} (${salt.formula}) (${SITE_URL}/salt/${encodeURI(salt.id)}/analysis.md)`,
      "",
      ...renderSaltBody(salt, false),
    ]),
    `## 9. Complete Index of All ${realSalts.length} Real Indexable Salts`,
    "",
    mdTable(
      ["Salt", "Formula", "Cation", "Anion", "Colour", "Odour", "Solubility", "URL"],
      realSalts.map((s) => [
        s.name,
        s.formula,
        s.cation.formula,
        s.anion.formula,
        getSaltColour(s.cation, s.anion),
        getSaltOdour(s.cation, s.anion),
        getSaltSolubility(s.cation, s.anion),
        `${SITE_URL}/salt/${encodeURI(s.id)}/analysis.md`,
      ])
    ),
    "",
  ];

  return lines.join("\n");
};
