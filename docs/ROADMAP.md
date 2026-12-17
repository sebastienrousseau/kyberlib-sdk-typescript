<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Roadmap

This is the intended order of work for the next year. It is a plan,
not a promise: there is one maintainer (see
[`GOVERNANCE.md`](../GOVERNANCE.md)), and the order can change when
[kyberlib](https://github.com/sebastienrousseau/kyberlib) does.

## Where this is

An experimental preview at `0.0.27`. The code exports
`MLKEM768_EK_LEN` and `validateEkLength`, which checks that a byte
array is 1,184 bytes long. It has no dependencies, performs no ML-KEM
operation and is not published to npm.

## The order

**1. Reject non-`Uint8Array` input at runtime.** Today the function
returns `true` for any value whose `byteLength` is 1,184 (see the
[assurance case](ASSURANCE-CASE.md)). A runtime type check closes that
gap for JavaScript callers.

**2. Fuzz the shipped function.** `fuzz/fuzz_target.js` is a copy of
the length check. It should import `src/index.ts` so the fuzz workflow
exercises the code that ships.

**3. ML-KEM-768 operations through `kyberlib-wasm`.** Key generation,
encapsulation and decapsulation, calling the
[`kyberlib-wasm`](https://github.com/sebastienrousseau/kyberlib/tree/main/crates/kyberlib-wasm)
bindings rather than reimplementing ML-KEM in TypeScript. This depends
on an npm package for `kyberlib-wasm`, which does not exist yet, and
adds the project's first dependency.

**4. The FIPS 203 encapsulation key check.** Once the WebAssembly
backend is in place, validate keys with the library's modulus check
instead of length alone.

**5. Publish to npm.** Only after the steps above, with provenance
attached to the published package.

## What is deliberately absent

- **A pure TypeScript ML-KEM implementation.** The implementation
  lives in kyberlib, where it is tested against the NIST ACVP vectors.
  A second implementation would be a second thing to audit.
- **ML-KEM-512 and ML-KEM-1024** until `kyberlib-wasm` exposes them.
