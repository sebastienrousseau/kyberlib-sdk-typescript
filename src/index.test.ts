// SPDX-FileCopyrightText: 2026 Sebastien Rousseau
// SPDX-License-Identifier: Apache-2.0 OR MIT

import { test } from "node:test";
import assert from "node:assert/strict";
import { MLKEM768_EK_LEN, validateEkLength } from "./index.ts";

test("MLKEM768_EK_LEN is the FIPS 203 ML-KEM-768 encapsulation key length", () => {
  assert.equal(MLKEM768_EK_LEN, 1184);
});

test("validateEkLength accepts exactly 1184 bytes", () => {
  assert.equal(validateEkLength(new Uint8Array(1184)), true);
});

test("validateEkLength rejects other lengths", () => {
  for (const len of [0, 1, 800, 1183, 1185, 1568]) {
    assert.equal(validateEkLength(new Uint8Array(len)), false, `length ${len}`);
  }
});

test("validateEkLength accepts a Buffer of 1184 bytes", () => {
  assert.equal(validateEkLength(Buffer.alloc(MLKEM768_EK_LEN)), true);
});

test("validateEkLength reads the view's byteLength, not its buffer's", () => {
  const backing = new ArrayBuffer(2 * MLKEM768_EK_LEN);
  assert.equal(validateEkLength(new Uint8Array(backing, 16, MLKEM768_EK_LEN)), true);
  assert.equal(validateEkLength(new Uint8Array(backing)), false);
  assert.equal(validateEkLength(new Uint8Array(backing, 0, MLKEM768_EK_LEN - 1)), false);
});

test("validateEkLength checks length only, not content", () => {
  assert.equal(validateEkLength(new Uint8Array(MLKEM768_EK_LEN).fill(0xff)), true);
});

test("validateEkLength does not modify its input", () => {
  const ek = new Uint8Array(MLKEM768_EK_LEN).map((_, i) => i & 0xff);
  const copy = ek.slice();
  validateEkLength(ek);
  assert.deepEqual(ek, copy);
});
