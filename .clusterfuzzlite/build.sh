#!/bin/bash -eu
cd "$SRC/kyberlib-sdk-typescript"
npm ci --ignore-scripts
compile_javascript_fuzzer "$name" fuzz/fuzz_target.js
