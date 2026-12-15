const TROY_OUNCE_GRAMS = 31.1034768;
/** Silver in Egypt is usually sold as 925 (92.5% pure). */
const STERLING_PURITY = 0.925;

export type SilverPrices = {
  /** cost of one ounce in EGP */
  ounceEgp: number;
  /** pure gram in EGP */
  gramEgp: number;
  /** gram of 925 silver in EGP */
  gram925Egp: number;
};

/** Derive local silver prices from the international spot price and the USD/EGP rate. */
export function silverPrices(usdPerOunce: number, egpPerUsd: number): SilverPrices | null {
  if (!(usdPerOunce > 0) || !(egpPerUsd > 0)) return null;

  const ounceEgp = usdPerOunce * egpPerUsd;
  const gramEgp = ounceEgp / TROY_OUNCE_GRAMS;

  return {
    ounceEgp,
    gramEgp,
    gram925Egp: gramEgp * STERLING_PURITY,
  };
}
