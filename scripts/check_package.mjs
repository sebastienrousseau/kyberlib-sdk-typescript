// SPDX-FileCopyrightText: 2026 Sebastien Rousseau
// SPDX-License-Identifier: Apache-2.0 OR MIT

// Builds dist/index.js (here, not through the prepack script, which npm
// skips when ignore-scripts is set), packs the package as npm would
// publish it, installs the tarball in an empty project (offline, no install scripts) and imports it by name:
// ESM import, CommonJS require, the "./package.json" subpath, and a
// subpath the exports map does not list, which must be refused. Any
// mismatch exits with status 1.

import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const NAME = "@kyberlib/sdk";
const EXPECTED_FILES = ["LICENSE-APACHE", "LICENSE-MIT", "README.md", "dist/index.js", "package.json", "src/index.ts"];
const CHECKS = [
  ["ESM import", ["--input-type=module", "-e", `import { MLKEM768_EK_LEN, validateEkLength } from "${NAME}"; console.log(MLKEM768_EK_LEN, validateEkLength(new Uint8Array(1184)));`], "1184 true"],
  ["CommonJS require", ["-e", `const m = require("${NAME}"); console.log(m.MLKEM768_EK_LEN, m.validateEkLength(new Uint8Array(1183)));`], "1184 false"],
  ["package.json subpath", ["-e", `console.log(require("${NAME}/package.json").name);`], NAME],
];

function build() {
  execFileSync(process.execPath, [join(ROOT, "scripts", "build.mjs")], { stdio: "inherit" });
}

function pack(dir) {
  const out = execFileSync("npm", ["pack", "--json", "--pack-destination", dir], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
  const [info] = JSON.parse(out);
  const files = info.files.map((f) => f.path).sort();
  if (JSON.stringify(files) !== JSON.stringify(EXPECTED_FILES)) {
    throw new Error(`tarball holds ${JSON.stringify(files)}, expected ${JSON.stringify(EXPECTED_FILES)}`);
  }
  return join(dir, info.filename);
}

function install(dir, tarball) {
  const project = join(dir, "consumer");
  mkdirSync(project);
  writeFileSync(join(project, "package.json"), '{ "name": "consumer", "private": true }\n');
  execFileSync("npm", ["install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", tarball], { cwd: project, stdio: "ignore" });
  return project;
}

function runChecks(project) {
  for (const [label, args, expected] of CHECKS) {
    const got = execFileSync(process.execPath, args, { cwd: project, encoding: "utf8" }).trim();
    if (got !== expected) throw new Error(`${label}: printed "${got}", expected "${expected}"`);
    console.log(`check-package: ${label} OK`);
  }
  const hidden = spawnSync(process.execPath, ["-e", `require("${NAME}/src/index.ts")`], { cwd: project, encoding: "utf8" });
  if (!hidden.stderr.includes("ERR_PACKAGE_PATH_NOT_EXPORTED")) {
    throw new Error(`unlisted subpath was not refused: ${hidden.stderr.trim()}`);
  }
  console.log("check-package: unlisted subpath refused OK");
}

const dir = mkdtempSync(join(tmpdir(), "kyberlib-sdk-pack-"));
try {
  build();
  runChecks(install(dir, pack(dir)));
} catch (err) {
  console.error(`ERROR: ${err.message}`);
  process.exitCode = 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
