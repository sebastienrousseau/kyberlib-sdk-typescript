# SPDX-FileCopyrightText: 2026 Sebastien Rousseau
# SPDX-License-Identifier: Apache-2.0 OR MIT
FROM gcr.io/oss-fuzz-base/base-builder-javascript@sha256:0d5afc3ae081ff1f2531e0e0003f58a7a53662369f9f6ae2db3bcc739b6dba4f
COPY . $SRC/kyberlib-sdk-typescript
WORKDIR $SRC/kyberlib-sdk-typescript
COPY .clusterfuzzlite/build.sh $SRC/
