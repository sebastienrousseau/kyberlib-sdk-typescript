<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Development

Requires Node.js 22.18 or later and Python 3.

- `make test`: prints the Node.js version, then runs `npm test`
  (`node --test src/index.test.ts`).
- `make check-docs`: checks README headings, the PR template copy and
  that `package.json`, `CITATION.cff` and `CHANGELOG.md` agree on the
  version.
- `make ci`: runs `make test`, then `make check-docs`.

CI additionally runs markdownlint, REUSE lint and CodeQL, and on pull
requests dependency review and the fuzz workflow.
