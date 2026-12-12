<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

<p align="center">
  <img src="https://cloudcdn.pro/kyberlib/v1/logos/kyberlib.svg" alt="kyberlib-sdk-typescript logo" width="128" />
</p>

<h1 align="center">kyberlib-sdk-typescript</h1>

<p align="center">
  TypeScript and Node.js/Browser SDK for FIPS 203 ML-KEM backed by kyberlib-wasm.
</p>

<p align="center">
  <a href="https://github.com/sebastienrousseau/kyberlib-sdk-typescript/actions"><img src="https://img.shields.io/github/actions/workflow/status/sebastienrousseau/kyberlib-sdk-typescript/ci.yml?style=for-the-badge&logo=github" alt="Build" height="28" /></a>
  <a href="https://www.npmjs.com/package/@kyberlib/sdk"><img src="https://img.shields.io/npm/v/@kyberlib/sdk.svg?style=for-the-badge&color=fc8d62&logo=typescript" alt="Registry" height="28" /></a>
  <a href="https://github.com/sebastienrousseau/kyberlib-sdk-typescript#documentation"><img src="https://img.shields.io/badge/docs-reference-66c2a5?style=for-the-badge&labelColor=555555" alt="Docs" height="28" /></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/sebastienrousseau/kyberlib-sdk-typescript"><img src="https://img.shields.io/ossf-scorecard/github.com/sebastienrousseau/kyberlib-sdk-typescript?style=for-the-badge&label=OpenSSF%20Scorecard&logo=openssf" alt="OpenSSF Scorecard" height="28" /></a>
  <a href="#license"><img src="https://img.shields.io/badge/license-Apache--2.0%20OR%20MIT-blue.svg?style=for-the-badge" alt="License: Apache-2.0 OR MIT" height="28" /></a>
  <a href="DEVELOPMENT.md"><img src="https://img.shields.io/badge/Node-20%2B-93450a.svg?style=for-the-badge&logo=typescript" alt="Minimum Node.js version: 20" height="28" /></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/sebastienrousseau/kyberlib-sdk-typescript/main/.github/demo.gif" alt="kyberlib-sdk-typescript terminal demo" width="100%" />
</p>

---

## Contents

**Getting started**

- [Install](#install): package installation
- [Requirements](#requirements): toolchain floor, platforms
- [Quick Start](#quick-start): minimal runnable example

**The kyberlib-sdk-typescript ecosystem**

- [The kyberlib-sdk-typescript ecosystem](#the-kyberlib-sdk-typescript-ecosystem): sibling crates and SDKs

**Library reference**

- [Capabilities at a glance](#capabilities-at-a-glance): supported operations
- [Ecosystem comparison](#ecosystem-comparison): comparison matrix
- [Benchmarks](#benchmarks): reference performance
- [Features](#features): capability list
- [Configuration](#configuration): toolchain and build options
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

### As a library

```sh
npm install @kyberlib/sdk
```

---

## Requirements

Minimum Node.js version: 20 on Linux, macOS, and Windows.

---

## Quick Start

```ts
import { validateEkLength } from "@kyberlib/sdk";
validateEkLength(new Uint8Array(1184));
```

---

## The kyberlib-sdk-typescript ecosystem

Part of the [kyberlib](https://github.com/sebastienrousseau/kyberlib) FIPS 203 ML-KEM family.

| Component | Purpose | Use case |
| :--- | :--- | :--- |
| [kyberlib](https://github.com/sebastienrousseau/kyberlib) | Pure-Rust FIPS 203 ML-KEM core | Rust applications and libraries |
| [kyberlib-cli](https://github.com/sebastienrousseau/kyberlib-cli) | FIPS 203 ML-KEM CLI | Terminal and CI workflows |
| [kyberlib-c](https://github.com/sebastienrousseau/kyberlib-c) | C-FFI `cdylib` and headers | C/C++ and system libraries |
| [kyberlib-sdk-python](https://github.com/sebastienrousseau/kyberlib-sdk-python) | Python SDK | Python services |
| [kyberlib-sdk-typescript](https://github.com/sebastienrousseau/kyberlib-sdk-typescript) | TypeScript SDK | Node.js and browser apps |

---

## Capabilities at a glance

| Area | Capability | Status |
| :--- | :--- | :--- |
| FIPS 203 ML-KEM | ML-KEM-512, -768, -1024 | Supported |
| Fuzzing | ClusterFuzzLite PR gate | Active |

---

## Ecosystem comparison

See [kyberlib docs/COMPARISON.md](https://github.com/sebastienrousseau/kyberlib/blob/main/docs/COMPARISON.md).

---

## Benchmarks

See [kyberlib docs/BENCHMARKS.md](https://github.com/sebastienrousseau/kyberlib/blob/main/docs/BENCHMARKS.md).

---

## Features

Pure-Rust FIPS 203 ML-KEM interoperability across targets.

---

## Configuration

Standard toolchain configuration via manifest and `Makefile`.

---

## Examples

See tests and `fuzz/` targets in this repository.

---

## When not to use kyberlib-sdk-typescript

Pre-1.0 (`0.0.18`); not yet independently audited.

---

## Development

```bash
make ci
make check-docs
```

---

## Security

Report vulnerabilities according to [`SECURITY.md`](SECURITY.md).

---

## Documentation

- [`DEVELOPMENT.md`](DEVELOPMENT.md)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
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
