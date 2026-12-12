<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Development

Requires Node.js 22.18 or later and Python 3.

- `make lint`: runs `scripts/lint.mjs`, which fails when a tracked
  source file lacks its SPDX header or does not parse. TypeScript is
  parsed with Node's strip-only mode, so syntax Node cannot strip
  (`enum`, `namespace`) fails. It does not type-check.
- `make test`: prints the Node.js version, then runs `npm test`
  (`node --test` on `src/index.test.ts` with Node's built-in coverage,
  failing below 95% lines, 90% branches or 95% functions of `src/`).
- `make check-docs`: checks README headings, the PR template copy and
  that `package.json`, `CITATION.cff` and `CHANGELOG.md` agree on the
  version.
- `make ci`: runs `make lint`, `make test`, then `make check-docs`.

CI additionally runs markdownlint, REUSE lint and CodeQL, and on pull
requests dependency review, the DCO sign-off check and the fuzz
workflow.
