// SPDX-FileCopyrightText: 2026 Sebastien Rousseau
// SPDX-License-Identifier: Apache-2.0 OR MIT

export function fuzz(buf) {
  if (buf.length === 1184) return true;
  return false;
}
