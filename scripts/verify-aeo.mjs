#!/usr/bin/env node
import { execFile, spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();
const SITE_ORIGIN = "https://saltanalysis.com";

const args = new Set(process.argv.slice(2));
const SKIP_BUILD = args.has("--skip-build");
const FORCE_BUILD = args.has("--build");
const SKIP_WORKTREE = args.has("--skip-worktree");

const failures = [];
let passedChecks = 0;

function pass(label) {
  passedChecks += 1;
  console.log(`PASS  ${label}`);
}

function fail(label, detail = "") {
  const msg = detail ? `${label}: ${detail}` : label;
  failures.push(msg);
  console.error(`FAIL  ${msg}`);
}

function assert(cond, label, detail = "") {
  if (cond) pass(label);
  else fail(label, detail);
}

async function runCmd(cmd, cmdArgs, cwd = ROOT) {
  try {
    const { stdout, stderr } = await execFileAsync(cmd, cmdArgs, {
      cwd,
      maxBuffer: 20 * 1024 * 1024,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    });
    return { code: 0, stdout, stderr };
  } catch (err) {
    return {
      code: typeof err.code === "number" ? err.code : 1,
      stdout: err.stdout ?? "",
      stderr: err.stderr ?? String(err),
    };
  }
}

function walkFiles(dir, ext = null) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, ext));
    } else if (!ext || entry.name.endsWith(ext)) {
      out.push(full);
    }
  }
  return out;
}

function newestMtimeMs(paths) {
  let max = 0;
  for (const p of paths) {
    if (!fs.existsSync(p)) continue;
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      for (const f of walkFiles(p)) {
        const m = fs.statSync(f).mtimeMs;
        if (m > max) max = m;
      }
    } else if (st.mtimeMs > max) {
      max = st.mtimeMs;
    }
  }
  return max;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function normalizeWhitespace(str) {
  return str.replace(/\s+/g, " ").trim();
}

function extractBody(html) {
  const m = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  return m ? m[1] : null;
}

function stripBodyScripts(bodyHtml) {
  return bodyHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function bodyVisibleText(html) {
  const body = extractBody(html);
  if (!body) return "";
  const noScripts = stripBodyScripts(body);
  const noTags = noScripts.replace(/<[^>]+>/g, " ");
  return normalizeWhitespace(decodeHtmlEntities(noTags));
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    blocks.push(m[1]);
  }
  return blocks;
}

function flattenJsonLdNodes(parsedBlocks) {
  const nodes = [];
  for (const doc of parsedBlocks) {
    if (doc && Array.isArray(doc["@graph"])) {
      for (const item of doc["@graph"]) {
        if (item && typeof item === "object") nodes.push(item);
      }
    } else if (doc && typeof doc === "object") {
      nodes.push(doc);
    }
  }
  return nodes;
}

function hasNestedContext(value, isRoot = true) {
  if (!value || typeof value !== "object") return false;
  if (Array.isArray(value)) {
    return value.some((item) => hasNestedContext(item, false));
  }
  if (!isRoot && "@context" in value) return true;
  return Object.values(value).some((v) => hasNestedContext(v, false));
}

function countTypedNodes(value, typeName) {
  if (!value || typeof value !== "object") return 0;
  if (Array.isArray(value)) {
    return value.reduce((sum, item) => sum + countTypedNodes(item, typeName), 0);
  }
  let count = hasType(value, typeName) ? 1 : 0;
  for (const v of Object.values(value)) {
    count += countTypedNodes(v, typeName);
  }
  return count;
}

function hasType(node, typeName) {
  const t = node?.["@type"];
  return t === typeName || (Array.isArray(t) && t.includes(typeName));
}

function hasAllTypes(node, typeNames) {
  const t = node?.["@type"];
  return Array.isArray(t) && typeNames.every((name) => t.includes(name));
}

function getMetaContent(html, name) {
  const re1 = new RegExp(
    `<meta\\b[^>]*name=["']${name}["'][^>]*content=["']([^"']*)["'][^>]*>`,
    "i"
  );
  const re2 = new RegExp(
    `<meta\\b[^>]*content=["']([^"']*)["'][^>]*name=["']${name}["'][^>]*>`,
    "i"
  );
  const m = html.match(re1) || html.match(re2);
  return m ? decodeHtmlEntities(m[1]) : null;
}

