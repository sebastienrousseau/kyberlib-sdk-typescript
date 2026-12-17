# Changelog

## [Unreleased]

### Fixed

- `KEYS.asc` lists the two ECDSA signing keys registered on GitHub.
  It lacked the one that signs `v0.0.26` and `v0.0.27`, so
  `git verify-tag` against it failed for both tags.

## [0.0.27] - 2026-12-17

### Fixed

- Release notes list every pull request merged since the previous tag
  (title, author and link, from the GitHub API) instead of one
  "Lockstep release" line, and the checksums include `SHA256SUMS`
  itself, as the release standard requires. `make check-docs` and CI
  run `scripts/test_release_notes.py`. The 0.0.25 and 0.0.26 release
  notes were corrected by hand.

### Changed

- Version 0.0.27, in lockstep with the kyberlib family.

## [0.0.26] - 2026-12-17

### Added

- **Coverage gate**: `npm test` measures coverage with Node's built-in
  coverage and fails below 95% lines, 90% branches or 95% functions.
- **Lint**: `make lint` and a CI Lint job check SPDX headers and that
  every source file parses.
- **DCO**: the `DCO` file and a CI job that requires `Signed-off-by`
  on every non-bot commit in a pull request.
- **Tests**: edge cases for `Buffer` inputs, views into a larger
  buffer, content-independence and input immutability.
- **Governance and assurance**: roles, access continuity and bus
  factor in `GOVERNANCE.md`; test policy, review standards and
  sign-off in `CONTRIBUTING.md`; `docs/ASSURANCE-CASE.md`;
  `docs/ROADMAP.md`; reporter credit in `SECURITY.md`.
- **Package entry points**: `package.json` gains an `exports` map (`.`
  and `./package.json`), `main`, `types` and `files`. `npm pack` builds
  `dist/index.js` with `scripts/build.mjs`, which strips the types from
  `src/index.ts` using Node itself, because Node will not run TypeScript
  from `node_modules`; `src/index.ts` ships as the type declarations.
  `make check-package` and CI install the packed tarball and import it by
  name from ESM and CommonJS. No dependency is added.
- **Release verification**: `docs/VERIFYING.md` shows how to check a
  release's `SHA256SUMS`, its SSH-signed tag against `KEYS.asc`, and that
  the source archive is `git archive` of the tagged commit.

### Changed

- **Version 0.0.26**: `package.json`, `CITATION.cff` and the release
  workflow's dry-run version move from 0.0.25 to 0.0.26, in step with
  kyberlib 0.0.26.
- Source files carry SPDX copyright and licence headers.

## [0.0.25] - 2026-12-12

This release is an experimental preview. It is not published to npm.

### Changed

- **Version**: `0.0.25`, matching the kyberlib ecosystem. This package
  has no kyberlib or kyberlib-wasm dependency; its code checks the
  ML-KEM-768 encapsulation key length (1,184 bytes) and nothing more.
- **README and docs**: every statement now describes the code as it
  is. Removed the npm install method and npm badge (the package is not
  on npm), the claim of an SDK backed by kyberlib-wasm, the ML-KEM-512,
  -768 and -1024 "Supported" row, and the demo GIF served from
  raw.githubusercontent.com. The minimum Node.js version is 22.18, the
  first release that runs the TypeScript source without a flag.
- **Ecosystem section**: replaced with the shared kyberlib ecosystem
  table.
- **Security policy**: states the scope, disclosure process and
  response times.

### Added

- **Tests**: `node:test` cases for `validateEkLength`, run by
  `npm test`, `make ci`, pre-commit and CI on Node 22.18.0, 22 and 24.
  `npm test` previously found no test files.
- **Supply chain**: Dependabot for GitHub Actions, npm and Docker;
  CodeQL for Actions and TypeScript; the devcontainer base image
  pinned by digest.
- **Independence disclaimer** in the README.

### Fixed

- Pre-commit hooks and the devcontainer called Rust tooling
  (`cargo`, `make clippy`) that this repository does not have.
- The bug report template pointed at kyberlib's advisories and asked
  for Rust versions.

## [0.0.18] - 2026-12-04

### Added

- **In lockstep with kyberlib 0.0.18**: Initial kyberlib-sdk-typescript release aligned with the kyberlib FIPS 203 ML-KEM family.
- **ClusterFuzzLite & compliance**: Added continuous fuzzing, OpenSSF Scorecard, and sebastienrousseau/standards L2 gates.
