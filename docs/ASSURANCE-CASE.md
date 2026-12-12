<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Assurance case

An assurance case is an argument, supported by evidence, that the
software is adequately secure for what it does. This one is short
because the software does very little, and its strongest claim is about
what it does not do.

## What this software is

`kyberlib-sdk-typescript` is an experimental preview. `src/index.ts`
exports one constant, `MLKEM768_EK_LEN` (1184), and one function,
`validateEkLength(ek: Uint8Array): boolean`, which returns
`ek.byteLength === 1184`. It performs no key generation, encapsulation
or decapsulation, holds no secret, does no I/O, has no dependencies and
is not published to npm.

## Threat model

- **Assets.** None of its own. The function sees an ML-KEM-768
  encapsulation key, which is public key material, not a secret.
- **Untrusted input.** The `ek` argument, which a caller may have
  received from a network peer. The threat model assumes its length and
  contents are chosen by an attacker.
- **Attacker goals.** Make the function throw, hang, consume
  unbounded resources, modify the caller's data, or return `true` for
  something the caller then treats as a valid key.
- **Out of scope.** The ML-KEM implementation, which lives in
  [kyberlib](https://github.com/sebastienrousseau/kyberlib) and is not
  called from here; the Node.js runtime; and the caller's own handling
  of keys.

## Input validation

- **What is checked.** Only the byte length: exactly 1,184 bytes is
  accepted, and every other length is rejected. The tests cover 0, 1,
  800 (ML-KEM-512), 1,183, 1,185, 1,568 (ML-KEM-1024) and 2,368 bytes,
  views into a larger `ArrayBuffer`, and `Buffer` inputs.
- **What is not checked.** The FIPS 203 modulus check on the key's
  coefficients. A 1,184-byte array of `0xff` bytes returns `true`, and
  a test pins that behaviour so it cannot change silently. A caller
  must not treat `true` as "this is a valid ML-KEM-768 key".
- **Runtime types.** The parameter type is enforced only by a caller's
  TypeScript compiler. At runtime the function reads `byteLength` from
  whatever it is given: `null` and `undefined` throw a `TypeError`, and
  any other value with a `byteLength` of 1,184 (an `ArrayBuffer`, a
  `Uint16Array` of 592 elements, a plain object) returns `true`.
  JavaScript callers should pass a `Uint8Array`. Rejecting other types
  at runtime is on the [roadmap](ROADMAP.md).

## Common weaknesses and how they are countered

| Weakness | Status in this code |
| :--- | :--- |
| CWE-20, improper input validation | Length is validated exactly; content and runtime type are not, as stated above |
| CWE-400, uncontrolled resource consumption | The check reads one property and compares two numbers: constant time and memory whatever the input size |
| CWE-208, observable timing discrepancy | The function never reads the key's bytes, and the key is public material |
| CWE-471, modification of assumed-immutable data | The function does not write to its input; a test checks the bytes are unchanged |
| CWE-1321, prototype pollution, and injection (CWE-74 family) | Not applicable: no object merging, no strings built from input, no I/O, no `eval` |
| CWE-1395 and CWE-1104, vulnerable or unmaintained third-party components | No runtime or development dependencies; GitHub Actions are pinned by commit SHA and updated by Dependabot; pull requests run dependency review |
| Unsafe language features | ES modules run in strict mode; `make lint` rejects TypeScript syntax that Node cannot strip (such as `enum` and `namespace`), so the shipped source is the source that runs |

## The evidence

- **Tests.** 7 `node:test` cases in `src/index.test.ts`, run by
  `npm test` in CI on Node.js 22.18.0, 22 and 24 for every pull
  request and push to `main`.
- **Coverage.** Node's built-in coverage measures `src/index.ts` at
  100% lines, 100% branches and 100% functions. `npm test` fails below
  95% lines, 90% branches or 95% functions.
- **Lint.** `make lint` checks SPDX headers and syntax of every tracked
  source file and fails on any finding. It is not a type checker.
- **Static analysis.** CodeQL scans the TypeScript and the GitHub
  Actions workflows on every pull request, push to `main` and weekly.
- **Fuzzing.** The Fuzz workflow runs `fuzz/fuzz_target.js` on 10,000
  random inputs per pull request. That target is a standalone copy of
  the length check and does not import `src/index.ts`, so it is weak
  evidence about the shipped function.
- **Supply chain.** REUSE 3.3 lint, OpenSSF Scorecard, branch
  protection with required checks and signed commits on `main`.

## What this case does not claim

- It does not claim any cryptographic property. There is no ML-KEM
  code here.
- It does not claim that a `true` result means a key is valid.
- It does not claim independent review. The project has one
  maintainer, and no third party has audited it.

## Reporting a problem with this case

If you can find an input that breaks a claim above, report it as a
vulnerability through [`SECURITY.md`](../SECURITY.md).
