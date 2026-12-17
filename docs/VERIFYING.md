<!-- SPDX-FileCopyrightText: 2026 Sebastien Rousseau -->
<!-- SPDX-License-Identifier: Apache-2.0 OR MIT -->

# Verifying Releases and Commits

A `kyberlib-sdk-typescript` release is a GitHub Release built by
[`.github/workflows/release.yml`](../.github/workflows/release.yml) when a
`v*` tag is pushed. It carries two assets:

- `kyberlib-sdk-typescript-v<VERSION>.tar.gz`: `git archive` of the tagged
  commit, every file under the prefix `kyberlib-sdk-typescript-v<VERSION>/`.
- `SHA256SUMS`: the SHA-256 of that archive.

The tag itself is an annotated tag signed with an SSH key listed in
[`KEYS.asc`](../KEYS.asc). The package is not on npm, and the release
has no npm tarball, SBOM, SLSA provenance or Cosign signature, so there
are none to verify. `SHA256SUMS` is not signed: the signed tag is the root of
trust, and step 4 ties the archive to it.

Replace `0.0.26` below with the version you are verifying. `gh release
list -R sebastienrousseau/kyberlib-sdk-typescript` lists the releases.

## 1. Download the release assets

```bash
gh release download v0.0.26 -R sebastienrousseau/kyberlib-sdk-typescript
```

## 2. Verify the SHA-256 checksum

```bash
shasum -a 256 -c SHA256SUMS
```

## 3. Verify the signed tag

From a clone of the repository:

```bash
git clone https://github.com/sebastienrousseau/kyberlib-sdk-typescript.git
cd kyberlib-sdk-typescript
git -c gpg.ssh.allowedSignersFile=KEYS.asc verify-tag v0.0.26
```

Git prints `Good "git" signature` with the key's fingerprint. The tag
message is `kyberlib-sdk-typescript v0.0.26`.

## 4. Check the archive matches the tagged commit

The archive is `git archive` of the tag, so you can rebuild it and
compare. Compare the uncompressed tar streams, because gzip output can
differ between Git versions even when the files are identical:

```bash
gzip -dc ../kyberlib-sdk-typescript-v0.0.26.tar.gz | shasum -a 256
git archive --format=tar --prefix=kyberlib-sdk-typescript-v0.0.26/ v0.0.26 | shasum -a 256
```

The two hashes must be equal.

## 5. Verify commits

Commits on `main` are created by GitHub when a pull request is merged,
so GitHub signs them with its own web-flow GPG key, not a key in
`KEYS.asc`. `%G?` prints `G` for a good signature, and `%GK` the key
that made it:

```bash
git -c gpg.ssh.allowedSignersFile=KEYS.asc log --format='%h %G? %GK %s' -n 5
```

A GPG signature reads as `G` only once GitHub's public key
(<https://github.com/web-flow.gpg>) is in your GPG keyring. Commits signed
with the maintainer's SSH key, such as those on a pull request branch,
check against `KEYS.asc` with the same command.
