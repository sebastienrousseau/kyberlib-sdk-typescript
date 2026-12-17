<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

<p align="center">
  <img src="https://cloudcdn.pro/kyberlib/v1/logos/kyberlib.svg" alt="kyberlib-sdk-typescript logo" width="128" />
</p>

<h1 align="center">kyberlib-sdk-typescript</h1>

<p align="center">
  Experimental preview: checks the length of an ML-KEM-768 encapsulation key in TypeScript. It does not call kyberlib-wasm yet and is not published to npm.
</p>

<p align="center">
  <a href="https://github.com/sebastienrousseau/kyberlib-sdk-typescript/actions"><img src="https://img.shields.io/github/actions/workflow/status/sebastienrousseau/kyberlib-sdk-typescript/ci.yml?style=for-the-badge&logo=github" alt="Build" height="28" /></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/sebastienrousseau/kyberlib-sdk-typescript"><img src="https://img.shields.io/ossf-scorecard/github.com/sebastienrousseau/kyberlib-sdk-typescript?style=for-the-badge&label=OpenSSF%20Scorecard&logo=openssf" alt="OpenSSF Scorecard" height="28" /></a>
  <a href="#license"><img src="https://img.shields.io/badge/license-Apache--2.0%20OR%20MIT-blue.svg?style=for-the-badge" alt="License: Apache-2.0 OR MIT" height="28" /></a>
  <a href="#requirements"><img src="https://img.shields.io/badge/Node-22.18%2B-93450a.svg?style=for-the-badge&logo=nodedotjs" alt="Minimum Node.js version: 22.18" height="28" /></a>
</p>

---

