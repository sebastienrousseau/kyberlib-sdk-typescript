<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Security Policy

## Scope

`kyberlib-sdk-typescript` is an experimental preview. Its code checks the
length of an ML-KEM-768 encapsulation key; it performs no ML-KEM operation
and does not call `kyberlib` or `kyberlib-wasm`. Vulnerabilities in the
ML-KEM implementation belong to
[kyberlib](https://github.com/sebastienrousseau/kyberlib/security/policy).

## Supported versions

Only the latest `0.0.x` version on the `main` branch receives fixes.
Nothing is published to npm.

## Reporting a vulnerability

Do not open public issues for security bugs. Report a vulnerability
privately through
[GitHub Security Advisories](https://github.com/sebastienrousseau/kyberlib-sdk-typescript/security/advisories/new),
with a description, the affected version or commit, and a reproducer.

- Acknowledgement: within 48 hours.
- Triage and severity: within 7 days.
- Fix target: within 30 days for critical issues.

## Disclosure

We follow coordinated disclosure: the fix ships first, then a GitHub
Security Advisory is published, crediting the reporter with their
permission.
