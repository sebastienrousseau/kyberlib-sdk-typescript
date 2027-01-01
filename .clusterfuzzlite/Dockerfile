# SPDX-FileCopyrightText: 2026 Sebastien Rousseau
# SPDX-License-Identifier: Apache-2.0 OR MIT
FROM gcr.io/oss-fuzz-base/base-builder-javascript@sha256:f336af1be0c7a0b7f40835e185009cd4f704d4637476fde0f2150eb6cd3684b5
COPY . $SRC/kyberlib-sdk-typescript
WORKDIR $SRC/kyberlib-sdk-typescript
COPY .clusterfuzzlite/build.sh $SRC/
