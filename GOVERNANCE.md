<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Governance

## Roles and responsibilities

| Role | Held by | Responsible for |
| :--- | :--- | :--- |
| Project lead | Sebastien Rousseau | Reviewing and merging changes, cutting releases, responding to vulnerability reports, and deciding scope |
| Contributor | Anyone opening a pull request | The change they propose, the tests that go with it, and the `Signed-off-by` line on each commit |

There is no separate reviewer, release-manager or security-officer
role today, because there is one maintainer. Where this document names
a responsibility, the project lead holds it.

## Decision making

Changes arrive as pull requests and are merged by the project lead
once the required CI checks are green. Disagreements are settled in the
pull request or the issue that prompted it. There is no voting
procedure, because there is no second voter: see [Bus factor](#bus-factor).

This repository is an experimental preview of a TypeScript API. The
ML-KEM implementation, and decisions about it, live in
[kyberlib](https://github.com/sebastienrousseau/kyberlib).

## Bus factor

**The bus factor of this project is one.** A single person has commit
access and reviews and merges every pull request. That is a statement
of fact, not an aspiration.

The mitigations are the ones available to a single-maintainer project:

- Everything needed to check the project is in the repository:
  `make ci` runs the lint, the tests with their coverage gate and the
  documentation checks that CI runs. Nothing depends on a machine only
  one person has.
- The package has no dependencies and is not published, so there is no
  registry account or package to hand over.
- The licence is Apache-2.0 OR MIT, so a fork needs no permission.
- Branch protection requires signed commits on `main`, and the signing
  keys are listed in [`KEYS.asc`](KEYS.asc), so a successor can verify
  who changed what.

## Access continuity

| Asset | Who holds it | If they are unavailable |
| :--- | :--- | :--- |
| GitHub repository and its settings | Project lead | The repository is public; anyone may fork and continue under the licence |
| npm package name | Nobody: the package is not published | Nothing to transfer |
| Commit signing keys | Project lead | A successor signs with their own key; existing signatures stay verifiable against [`KEYS.asc`](KEYS.asc) |
| Private vulnerability reports | Project lead, through GitHub Security Advisories | Reporters can use the [kyberlib security policy](https://github.com/sebastienrousseau/kyberlib/security/policy), which reaches the same person |

If the project lead becomes unavailable for an extended period, the
honest expectation is that this repository stops receiving updates.
The public history and documentation are enough for someone else to
take it up, and the licence permits it.

## Becoming a maintainer

The project would benefit from a second maintainer: that is what blocks
two-person review and a bus factor above one. A contributor who lands
several substantive changes and wants commit access should open an
issue asking for it. When a second maintainer joins, they will be added
to `KEYS.asc`, `SECURITY.md` and this file in one recorded change, and
branch protection will require an approving review.