`kyberlib-sdk-typescript` is an experimental preview of a TypeScript API
for the [kyberlib](https://github.com/sebastienrousseau/kyberlib) FIPS 203
ML-KEM family. Today its code exports one constant and one function: it
checks whether a byte array has the length of an ML-KEM-768 encapsulation
key (1,184 bytes). It performs no key generation, encapsulation or
decapsulation, has no dependencies, and is not published to npm.

---

## Contents

**Getting started**

- [Install](#install): build from source
- [Requirements](#requirements): toolchain floor, platforms
- [Quick Start](#quick-start): check a key length

**The kyberlib ecosystem**

- [The kyberlib ecosystem](#the-kyberlib-ecosystem): the library, its bindings and the previews

**Library reference**

- [Capabilities at a glance](#capabilities-at-a-glance): what exists and what is planned
- [Ecosystem comparison](#ecosystem-comparison): none for this preview
- [Benchmarks](#benchmarks): none for this preview
- [Features](#features): the exported API
- [Configuration](#configuration): none
- [Examples](#examples): runnable examples

**Operational**

- [When not to use kyberlib-sdk-typescript](#when-not-to-use-kyberlib-sdk-typescript): limitations
- [Development](#development): make targets and CI
- [Security](#security): reporting and posture
- [Documentation](#documentation): reference docs
- [Stability guarantees](#stability-guarantees): SemVer policy
- [License](#license)

---

## Install

### From source

The package is not on npm. Clone the repository and run its tests:

```sh
git clone https://github.com/sebastienrousseau/kyberlib-sdk-typescript.git
cd kyberlib-sdk-typescript
npm test
```

Node.js runs `src/index.ts` directly, so the tests need no build and
nothing to install. `npm pack` builds `dist/index.js` (Node's type
stripping of `src/index.ts`) and packs it with `src/index.ts`, which
serves as the type declarations. `make check-package` installs that
tarball in an empty project and imports it by name.

---

## Requirements

Node.js 22.18 or later, the first release that runs TypeScript source
without a flag. Node.js 20.20.2 and 22.17.1 reject `src/index.ts` with
`ERR_UNKNOWN_FILE_EXTENSION`. The
tests pass on Node.js 22.18.0, 22.23.4, 24.23.0 and 26.13.1 on Linux;
CI runs them on Node.js 22.18.0, 22 and 24 on Ubuntu. Browsers and other
platforms are untested.

---

## Quick Start

From the repository root, save this as `quickstart.ts`:

```ts
import { MLKEM768_EK_LEN, validateEkLength } from "./src/index.ts";

console.log(MLKEM768_EK_LEN); // 1184
console.log(validateEkLength(new Uint8Array(1184))); // true
console.log(validateEkLength(new Uint8Array(1183))); // false
```

Run it with `node quickstart.ts`. The import uses the file path because
the package is not published to npm. A project that installs a packed
tarball imports `@kyberlib/sdk` instead, from ESM or CommonJS.

---

## The kyberlib ecosystem

kyberlib is one library and the tools built around it, all at version
0.0.26. `kyberlib`, `kyberlib-simd` and `kyberlib-wasm` are on crates.io.
`kyberlib-hybrid` and `kyberlib-pkcs8` are complete but stay
unpublished until the third-party audit. The CLI, the C library and the
two SDKs are experimental previews: built from source, not published,
and smaller than the library, as each row says.

| Component | Purpose | Use case |
| :--- | :--- | :--- |
| [`kyberlib`](https://github.com/sebastienrousseau/kyberlib/tree/main/crates/kyberlib) | FIPS 203 ML-KEM-512, -768 and -1024; typed `KemCore` API; optional `fips` backend. On crates.io | Any Rust program that needs post-quantum key exchange |
| [`kyberlib-wasm`](https://github.com/sebastienrousseau/kyberlib/tree/main/crates/kyberlib-wasm) | `wasm-bindgen` bindings for ML-KEM-768. On crates.io; no npm package | Browsers, Node.js, Deno, Cloudflare Workers |
| [`kyberlib-hybrid`](https://github.com/sebastienrousseau/kyberlib/tree/main/crates/kyberlib-hybrid) | RFC 10024 TLS hybrid groups X25519MLKEM768, SecP256r1MLKEM768 and SecP384r1MLKEM1024, and the X-Wing KEM. Unpublished until the audit | TLS stacks; HPKE-style protocols that need one hybrid secret |
| [`kyberlib-pkcs8`](https://github.com/sebastienrousseau/kyberlib/tree/main/crates/kyberlib-pkcs8) | RFC 9935 PKCS#8, SubjectPublicKeyInfo and PEM, including encrypted PKCS#8. Unpublished until the audit | Key files that OpenSSL 3.5 reads and writes |
| [`kyberlib-cli`](https://github.com/sebastienrousseau/kyberlib-cli) | Experimental preview: runs an ML-KEM-768 round trip, and all three parameter sets in an interactive terminal UI. Build from source | Trying kyberlib from a terminal |
| [`kyberlib-c`](https://github.com/sebastienrousseau/kyberlib-c) | Experimental preview: a C ABI with one function, which checks that an ML-KEM-768 encapsulation key is 1,184 bytes long (no FIPS 203 modulus check yet). Build from source | Early C integration testing |
| [`kyberlib-sdk-python`](https://github.com/sebastienrousseau/kyberlib-sdk-python) | Experimental preview: checks ML-KEM-768 key lengths in pure Python; it does not call kyberlib yet. Build from source | Following the Python API as it takes shape |
| [`kyberlib-sdk-typescript`](https://github.com/sebastienrousseau/kyberlib-sdk-typescript) | Experimental preview: checks ML-KEM-768 key lengths in TypeScript; it does not call `kyberlib-wasm` yet. Build from source | Following the TypeScript API as it takes shape |
| [kyberlib.com](https://kyberlib.com/) | Project website ([source](https://github.com/sebastienrousseau/kyberlib.github.io)) | Guides, security notes and the changelog |
| [docs.kyberlib.com](https://docs.kyberlib.com/kyberlib/index.html) | API reference for every crate in the workspace | Looking up types and functions |

---

## Capabilities at a glance

| Area | Capability | Status |
| :--- | :--- | :--- |
| ML-KEM-768 key length | `validateEkLength(ek)` returns `true` when `ek` is 1,184 bytes | Available |
| ML-KEM operations | Key generation, encapsulation and decapsulation through `kyberlib-wasm` | Planned |
| ML-KEM-512 and ML-KEM-1024 | Any support | Planned |
| Tests | `node:test` cases for `validateEkLength`, run by `npm test` and CI with a coverage floor (95% lines, 90% branches) | Active |
| Fuzzing | The Fuzz workflow runs `fuzz/fuzz_target.js`, a copy of the length check, on 10,000 random inputs per pull request; it does not import `src/index.ts` | Active |

---

## Ecosystem comparison

None. A key-length check has nothing to compare with other ML-KEM
libraries. For the library itself, see
[kyberlib docs/COMPARISON.md](https://github.com/sebastienrousseau/kyberlib/blob/main/docs/COMPARISON.md).

---

## Benchmarks

None were run for this preview. For the library itself, see
[kyberlib docs/BENCHMARKS.md](https://github.com/sebastienrousseau/kyberlib/blob/main/docs/BENCHMARKS.md).

---

## Features

`src/index.ts` exports:

- `MLKEM768_EK_LEN`: the number `1184`, the byte length of an ML-KEM-768
  encapsulation key.
- `validateEkLength(ek: Uint8Array): boolean`: `true` when
  `ek.byteLength` is 1,184, otherwise `false`.

The package has no runtime or development dependencies.

---

## Configuration

None. There are no options and no build step.

---

## Examples

- [Quick Start](#quick-start) above.
- [`src/index.test.ts`](src/index.test.ts): the tests, run with `npm test`.

---

## When not to use kyberlib-sdk-typescript

- For any cryptographic operation. This preview performs none; use
  [kyberlib](https://github.com/sebastienrousseau/kyberlib) from Rust or
  [kyberlib-wasm](https://github.com/sebastienrousseau/kyberlib/tree/main/crates/kyberlib-wasm)
  from JavaScript.
- To validate an encapsulation key. `validateEkLength` checks the length
  only, not the FIPS 203 modulus check on the key's coefficients.
- From npm. The package is not published there; you would have to
  pack it yourself.
- In production. It is `0.0.26`, pre-1.0, experimental and not
  independently audited.

---

## Development

```bash
make ci          # make lint, make test, then make check-docs
make lint        # SPDX headers and syntax of every source file
make test        # print the Node.js version, then npm test with coverage
make check-package  # pack, install the tarball, import it by name
make check-docs  # README headings, PR template sync, version carriers
```

`npm test` fails if coverage of `src/` drops below 95% of lines, 90%
of branches or 95% of functions. CI also runs markdownlint, REUSE lint,
CodeQL and, on pull requests, dependency review, the DCO sign-off check
and the fuzz workflow. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the
test policy and review standards.

---

## Security

Report vulnerabilities according to [`SECURITY.md`](SECURITY.md).

---

## Documentation

- [`DEVELOPMENT.md`](DEVELOPMENT.md)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- [`docs/ASSURANCE-CASE.md`](docs/ASSURANCE-CASE.md)
- [`docs/ROADMAP.md`](docs/ROADMAP.md)
- [`docs/VERIFYING.md`](docs/VERIFYING.md): check a release's checksum, signed tag and archive
- [`GOVERNANCE.md`](GOVERNANCE.md)
- [`CHANGELOG.md`](CHANGELOG.md)
- [`CONTRIBUTING.md`](CONTRIBUTING.md)

---

## Stability guarantees

`0.0.x` SemVer: the patch version is the breaking axis until `1.0.0`.

---

## License

Dual-licensed under either of [Apache-2.0](LICENSE-APACHE) or [MIT](LICENSE-MIT).

### Independence disclaimer

kyberlib is an independent open-source project maintained in a personal capacity. It is not affiliated with or endorsed by any employer.
