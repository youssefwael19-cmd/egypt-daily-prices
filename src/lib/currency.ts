import type { CurrencyCode } from "./types";

/** EGP for one unit of `code`, using the USD rate when the source has no direct quote. */
export function egpPerUnit(
  egpPerUsd: number,
  egpPer: Partial<Record<CurrencyCode, number>>,
  code: CurrencyCode,
): number | null {
  const value = egpPer[code];
  if (value && value > 0) return value;
  if (code === "USD") return egpPerUsd;
  return null;
}
