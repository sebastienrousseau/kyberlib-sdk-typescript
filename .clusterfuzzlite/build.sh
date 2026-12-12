#!/bin/bash -eu
# SPDX-FileCopyrightText: 2026 Sebastien Rousseau
# SPDX-License-Identifier: Apache-2.0 OR MIT
cd "$SRC/kyberlib-sdk-typescript"
npm ci --ignore-scripts
compile_javascript_fuzzer "$name" fuzz/fuzz_target.js
