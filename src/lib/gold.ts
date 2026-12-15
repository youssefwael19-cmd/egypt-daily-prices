const TROY_OUNCE_GRAMS = 31.1034768;

export const KARATS = [24, 22, 21, 18, 14, 12] as const;
export type Karat = (typeof KARATS)[number];

export const GOLD_POUND_GRAMS = 8;

export type GoldPrices = {
  /** EGP per gram for each karat */
  gram: Record<Karat, number>;
  /** EGP for one gold pound (8 grams of 21k) */
  pound: number;
  /** cost of one ounce of pure gold in EGP */
  ounceEgp: number;
};

/** Derive local gold prices from the international spot price and the USD/EGP rate. */
export function goldPrices(usdPerOunce: number, egpPerUsd: number): GoldPrices | null {
  if (!(usdPerOunce > 0) || !(egpPerUsd > 0)) return null;

  const ounceEgp = usdPerOunce * egpPerUsd;
  const gram24 = ounceEgp / TROY_OUNCE_GRAMS;

  const gram = {} as Record<Karat, number>;
  for (const karat of KARATS) gram[karat] = (gram24 * karat) / 24;

  return {
    gram,
    pound: gram[21] * GOLD_POUND_GRAMS,
    ounceEgp,
  };
}

/** EGP for one kilo (1000 grams) of `karat`. */
export function kiloPrice(gramPrice: number): number {
  return gramPrice * 1000;
}
