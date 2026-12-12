<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Architecture

`kyberlib-sdk-typescript` is an experimental preview. It does not wrap
`kyberlib` or `kyberlib-wasm` yet and has no dependencies.

- `src/index.ts` exports `MLKEM768_EK_LEN` (1184) and
  `validateEkLength(ek: Uint8Array): boolean`, which compares
  `ek.byteLength` with that constant.
- `src/index.test.ts` holds the `node:test` cases that `npm test` runs.
- `scripts/lint.mjs` is the dependency-free lint behind `make lint`.
- `fuzz/fuzz_target.js` is a standalone copy of the length check that
  the Fuzz workflow runs on random inputs; it does not import
  `src/index.ts`.

Node.js 22.18 or later runs the TypeScript source directly, so there is
no build step and no compiled output.