function getCanonicalHref(html) {
  const re1 = /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i;
  const re2 = /<link\b[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["'][^>]*>/i;
  const m = html.match(re1) || html.match(re2);
  return m ? decodeHtmlEntities(m[1]) : null;
}

function hasMarkdownAlternate(html) {
  return /<link\b[^>]*rel=["']alternate["'][^>]*type=["']text\/markdown["'][^>]*>/i.test(html) ||
    /<link\b[^>]*type=["']text\/markdown["'][^>]*rel=["']alternate["'][^>]*>/i.test(html);
}

function computeSaltCatalog() {
  const cations = JSON.parse(
    fs.readFileSync(path.join(ROOT, "public/cations.json"), "utf8")
  );
  const anions = JSON.parse(
    fs.readFileSync(path.join(ROOT, "public/anions.json"), "utf8")
  );
  const unlisted = JSON.parse(
    fs.readFileSync(path.join(ROOT, "src/data/unlisted-salts.json"), "utf8")
  );

  const SUBSCRIPT_TO_ASCII = {
    "₀": "_0",
    "₁": "_1",
    "₂": "_2",
    "₃": "_3",
    "₄": "_4",
    "₅": "_5",
    "₆": "_6",
    "₇": "_7",
    "₈": "_8",
    "₉": "_9",
  };
  const removeCharge = (f) => f.replace(/[⁺⁻¹²³]+$/g, "");
  const encodeFormula = (f) =>
    removeCharge(f)
      .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (m) => SUBSCRIPT_TO_ASCII[m])
      .replace(/\[/g, "(")
      .replace(/\]/g, ")");
  const toId = (cationFormula, anionFormula) => {
    const cId = cationFormula === "Fe³⁺" ? "fe_iii" : encodeFormula(cationFormula);
    return `${cId}|${encodeFormula(anionFormula)}`.toLowerCase();
  };
  const isUnlisted = (id) => {
    const [c, a] = id.split("|");
    return (
      unlisted.cations.includes(c) ||
      unlisted.anions.includes(a) ||
      unlisted.pairs.includes(id)
    );
  };

  const allIds = [];
  const realIds = [];
  const unlistedIds = [];
  for (const c of cations) {
    for (const a of anions) {
      const id = toId(c.formula, a.formula);
      allIds.push(id);
      if (isUnlisted(id)) unlistedIds.push(id);
      else realIds.push(id);
    }
  }
  return { cations, anions, unlisted, allIds, realIds, unlistedIds };
}

function extractContentDatasets() {
  const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

  const ionsSrc = read("src/data/ions-content.ts");
  const ions = [...ionsSrc.matchAll(/formula:\s*"([^"]+)",\s*slug:\s*"([^"]+)",\s*kind:\s*"[^"]+",\s*name:\s*"([^"]+)"/g)].map(
    (m) => ({ formula: m[1], slug: m[2], name: m[3] })
  );

  const testsSrc = read("src/data/tests-content.ts");
  const tests = [...testsSrc.matchAll(/slug:\s*"([^"]+)",\s*name:\s*"([^"]+)"/g)].map(
    (m) => ({ slug: m[1], name: m[2] })
  );

  const groupsSrc = read("src/data/groups-content.ts");
  const groups = [...groupsSrc.matchAll(/slug:\s*"([^"]+)",\s*name:\s*"([^"]+)"/g)].map(
    (m) => ({ slug: m[1], name: m[2] })
  );

  const identifySrc = read("src/data/identify-content.ts");
  const identifies = [...identifySrc.matchAll(/slug:\s*"([^"]+)",\s*title:\s*"([^"]+)"/g)].map(
    (m) => ({ slug: m[1], title: m[2] })
  );

  const vivaFile = fs.existsSync(path.join(ROOT, "src/data/viva.ts"))
    ? "src/data/viva.ts"
    : "src/pages/viva.tsx";
  const vivaSrc = read(vivaFile);
  const vivaQuestions = [...vivaSrc.matchAll(/\{\s*q:\s*"([^"]+)"/g)].map((m) => m[1]);

  const featuredSrc = read("src/data/featured.ts");
  const featured = [
    ...featuredSrc.matchAll(
      /cation:\s*"([^"]+)",\s*anion:\s*"([^"]+)",\s*commonName:\s*"([^"]+)"/g
    ),
  ].map((m) => ({ cation: m[1], anion: m[2], commonName: m[3] }));

  return { ions, tests, groups, identifies, vivaQuestions, featured };
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
  });
}

async function startNextServer(port) {
  const nextBin = path.join(ROOT, "node_modules/.bin/next");
  const child = spawn(nextBin, ["start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });

  let logs = "";
  child.stdout.on("data", (d) => {
    logs += d.toString();
  });
  child.stderr.on("data", (d) => {
    logs += d.toString();
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`next start exited prematurely (${child.exitCode}):\n${logs}`);
    }
    try {
      const res = await fetch(`${baseUrl}/robots.txt`, { redirect: "manual" });
      if (res.status > 0) return { child, baseUrl, getLogs: () => logs };
    } catch {
      // still booting
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  child.kill("SIGKILL");
  throw new Error(`Timed out waiting for next start on ${baseUrl}:\n${logs}`);
}

async function stopChild(child) {
  if (!child || child.exitCode !== null) return;
  child.kill("SIGTERM");
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      if (child.exitCode === null) child.kill("SIGKILL");
      resolve();
    }, 3000);
    child.once("exit", () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

// ============================================================================
// 1. TypeScript & Build Outputs
// ============================================================================
async function verifyTypeScriptAndBuild() {
  console.log("\n=== 1. TypeScript & Build Outputs ===");

  const buildIdPath = path.join(ROOT, ".next/BUILD_ID");
  const sourcePaths = [
    path.join(ROOT, "src"),
    path.join(ROOT, "next.config.mjs"),
    path.join(ROOT, "next-sitemap.config.js"),
    path.join(ROOT, "package.json"),
    path.join(ROOT, "public/anions.json"),
    path.join(ROOT, "public/cations.json"),
  ];

  if (!SKIP_BUILD) {
    const tsc = await runCmd(path.join(ROOT, "node_modules/.bin/tsc"), ["--noEmit"]);
    assert(tsc.code === 0, "tsc --noEmit exits 0", tsc.stderr || tsc.stdout);

    const buildExists = fs.existsSync(buildIdPath);
    const buildMtime = buildExists ? fs.statSync(buildIdPath).mtimeMs : 0;
    const srcMtime = newestMtimeMs(sourcePaths);
    const needsBuild = FORCE_BUILD || !buildExists || srcMtime > buildMtime + 1000;

    if (needsBuild) {
      console.log("INFO  Running yarn --ignore-engines build...");
      const build = await runCmd("yarn", ["--ignore-engines", "build"]);
      assert(build.code === 0, "yarn --ignore-engines build exits 0", build.stderr || build.stdout);
    } else {
      pass("Existing .next build is up-to-date with source files");
    }
  }

  const requiredOutputs = [
    ".next/BUILD_ID",
    ".next/prerender-manifest.json",
    ".next/server/pages",
    "public/robots.txt",
    "public/sitemap.xml",
    "public/sitemap-0.xml",
    "public/llms.txt",
    "public/llms-full.txt",
  ];
  for (const rel of requiredOutputs) {
    const full = path.join(ROOT, rel);
    const exists = fs.existsSync(full);
    const nonEmpty =
      exists && (fs.statSync(full).isDirectory() || fs.statSync(full).size > 0);
    assert(nonEmpty, `Build artifact exists and is non-empty: ${rel}`);
  }

  if (fs.existsSync(buildIdPath)) {
    const buildMtime = fs.statSync(buildIdPath).mtimeMs;
    for (const rel of [
      "public/robots.txt",
      "public/sitemap.xml",
      "public/sitemap-0.xml",
      "public/llms.txt",
      "public/llms-full.txt",
    ]) {
      const full = path.join(ROOT, rel);
      if (fs.existsSync(full)) {
        const m = fs.statSync(full).mtimeMs;
        assert(
          m >= buildMtime - 10000,
          `Freshness check (${rel} >= .next/BUILD_ID)`,
          `${rel} mtime=${new Date(m).toISOString()} vs BUILD_ID=${new Date(buildMtime).toISOString()}`
        );
      }
    }
  }
}

// ============================================================================
// 2. JSON-LD & Visual Parity Audit
// ============================================================================
function verifyJsonLdAndParity() {
  console.log("\n=== 2. JSON-LD & Visual Parity Audit ===");
  const pagesDir = path.join(ROOT, ".next/server/pages");
  const htmlFiles = walkFiles(pagesDir, ".html");
  assert(htmlFiles.length > 250, `Found rendered HTML pages (${htmlFiles.length})`);

  let parseErrors = 0;
  let badContexts = 0;
  let nestedContexts = 0;
  let missingBlocks = 0;
  let invalidProps = 0;
  let searchActionLeaks = 0;
  let faqParityFailures = [];

  for (const file of htmlFiles) {
    const rel = path.relative(pagesDir, file);
    const html = fs.readFileSync(file, "utf8");
    const rawBlocks = extractJsonLdBlocks(html);

    if (
      rel !== "404.html" &&
      rel !== "500.html" &&
      !rel.startsWith("category/") &&
      rawBlocks.length === 0
    ) {
      missingBlocks += 1;
      fail(`Missing JSON-LD on ${rel}`);
    }

    const parsed = [];
    for (const raw of rawBlocks) {
      try {
        const obj = JSON.parse(raw);
        parsed.push(obj);
        if (obj["@context"] !== "https://schema.org") {
          badContexts += 1;
          fail(`Bad @context in ${rel}`, String(obj["@context"]));
        }
        if (hasNestedContext(obj, true)) {
          nestedContexts += 1;
          fail(`Nested @context in non-root JSON-LD object on ${rel}`);
        }
      } catch (err) {
        parseErrors += 1;
        fail(`Invalid JSON-LD in ${rel}`, err.message);
      }
    }

    const nodes = flattenJsonLdNodes(parsed);
    const visibleText = bodyVisibleText(html);

    for (const node of nodes) {
      if (
        (hasType(node, "ChemicalSubstance") || hasType(node, "MolecularEntity")) &&
        "additionalProperty" in node
      ) {
        invalidProps += 1;
        fail(`Disallowed additionalProperty on ${rel}`);
      }
      if (hasType(node, "WebSite") && node.potentialAction) {
        const actions = Array.isArray(node.potentialAction)
          ? node.potentialAction
          : [node.potentialAction];
        if (actions.some((a) => hasType(a, "SearchAction"))) {
          searchActionLeaks += 1;
          fail(`Truthfulness violation: SearchAction on WebSite in ${rel}`);
        }
      }
      if (
        hasType(node, "FAQPage") &&
        Array.isArray(node.mainEntity) &&
        (rel.startsWith("salt/") ||
          rel === "viva.html" ||
          rel.startsWith("ion/") ||
          rel.startsWith("test/") ||
          rel.startsWith("group/") ||
          rel.startsWith("identify/"))
      ) {
        for (const qNode of node.mainEntity) {
          const qText = normalizeWhitespace(String(qNode?.name ?? ""));
          if (qText && !visibleText.includes(qText)) {
            faqParityFailures.push(`${rel}: "${qText}"`);
          }
        }
      }
    }
  }

  assert(parseErrors === 0, "All JSON-LD script blocks parse as valid JSON");
  assert(badContexts === 0, 'All JSON-LD script blocks declare @context: "https://schema.org"');
  assert(nestedContexts === 0, 'Zero JSON-LD blocks contain nested "@context" outside root object');
  assert(missingBlocks === 0, "All non-error HTML pages contain JSON-LD");
  assert(invalidProps === 0, "Zero ChemicalSubstance/MolecularEntity nodes use additionalProperty");
  assert(searchActionLeaks === 0, "Zero WebSite nodes emit untruthful SearchAction");
  assert(
    faqParityFailures.length === 0,
    "All FAQPage questions across salt/viva/ion/test/group/identify pages are visibly rendered in <body>",
    faqParityFailures.slice(0, 5).join("; ")
  );

  const readPageNodes = (relPath) => {
    const full = path.join(pagesDir, relPath);
    if (!fs.existsSync(full)) {
      fail(`Missing expected HTML file ${relPath}`);
      return { html: "", nodes: [] };
    }
    const html = fs.readFileSync(full, "utf8");
    const parsed = extractJsonLdBlocks(html).map((b) => JSON.parse(b));
    return { html, nodes: flattenJsonLdNodes(parsed) };
  };

  // /viva
  {
    const { nodes } = readPageNodes("viva.html");
    const faq = nodes.find((n) => hasType(n, "FAQPage"));
    const lr = nodes.find((n) => hasType(n, "LearningResource"));
    const bc = nodes.find((n) => hasType(n, "BreadcrumbList"));
    assert(Boolean(faq) && faq.mainEntity?.length === 40, "/viva FAQPage contains all 40 questions");
    assert(
      Boolean(lr) &&
        lr.learningResourceType === "Study guide" &&
        Boolean(lr.dateModified) &&
        Boolean(lr.author) &&
        Boolean(lr.publisher),
      '/viva LearningResource uses "Study guide" with dateModified/author/publisher'
    );
    assert(Boolean(bc), "/viva emits BreadcrumbList");
  }

  // /salt/nh_4|cl/analysis
  {
    const { nodes } = readPageNodes("salt/nh_4|cl/analysis.html");
    const faq = nodes.find((n) => hasType(n, "FAQPage"));
    const faqQs = (faq?.mainEntity ?? []).map((q) => q.name);
    const unrenderedLeak = [
      "Is NH₄Cl odourless?",
      "What is the confirmatory test for chloride?",
      "Which group is NH₄⁺?",
    ].filter((q) => faqQs.includes(q));
    assert(
      Boolean(faq) && faqQs.length === 9 && unrenderedLeak.length === 0,
      "/salt/nh_4|cl/analysis FAQPage contains 9 visibly rendered Q&As and zero unrendered writeup.faqs",
      `count=${faqQs.length}, leaked=${unrenderedLeak.join(", ")}`
    );

    const saltNode = nodes.find((n) => hasType(n, "ChemicalSubstance"));
    assert(
      Boolean(saltNode) &&
        hasAllTypes(saltNode, ["ChemicalSubstance", "MolecularEntity"]) &&
        Boolean(saltNode.chemicalComposition) &&
        Boolean(saltNode.molecularFormula) &&
        Array.isArray(saltNode.hasBioChemEntityPart) &&
        saltNode.hasBioChemEntityPart.length === 2,
      '/salt/nh_4|cl/analysis salt node uses ["ChemicalSubstance", "MolecularEntity"], chemicalComposition, molecularFormula, and 2-part hasBioChemEntityPart'
    );

    const howTo = nodes.find((n) => hasType(n, "HowTo"));
    assert(Boolean(howTo) && Array.isArray(howTo.step) && howTo.step.length >= 5, "/salt/nh_4|cl/analysis emits HowTo");

    const lr = nodes.find((n) => hasType(n, "LearningResource"));
    assert(
      Boolean(lr) && Boolean(lr.author) && Boolean(lr.publisher) && Boolean(lr.dateModified) && Boolean(lr.citation),
      "/salt/nh_4|cl/analysis LearningResource has author, publisher, dateModified, and NCERT citation"
    );
  }

  // Unlisted /salt/cu|i/analysis
  {
    const { html, nodes } = readPageNodes("salt/cu|i/analysis.html");
    const robots = (getMetaContent(html, "robots") || "").toLowerCase();
    assert(
      robots.includes("noindex") && robots.includes("follow"),
      "/salt/cu|i/analysis has noindex, follow robots meta"
    );
    assert(!nodes.some((n) => hasType(n, "FAQPage")), "/salt/cu|i/analysis has no hidden FAQPage");
    assert(!nodes.some((n) => hasType(n, "HowTo")), "/salt/cu|i/analysis has no HowTo");
    const lr = nodes.find((n) => hasType(n, "LearningResource"));
    assert(!lr?.citation, "/salt/cu|i/analysis LearningResource omits NCERT citation");
    assert(!hasMarkdownAlternate(html), "/salt/cu|i/analysis omits text/markdown alternate link");
  }

  // /404
  {
    const { html, nodes } = readPageNodes("404.html");
    const robots = (getMetaContent(html, "robots") || "").toLowerCase();
    assert(robots.includes("noindex") && robots.includes("follow"), "/404 has noindex, follow");
    assert(!nodes.some((n) => hasType(n, "WebSite")), "/404 emits no homepage WebSite JSON-LD");
  }

  // /
  {
    const { html, nodes } = readPageNodes("index.html");
    const webSite = nodes.find((n) => hasType(n, "WebSite"));
    const webPage = nodes.find((n) => hasType(n, "WebPage"));
    const itemList =
      nodes.find((n) => hasType(n, "ItemList")) ??
      (hasType(webPage?.mainEntity, "ItemList") ? webPage.mainEntity : null);
    const items = itemList?.itemListElement ?? [];
    assert(
      items.length === 12 &&
        items.every((el) => hasAllTypes(el.item, ["ChemicalSubstance", "MolecularEntity"])),
      '/ ItemList items use ["ChemicalSubstance", "MolecularEntity"]'
    );
    assert(webSite?.url === "https://saltanalysis.com/", '/ WebSite.url is "https://saltanalysis.com/"');
    assert(
      Boolean(webPage?.dateModified) && Boolean(webPage?.author) && Boolean(webPage?.publisher),
      "/ WebPage has dateModified, author, publisher"
    );
    assert(getCanonicalHref(html) === "https://saltanalysis.com/", '/ canonical is "https://saltanalysis.com/"');
  }

  // /how-to-do-salt-analysis
  {
    const { nodes } = readPageNodes("how-to-do-salt-analysis.html");
    const howTo = nodes.find((n) => hasType(n, "HowTo"));
    const steps = howTo?.step ?? [];
    assert(
      Boolean(howTo) &&
        steps.length > 0 &&
        steps.every((s, i) => s["@type"] === "HowToStep" && s.position === i + 1),
      "/how-to-do-salt-analysis HowToStep items all have sequential position"
    );
    assert(Boolean(nodes.find((n) => hasType(n, "LearningResource"))), "/how-to-do-salt-analysis emits LearningResource");
    assert(Boolean(nodes.find((n) => hasType(n, "BreadcrumbList"))), "/how-to-do-salt-analysis emits BreadcrumbList");
  }

  // /group/zero
  {
    const { nodes } = readPageNodes("group/zero.html");
    const howTo = nodes.find((n) => hasType(n, "HowTo"));
    const lr = nodes.find((n) => hasType(n, "LearningResource"));
    assert(Boolean(howTo) && Array.isArray(howTo.step) && howTo.step.length > 0, "/group/zero emits HowTo");
    assert(Boolean(lr?.citation), "/group/zero LearningResource has NCERT citation");
  }

  // Hub pages: ion.html, test.html, group.html, identify.html
  for (const hubFile of ["ion.html", "test.html", "group.html", "identify.html"]) {
    const full = path.join(pagesDir, hubFile);
    if (!fs.existsSync(full)) {
      fail(`Missing expected Hub HTML file ${hubFile}`);
      continue;
    }
    const html = fs.readFileSync(full, "utf8");
    const parsed = extractJsonLdBlocks(html).map((b) => JSON.parse(b));
    const nodes = flattenJsonLdNodes(parsed);
    const itemListCount = parsed.reduce((sum, doc) => sum + countTypedNodes(doc, "ItemList"), 0);
    const cp = nodes.find((n) => hasType(n, "CollectionPage"));
    const il = nodes.find((n) => hasType(n, "ItemList"));
    assert(
      !parsed.some((doc) => hasNestedContext(doc, true)),
      `Hub ${hubFile} has zero nested "@context"`
    );
    assert(
      itemListCount === 1 &&
        Boolean(cp) &&
        Boolean(il) &&
        Boolean(cp.mainEntity?.["@id"]) &&
        cp.mainEntity["@id"] === il["@id"],
      `Hub ${hubFile} has single ItemList and CollectionPage.mainEntity["@id"] === ItemList["@id"]`,
      `itemListCount=${itemListCount} cpMainId=${cp?.mainEntity?.["@id"]} ilId=${il?.["@id"]}`
    );
  }
}

// ============================================================================
// 3. llms.txt & llms-full.txt Spec Check
// ============================================================================
function verifyLlmsFilesStatic(catalog, datasets) {
  console.log("\n=== 3. llms.txt & llms-full.txt Spec Check ===");
  const llmsTxt = fs.readFileSync(path.join(ROOT, "public/llms.txt"), "utf8");
  const lines = llmsTxt.split(/\r?\n/);
  const nonEmpty = lines.filter((l) => l.trim().length > 0);

  assert(nonEmpty[0] === "# Salt Analysis", "public/llms.txt starts with '# Salt Analysis'");
  assert(
    nonEmpty.length > 1 && nonEmpty[1].startsWith("> "),
    "public/llms.txt has '> ' blockquote directly after H1",
    nonEmpty[1]
  );

  const bareUrlLines = lines.filter((l) => /^-\s+[^[\n]+:\s+https?:\/\//.test(l));
  assert(
    bareUrlLines.length === 0,
    "public/llms.txt contains zero bare '- Label: https://...' lines",
    bareUrlLines[0] || ""
  );

  const mdLinks = [...llmsTxt.matchAll(/\[[^\]]+\]\((https?:\/\/[^)]+)\)/g)].map((m) => m[1]);
  assert(mdLinks.length >= 20, `public/llms.txt uses Markdown [Title](url) links (${mdLinks.length} found)`);
  assert(/^## Optional$/m.test(llmsTxt), "public/llms.txt includes '## Optional' section");

  // Extract all https://saltanalysis.com/... URLs for live verification & disk asset checks
  const siteUrls = Array.from(
    new Set(
      [...llmsTxt.matchAll(/https:\/\/saltanalysis\.com[^\s)>\]"']*/g)].map((m) =>
        m[0].replace(/[.,;]+$/, "")
      )
    )
  );
  assert(siteUrls.length > 0, `Extracted ${siteUrls.length} saltanalysis.com URLs from public/llms.txt`);

  for (const url of siteUrls) {
    const pathname = new URL(url).pathname;
    if (
      !pathname.endsWith(".md") &&
      /\.(txt|pdf|png|ico|json|xml)$/i.test(pathname)
    ) {
      const diskPath = path.join(ROOT, "public", pathname.replace(/^\/+/, ""));
      assert(fs.existsSync(diskPath), `Static link in llms.txt exists on disk: ${pathname}`);
    }
  }

  // Verify public/llms-full.txt full coverage
  const llmsFull = fs.readFileSync(path.join(ROOT, "public/llms-full.txt"), "utf8");

  assert(datasets.ions.length === 31, `Dataset has 31 ions (${datasets.ions.length})`);
  const missingIons = datasets.ions.filter(
    (ion) =>
      !llmsFull.includes(`/ion/${ion.slug}`) &&
      !(llmsFull.includes(ion.name) && llmsFull.includes(ion.formula))
  );
  assert(missingIons.length === 0, "public/llms-full.txt covers all 31 ions", missingIons.map((i) => i.slug).join(", "));

  assert(datasets.tests.length === 22, `Dataset has 22 named tests (${datasets.tests.length})`);
  const missingTests = datasets.tests.filter(
    (t) => !llmsFull.includes(`/test/${t.slug}`) && !llmsFull.includes(t.name)
  );
  assert(missingTests.length === 0, "public/llms-full.txt covers all 22 named tests", missingTests.map((t) => t.slug).join(", "));

  assert(datasets.groups.length === 7, `Dataset has 7 groups (${datasets.groups.length})`);
  const missingGroups = datasets.groups.filter(
    (g) => !llmsFull.includes(`/group/${g.slug}`) && !llmsFull.includes(g.name)
  );
  assert(missingGroups.length === 0, "public/llms-full.txt covers all 7 groups", missingGroups.map((g) => g.slug).join(", "));

  assert(datasets.identifies.length === 8, `Dataset has 8 identify guides (${datasets.identifies.length})`);
  const missingIdentifies = datasets.identifies.filter(
    (id) => !llmsFull.includes(`/identify/${id.slug}`) && !llmsFull.includes(id.title)
  );
  assert(
    missingIdentifies.length === 0,
    "public/llms-full.txt covers all 8 identify guides",
    missingIdentifies.map((i) => i.slug).join(", ")
  );

  assert(datasets.vivaQuestions.length === 40, `Dataset has 40 viva Q&As (${datasets.vivaQuestions.length})`);
  const missingViva = datasets.vivaQuestions.filter((q) => !llmsFull.includes(q));
  assert(missingViva.length === 0, "public/llms-full.txt covers all 40 viva Q&As", missingViva.slice(0, 3).join("; "));

  assert(datasets.featured.length === 24, `Dataset has 24 featured salts (${datasets.featured.length})`);
  const missingFeatured = datasets.featured.filter((f) => !llmsFull.includes(f.commonName));
  assert(
    missingFeatured.length === 0,
    "public/llms-full.txt covers all 24 featured salt writeups",
    missingFeatured.map((f) => f.commonName).join(", ")
  );

  assert(catalog.realIds.length === 196, `Catalog has 196 real salts (${catalog.realIds.length})`);
  const missingSalts = catalog.realIds.filter(
    (id) => !llmsFull.includes(id) && !llmsFull.includes(encodeURI(id))
  );
  assert(
    missingSalts.length === 0,
    "public/llms-full.txt covers all 196 real salts",
    missingSalts.slice(0, 5).join(", ")
  );

  return siteUrls;
}

// ============================================================================
// 4. Crawler, Sitemap & Tracing Hygiene
// ============================================================================
function parseRobotsGroups(robotsTxt) {
  const groups = [];
  let current = null;
  for (const rawLine of robotsTxt.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) {
      if (current && current.directives.length > 0) current = null;
      continue;
    }
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const val = line.slice(colon + 1).trim();
    if (key === "user-agent") {
      if (!current || current.directives.length > 0) {
        current = { agents: [], directives: [] };
        groups.push(current);
      }
      current.agents.push(val);
    } else if (key === "allow" || key === "disallow") {
      if (current) current.directives.push({ key, val });
    } else {
      current = null;
    }
  }
  return groups;
}

function verifyCrawlerSitemapAndTracing(catalog) {
  console.log("\n=== 4. Crawler, Sitemap & Tracing Hygiene ===");

  // robots.txt
  const robotsTxt = fs.readFileSync(path.join(ROOT, "public/robots.txt"), "utf8");
  const groups = parseRobotsGroups(robotsTxt);
  const requiredBots = [
    "*",
    "Googlebot",
    "Bingbot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "PerplexityBot",
    "Perplexity-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "Google-Extended",
    "Applebot",
    "Applebot-Extended",
    "Meta-ExternalAgent",
    "Meta-ExternalFetcher",
    "DuckAssistBot",
    "MistralAI-User",
    "Amazonbot",
    "YouBot",
    "cohere-ai",
  ];

  const blocksWithoutDisallowApi = groups.filter(
    (g) => !g.directives.some((d) => d.key === "disallow" && d.val === "/api/*")
  );
  assert(
    groups.length > 0 && blocksWithoutDisallowApi.length === 0,
    "Every User-agent block in public/robots.txt includes Disallow: /api/*",
    blocksWithoutDisallowApi.map((g) => g.agents.join(",")).join("; ")
  );

  for (const bot of requiredBots) {
    const grp = groups.find((g) => g.agents.includes(bot));
    const ok =
      Boolean(grp) &&
      grp.directives.some((d) => d.key === "allow" && d.val === "/") &&
      grp.directives.some((d) => d.key === "disallow" && d.val === "/api/*");
    assert(ok, `public/robots.txt allows '/' and disallows '/api/*' for ${bot}`);
  }

  // sitemap-0.xml
  const sitemapXml = fs.readFileSync(path.join(ROOT, "public/sitemap-0.xml"), "utf8");
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert(locs.includes(`${SITE_ORIGIN}/`), `public/sitemap-0.xml emits "${SITE_ORIGIN}/"`);
  assert(!locs.includes(SITE_ORIGIN), `public/sitemap-0.xml omits bare "${SITE_ORIGIN}" without trailing slash`);

  const badLocs = locs.filter((loc) => {
    const p = decodeURIComponent(new URL(loc).pathname);
    if (p === "/about" || p.startsWith("/category/") || /\/salt\/[^/]+\/flow$/.test(p)) {
      return true;
    }
    const m = p.match(/^\/salt\/([^/]+)\/analysis$/);
    if (m && catalog.unlistedIds.includes(m[1])) return true;
    return false;
  });
  assert(
    badLocs.length === 0,
    "public/sitemap-0.xml contains zero /about, /category/*, /salt/*/flow, or unlisted salts",
    badLocs.slice(0, 5).join(", ")
  );

  const decodedPaths = new Set(locs.map((loc) => decodeURIComponent(new URL(loc).pathname)));
  const missingRealFromSitemap = catalog.realIds.filter(
    (id) => !decodedPaths.has(`/salt/${id}/analysis`)
  );
  assert(
    missingRealFromSitemap.length === 0,
    `public/sitemap-0.xml contains all 196 real salts (${locs.length} total URLs)`,
    missingRealFromSitemap.slice(0, 5).join(", ")
  );

  // content-dates.json
  const dates = JSON.parse(
    fs.readFileSync(path.join(ROOT, "src/data/content-dates.json"), "utf8")
  );
  assert(
    !Object.prototype.hasOwnProperty.call(dates, "about"),
    'src/data/content-dates.json has no stale "about" key'
  );

  // .nft.json tracing for /api/md
  const nftPath = path.join(ROOT, ".next/server/pages/api/md.js.nft.json");
  assert(fs.existsSync(nftPath), ".next/server/pages/api/md.js.nft.json exists");
  if (fs.existsSync(nftPath)) {
    const nft = JSON.parse(fs.readFileSync(nftPath, "utf8"));
    const files = Array.isArray(nft.files) ? nft.files : [];
    assert(
      files.some((f) => f.endsWith("anions.json")),
      "md.js.nft.json includes anions.json"
    );
    assert(
      files.some((f) => f.endsWith("cations.json")),
      "md.js.nft.json includes cations.json"
    );
    assert(
      !files.some((f) => f.includes("salt-analysis-chart.pdf")),
      "md.js.nft.json excludes salt-analysis-chart.pdf"
    );
    assert(
      !files.some((f) => f.includes("salt-analysis-chart.png")),
      "md.js.nft.json excludes salt-analysis-chart.png"
    );
  }
}

// ============================================================================
// 5. Live HTTP Server Checks (next start)
// ============================================================================
async function verifyLiveHttp(llmsUrls) {
  console.log("\n=== 5. Live HTTP Server Checks (next start) ===");
  const port = await getFreePort();
  let server = null;

  try {
    server = await startNextServer(port);
    const { baseUrl } = server;

    // 5.1 GET /ion/ammonium-nh4 with Accept: text/html
    {
      const res = await fetch(`${baseUrl}/ion/ammonium-nh4`, {
        headers: { Accept: "text/html" },
        redirect: "manual",
      });
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      const vary = (res.headers.get("vary") || "").toLowerCase();
      const link = res.headers.get("link") || "";
      assert(
        res.status === 200 &&
          ct.includes("text/html") &&
          vary.includes("accept") &&
          link.includes("https://saltanalysis.com/llms.txt") &&
          link.includes("https://saltanalysis.com/llms-full.txt"),
        "GET /ion/ammonium-nh4 (Accept: text/html) -> 200 text/html, Vary: Accept, Link llms.txt & llms-full.txt",
        `status=${res.status} ct=${ct} vary=${vary} link=${link}`
      );
    }

    // 5.2 GET /ion/ammonium-nh4 with Accept: text/html, text/markdown;q=0.5
    {
      const res = await fetch(`${baseUrl}/ion/ammonium-nh4`, {
        headers: { Accept: "text/html, text/markdown;q=0.5" },
        redirect: "manual",
      });
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      const vary = (res.headers.get("vary") || "").toLowerCase();
      assert(
        res.status === 200 && ct.includes("text/html") && vary.includes("accept"),
        "GET /ion/ammonium-nh4 (Accept: text/html, text/markdown;q=0.5) -> 200 text/html (q-value respected)",
        `status=${res.status} ct=${ct} vary=${vary}`
      );
    }

    // 5.3 GET /ion/ammonium-nh4 with Accept: text/markdown
    {
      const res = await fetch(`${baseUrl}/ion/ammonium-nh4`, {
        headers: { Accept: "text/markdown" },
        redirect: "manual",
      });
      const body = await res.text();
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      const vary = (res.headers.get("vary") || "").toLowerCase();
      const xRobots = (res.headers.get("x-robots-tag") || "").toLowerCase();
      const link = res.headers.get("link") || "";
      const tokens = Number(res.headers.get("x-markdown-tokens") || "0");
      assert(
        res.status === 200 &&
          ct.includes("text/markdown") &&
          vary.includes("accept") &&
          xRobots.includes("noindex") &&
          link.includes('<https://saltanalysis.com/ion/ammonium-nh4>; rel="canonical"') &&
          link.includes("https://saltanalysis.com/llms.txt") &&
          link.includes("https://saltanalysis.com/llms-full.txt") &&
          Number.isFinite(tokens) &&
          tokens > 0 &&
          body.startsWith("# Test for Ammonium ion (NH₄⁺)"),
        "GET /ion/ammonium-nh4 (Accept: text/markdown) -> 200 text/markdown, Vary, noindex, canonical+llms Link, H1",
        `status=${res.status} ct=${ct} vary=${vary} xRobots=${xRobots} link=${link} head=${JSON.stringify(body.slice(0, 60))}`
      );
    }

    // 5.4 Explicit .md routes
    for (const mdPath of [
      "/salt/NH%E2%82%84%E2%81%BA%7CCl%E2%81%BB/analysis.md",
      "/salt/nh_4%7Ccl/analysis.md",
      "/index.md",
    ]) {
      const res = await fetch(`${baseUrl}${mdPath}`, { redirect: "manual" });
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      assert(
        res.status === 200 && ct.includes("text/markdown"),
        `GET ${mdPath} -> 200 text/markdown`,
        `status=${res.status} ct=${ct}`
      );
    }

    // Unknown salt .md -> 404
    {
      const res = await fetch(`${baseUrl}/salt/unknown%7Cion/analysis.md`, {
        redirect: "manual",
      });
      assert(res.status === 404, "GET /salt/unknown%7Cion/analysis.md -> 404", `status=${res.status}`);
    }

    // Malformed percent-encoded .md / /api/md paths -> 404 (never 500)
    for (const badPath of [
      "/ion/%E0%A4%A.md",
      "/test/%E0%A4%A.md",
      "/group/%E0%A4%A.md",
      "/identify/%E0%A4%A.md",
      "/ion/%ZZ.md",
      "/api/md?path=/ion/%ZZ",
    ]) {
      const res = await fetch(`${baseUrl}${badPath}`, { redirect: "manual" });
      assert(res.status === 404, `GET ${badPath} -> 404 (never 500)`, `status=${res.status}`);
    }

    // 5.5 GET /salt/nh_4%7Ccl/flow with Accept: text/markdown
    {
      const res = await fetch(`${baseUrl}/salt/nh_4%7Ccl/flow`, {
        headers: { Accept: "text/markdown" },
        redirect: "manual",
      });
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      const xRobots = (res.headers.get("x-robots-tag") || "").toLowerCase();
      assert(
        res.status === 200 &&
          ct.includes("text/html") &&
          xRobots.includes("noindex") &&
          xRobots.includes("follow"),
        "GET /salt/nh_4%7Ccl/flow (Accept: text/markdown) -> 200 text/html, X-Robots-Tag: noindex, follow",
        `status=${res.status} ct=${ct} xRobots=${xRobots}`
      );
    }

    // 5.6 GET /api/hello
    {
      const res = await fetch(`${baseUrl}/api/hello`, { redirect: "manual" });
      const xRobots = (res.headers.get("x-robots-tag") || "").toLowerCase();
      assert(
        res.status === 200 && xRobots.includes("noindex") && xRobots.includes("nofollow"),
        "GET /api/hello -> X-Robots-Tag: noindex, nofollow",
        `status=${res.status} xRobots=${xRobots}`
      );
    }

    // 5.7 GET /salt-analysis-chart.pdf
    {
      const res = await fetch(`${baseUrl}/salt-analysis-chart.pdf`, {
        redirect: "manual",
      });
      const link = res.headers.get("link") || "";
      assert(
        res.status === 200 &&
          link.includes('<https://saltanalysis.com/salt-analysis-chart>; rel="canonical"') &&
          link.includes("https://saltanalysis.com/llms.txt") &&
          link.includes("https://saltanalysis.com/llms-full.txt"),
        "GET /salt-analysis-chart.pdf -> combined Link header with canonical + llms.txt + llms-full.txt",
        `status=${res.status} link=${link}`
      );
    }

    // 5.8 GET /category/cation/Group%20I with Accept: text/markdown
    {
      const res = await fetch(`${baseUrl}/category/cation/Group%20I`, {
        headers: { Accept: "text/markdown" },
        redirect: "manual",
      });
      const loc = res.headers.get("location") || "";
      const locPath = loc ? new URL(loc, baseUrl).pathname : "";
      assert(
        res.status === 301 && locPath === "/group/1",
        "GET /category/cation/Group%20I (Accept: text/markdown) -> 301 to /group/1",
        `status=${res.status} location=${loc}`
      );
    }

    // 5.9 Every saltanalysis.com URL in public/llms.txt resolves 200
    let llmsLinkFailures = [];
    for (const url of llmsUrls) {
      const u = new URL(url);
      const res = await fetch(`${baseUrl}${u.pathname}${u.search}`, {
        redirect: "manual",
      });
      if (res.status !== 200) {
        llmsLinkFailures.push(`${u.pathname} -> ${res.status}`);
      }
    }
    assert(
      llmsLinkFailures.length === 0,
      `All ${llmsUrls.length} saltanalysis.com URLs in public/llms.txt return HTTP 200`,
      llmsLinkFailures.slice(0, 5).join("; ")
    );
  } finally {
    if (server) await stopChild(server.child);
  }
}

// ============================================================================
// 6. Zero-UI-Regression Check (R2)
// ============================================================================
async function verifyZeroUiRegression() {
  console.log("\n=== 6. Zero-UI-Regression Check (R2) ===");

  const diffRes = await runCmd("git", ["diff", "--name-only", "HEAD"]);
  assert(diffRes.code === 0, "git diff --name-only HEAD succeeds", diffRes.stderr);
  const changedFiles = diffRes.stdout
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const styleChanges = changedFiles.filter((f) => f.startsWith("src/styles/"));
  const untrackedStyles = await runCmd("git", ["status", "--porcelain", "src/styles"]);
  assert(
    styleChanges.length === 0 && untrackedStyles.stdout.trim() === "",
    "git diff/status contains zero changes under src/styles/",
    [...styleChanges, untrackedStyles.stdout.trim()].filter(Boolean).join(", ")
  );

  if (SKIP_WORKTREE) {
    console.log("INFO  Skipping HEAD worktree build (--skip-worktree)");
    return;
  }

  const representativeRoutes = [
    { route: "/", htmlRel: "index.html" },
    { route: "/how-to-do-salt-analysis", htmlRel: "how-to-do-salt-analysis.html" },
    { route: "/viva", htmlRel: "viva.html" },
    { route: "/quiz", htmlRel: "quiz.html" },
    { route: "/exam", htmlRel: "exam.html" },
    { route: "/lab", htmlRel: "lab.html" },
    { route: "/salt-analysis-chart", htmlRel: "salt-analysis-chart.html" },
    { route: "/ion/ammonium-nh4", htmlRel: "ion/ammonium-nh4.html" },
    { route: "/test/brown-ring-test", htmlRel: "test/brown-ring-test.html" },
    { route: "/group/zero", htmlRel: "group/zero.html" },
    { route: "/identify/blue-salt", htmlRel: "identify/blue-salt.html" },
    { route: "/salt/nh_4|cl/analysis", htmlRel: "salt/nh_4|cl/analysis.html" },
  ];

  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "saltanalysis-head-"));
  const worktreeDir = path.join(tmpBase, "wt");

  try {
    const addRes = await runCmd("git", ["worktree", "add", "--detach", worktreeDir, "HEAD"]);
    if (addRes.code !== 0) {
      fail("git worktree add HEAD", addRes.stderr || addRes.stdout);
      return;
    }

    fs.symlinkSync(
      path.join(ROOT, "node_modules"),
      path.join(worktreeDir, "node_modules"),
      "dir"
    );

    console.log("INFO  Building clean HEAD worktree for <body> parity check...");
    const headBuild = await runCmd(
      path.join(worktreeDir, "node_modules/.bin/next"),
      ["build"],
      worktreeDir
    );
    assert(headBuild.code === 0, "Clean HEAD worktree next build succeeds", headBuild.stderr || headBuild.stdout);
    if (headBuild.code !== 0) return;

    for (const { route, htmlRel } of representativeRoutes) {
      const curPath = path.join(ROOT, ".next/server/pages", htmlRel);
      const headPath = path.join(worktreeDir, ".next/server/pages", htmlRel);
      if (!fs.existsSync(curPath) || !fs.existsSync(headPath)) {
        fail(`Zero-UI-Regression ${route}`, `Missing HTML (${curPath} / ${headPath})`);
        continue;
      }
      const curBody = stripBodyScripts(extractBody(fs.readFileSync(curPath, "utf8")) || "");
      const headBody = stripBodyScripts(extractBody(fs.readFileSync(headPath, "utf8")) || "");

      if (curBody === headBody && curBody.length > 0) {
        pass(`Zero-UI-Regression <body> identical for ${route}`);
      } else {
        let diffAt = 0;
        while (
          diffAt < curBody.length &&
          diffAt < headBody.length &&
          curBody[diffAt] === headBody[diffAt]
        ) {
          diffAt += 1;
        }
        const ctxStart = Math.max(0, diffAt - 60);
        fail(
          `Zero-UI-Regression <body> changed for ${route}`,
          `first diff at char ${diffAt}: HEAD=${JSON.stringify(headBody.slice(ctxStart, diffAt + 80))} vs CUR=${JSON.stringify(curBody.slice(ctxStart, diffAt + 80))}`
        );
      }
    }
  } finally {
    await runCmd("git", ["worktree", "remove", "--force", worktreeDir]);
    await runCmd("git", ["worktree", "prune"]);
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
}

// ============================================================================
// Main
// ============================================================================
async function main() {
  try {
    await verifyTypeScriptAndBuild();
    const catalog = computeSaltCatalog();
    const datasets = extractContentDatasets();
    verifyJsonLdAndParity();
    const llmsUrls = verifyLlmsFilesStatic(catalog, datasets);
    verifyCrawlerSitemapAndTracing(catalog);
    await verifyLiveHttp(llmsUrls);
    await verifyZeroUiRegression();
  } catch (err) {
    fail("Unhandled verification error", err?.stack || String(err));
  }

  console.log(`\nSummary: ${passedChecks} passed, ${failures.length} failed.`);
  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

await main();
