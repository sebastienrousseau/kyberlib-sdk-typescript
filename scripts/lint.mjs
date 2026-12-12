// SPDX-FileCopyrightText: 2026 Sebastien Rousseau
// SPDX-License-Identifier: Apache-2.0 OR MIT

// Dependency-free lint for the tracked source files. Any finding fails
// the run with exit status 1. It checks that every source file:
//   - carries SPDX-FileCopyrightText and SPDX-License-Identifier lines;
//   - parses: TypeScript through Node's strip-only mode, which also
//     rejects syntax that needs a transform (enum, namespace,
//     parameter properties); JavaScript through `node --check`;
//     Python through `ast.parse`.
// It is not a type checker: Node strips types without checking them.

import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";

const SOURCE_DIRS = ["src", "fuzz", "scripts", ".clusterfuzzlite", "Makefile"];
const HEADER_LINES = 5;
const REQUIRED_TAGS = ["SPDX-FileCopyrightText:", "SPDX-License-Identifier:"];

function trackedSources() {
  const out = execFileSync("git", ["ls-files", "--", ...SOURCE_DIRS], { encoding: "utf8" });
  return out.split("\n").filter(Boolean);
}

function headerErrors(path, text) {
  const head = text.split("\n").slice(0, HEADER_LINES).join("\n");
  return REQUIRED_TAGS.filter((tag) => !head.includes(tag)).map((tag) => `${path}: missing ${tag} in the first ${HEADER_LINES} lines`);
}

function runChecker(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8" });
  return result.status === 0 ? null : (result.stderr || result.stdout).trim();
}

function syntaxError(path, text) {
  if (path.endsWith(".ts")) {
    try {
      stripTypeScriptTypes(text);
      return null;
    } catch (err) {
      return `${err.code}: ${err.message.split("\n")[0]}`;
    }
  }
  if (path.endsWith(".js") || path.endsWith(".mjs")) return runChecker(process.execPath, ["--check", path]);
  if (path.endsWith(".py")) return runChecker("python3", ["-c", "import ast, sys; ast.parse(open(sys.argv[1], encoding='utf-8').read(), sys.argv[1])", path]);
  return null;
}

function lintFile(path) {
  const text = readFileSync(path, "utf8");
  const errors = headerErrors(path, text);
  const syntax = syntaxError(path, text);
  if (syntax) errors.push(`${path}: ${syntax}`);
  return errors;
}

const files = trackedSources();
const errors = files.flatMap(lintFile);
for (const err of errors) console.error(`ERROR: ${err}`);
if (errors.length > 0) process.exit(1);
console.log(`lint: OK (${files.length} files: SPDX headers and syntax)`);
