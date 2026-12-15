# Changelog

## [Unreleased]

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

### Changed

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
