# SPDX-FileCopyrightText: 2026 Sebastien Rousseau
# SPDX-License-Identifier: Apache-2.0 OR MIT
FROM gcr.io/oss-fuzz-base/base-builder-javascript@sha256:375b47341e06a61419c3c7b8fde314a74df2ab2d4a5a688dda1a19d96a392c86
COPY . $SRC/kyberlib-sdk-typescript
WORKDIR $SRC/kyberlib-sdk-typescript
COPY .clusterfuzzlite/build.sh $SRC/
