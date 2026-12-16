// SPDX-FileCopyrightText: 2026 Sebastien Rousseau
// SPDX-License-Identifier: Apache-2.0 OR MIT

// Dependency-free build. Node runs src/index.ts directly, but it refuses
// to strip types from files under node_modules, so an installed package
// needs JavaScript. This writes dist/index.js: src/index.ts with its
// types removed by Node's own stripTypeScriptTypes. The types ship as
// src/index.ts itself, so there is no generated declaration file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("src/index.ts", root), "utf8");
mkdirSync(new URL("dist/", root), { recursive: true });
writeFileSync(new URL("dist/index.js", root), stripTypeScriptTypes(source));
console.error("build: wrote dist/index.js");
