export const MLKEM768_EK_LEN = 1184;
export function validateEkLength(ek: Uint8Array): boolean {
  return ek.byteLength === MLKEM768_EK_LEN;
}
