import fs from "fs";
import os from "os";
import path from "path";
import Module from "module";
import { execFileSync } from "child_process";
import { createRequire } from "module";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const srcDir = path.join(repoRoot, "src");
const publicDir = path.join(repoRoot, "public");

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "saltanalysis-ai-docs-"));
const outDir = path.join(tmpDir, "out");
const tsconfigPath = path.join(tmpDir, "tsconfig.json");
const ambientDtsPath = path.join(tmpDir, "ambient.d.ts");

const origResolveFilename = Module._resolveFilename;

try {
  fs.writeFileSync(
    ambientDtsPath,
    'declare module "*.css" { const classes: Record<string, string>; export default classes; }\n',
    "utf8"
  );

  const tsconfig = {
    compilerOptions: {
      target: "ES2020",
      lib: ["dom", "dom.iterable", "esnext"],
      module: "commonjs",
      moduleResolution: "node",
      resolveJsonModule: true,
      esModuleInterop: true,
      skipLibCheck: true,
      strict: false,
      jsx: "react-jsx",
      noEmit: false,
      rootDir: srcDir,
      outDir,
      baseUrl: repoRoot,
      typeRoots: [path.join(repoRoot, "node_modules", "@types")],
      paths: {
        "@/*": ["src/*"],
      },
    },
    files: [ambientDtsPath, path.join(srcDir, "lib", "markdown.ts")],
  };

  fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2), "utf8");

  const tscBin = require.resolve("typescript/bin/tsc");
  execFileSync(process.execPath, [tscBin, "-p", tsconfigPath], {
    cwd: repoRoot,
    stdio: "inherit",
  });

  Module._resolveFilename = function patchedResolve(request, parent, isMain, options) {
    if (typeof request === "string" && request.startsWith("@/")) {
      const mapped = path.join(outDir, request.slice(2));
      return origResolveFilename.call(this, mapped, parent, isMain, options);
    }
    return origResolveFilename.call(this, request, parent, isMain, options);
  };

  const compiledMarkdownPath = path.join(outDir, "lib", "markdown.js");
  const { buildLlmsTxt, buildLlmsFullTxt } = require(compiledMarkdownPath);

  const llmsTxt = buildLlmsTxt();
  const llmsFullTxt = buildLlmsFullTxt();

  const llmsPath = path.join(publicDir, "llms.txt");
  const llmsFullPath = path.join(publicDir, "llms-full.txt");

  fs.writeFileSync(llmsPath, llmsTxt, "utf8");
  fs.writeFileSync(llmsFullPath, llmsFullTxt, "utf8");

  console.log(
    `Generated public/llms.txt (${Buffer.byteLength(llmsTxt, "utf8")} bytes) and public/llms-full.txt (${Buffer.byteLength(llmsFullTxt, "utf8")} bytes)`
  );
} finally {
  Module._resolveFilename = origResolveFilename;
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
