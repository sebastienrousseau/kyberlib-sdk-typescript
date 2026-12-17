<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Contributing to kyberlib-sdk-typescript

Thank you for considering a contribution. Contributions follow
[`AGENTS.md`](AGENTS.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

`kyberlib-sdk-typescript` is an experimental preview: today it checks
the length of an ML-KEM-768 encapsulation key and nothing more (see
[`docs/ROADMAP.md`](docs/ROADMAP.md)). Bugs and feature requests go to
the [issue tracker](https://github.com/sebastienrousseau/kyberlib-sdk-typescript/issues/new/choose);
security issues go to [`SECURITY.md`](SECURITY.md), never a public issue.

## Getting set up

You need Node.js 22.18 or later, Python 3 and `make`. There is nothing
to install: the package has no dependencies, and Node.js runs the
TypeScript source directly.

```sh
git clone https://github.com/sebastienrousseau/kyberlib-sdk-typescript.git
cd kyberlib-sdk-typescript
make ci
```

## Running the checks

| Command | What it does |
| :--- | :--- |
| `make test` (or `npm test`) | Runs the `node:test` suite in `src/index.test.ts` with Node's built-in coverage; fails below 95% line, 90% branch or 95% function coverage of `src/` |
| `make lint` (or `npm run lint`) | Fails when a tracked file under `src/`, `fuzz/`, `scripts/` or `.clusterfuzzlite/`, or the `Makefile`, lacks its SPDX header or does not parse; TypeScript must use only syntax Node can strip |
| `make check-package` | Builds `dist/index.js`, packs the package, installs the tarball in an empty project and imports `@kyberlib/sdk` from ESM and CommonJS |
| `make check-docs` | Checks the README headings, the PR template copy and that the version carriers agree |
| `make ci` | Runs `make lint`, `make test`, `make check-package` and `make check-docs` |

CI runs the same commands on every pull request, together with
markdownlint, REUSE lint, CodeQL, dependency review, the fuzz workflow
and the sign-off check below. Any failure, including a coverage drop
below the floor, fails the pull request.

`make lint` is not a type checker: Node strips TypeScript types without
checking them, and the project has no TypeScript compiler dependency.

## Test policy

- **New or changed behaviour needs a test in the same pull request.**
  A test added "in a follow-up" does not count.
- **A bug fix comes with a test that fails before the fix and passes
  after it.** Say in the pull request that you saw it fail.
- Tests use Node's built-in `node:test` and `node:assert/strict`; do
  not add a test framework.
- The coverage floor is a floor, not a target: do not lower it to make
  a change pass.

## Code review standards

Every change reaches `main` through a pull request; nobody pushes to
`main` directly. Before merging, the reviewer (today the project lead,
see [`GOVERNANCE.md`](GOVERNANCE.md)) checks that:

- all required CI checks are green;
- the change does what its description says, and behaviour changes
  have tests as the test policy requires;
- documentation (README, `docs/`, `CHANGELOG.md`) describes only what
  the code does after the change;
- no dependency is added without the maintainer's explicit approval;
- input from callers is still validated before use, and no secret or
  key material is logged or written out;
- functions stay small: cyclomatic complexity of 10 or less and 60
  lines or less;
- every commit is signed off (see below) and the commit messages follow
  Conventional Commits.

There is one maintainer, so the project lead's own pull requests are
merged on green CI without a second reviewer. That is recorded in
[`GOVERNANCE.md`](GOVERNANCE.md) rather than hidden.

## Signing off your work

Every commit must carry a `Signed-off-by` line. Add one automatically:

```sh
git commit -s
```

To sign off commits you have already made on your branch:

```sh
git rebase --signoff main
```

The line certifies the [Developer Certificate of Origin](DCO): in
short, that you wrote the change or have the right to submit it under
this project's licence, and that your sign-off is part of a public
record.

The `DCO sign-off` CI job checks every commit a pull request adds.
Commits by bots (author names ending in `[bot]`, such as Dependabot)
are exempt, because they cannot sign off.

Branch protection also requires signed commits on `main`; see
[GitHub's guide to commit signature verification](https://docs.github.com/en/authentication/managing-commit-signature-verification).

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/): for
example `feat: ...`, `fix: ...`, `docs: ...`, `chore: ...`. Explain in
the body what was wrong and why the change is right.

## Dependencies

The package has no runtime or development dependencies, and that is
deliberate. A new dependency of any kind needs the maintainer's
explicit approval before the pull request is opened.
