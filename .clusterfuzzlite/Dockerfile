# SPDX-FileCopyrightText: 2026 Sebastien Rousseau
# SPDX-License-Identifier: Apache-2.0 OR MIT
FROM gcr.io/oss-fuzz-base/base-builder-javascript@sha256:73d49fea8523e7caaa61ac8f984a43a82a9bf677ffe991f8a252ec690b106664
COPY . $SRC/kyberlib-sdk-typescript
WORKDIR $SRC/kyberlib-sdk-typescript
COPY .clusterfuzzlite/build.sh $SRC/
