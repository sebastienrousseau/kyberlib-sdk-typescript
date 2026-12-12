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
