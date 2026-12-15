export type CurrencyCode =
  | "USD"
  | "EUR"
  | "SAR"
  | "AED"
  | "GBP"
  | "KWD"
  | "QAR"
  | "JOD"
  | "BHD"
  | "OMR"
  | "TRY"
  | "CNY";

/** Shown on the /currency page (unchanged order). */
export const CURRENCIES: CurrencyCode[] = ["USD", "EUR", "SAR", "AED", "GBP"];

/** Everything we read from the sources, including currencies with their own page. */
export const ALL_CURRENCIES: CurrencyCode[] = [
  ...CURRENCIES,
  "KWD",
  "QAR",
  "JOD",
  "BHD",
  "OMR",
  "TRY",
  "CNY",
];

export const CURRENCY_NAMES: Record<CurrencyCode, string> = {
  USD: "دولار أمريكي",
  EUR: "يورو",
  SAR: "ريال سعودي",
  AED: "درهم إماراتي",
  GBP: "جنيه إسترليني",
  KWD: "دينار كويتي",
  QAR: "ريال قطري",
  JOD: "دينار أردني",
  BHD: "دينار بحريني",
  OMR: "ريال عماني",
  TRY: "ليرة تركية",
  CNY: "يوان صيني",
};

export const CURRENCY_FLAGS: Record<CurrencyCode, string> = {
  USD: "🇺🇸",
  EUR: "🇪🇺",
  SAR: "🇸🇦",
  AED: "🇦🇪",
  GBP: "🇬🇧",
  KWD: "🇰🇼",
  QAR: "🇶🇦",
  JOD: "🇯🇴",
  BHD: "🇧🇭",
  OMR: "🇴🇲",
  TRY: "🇹🇷",
  CNY: "🇨🇳",
};

/** One day of market data. Prices are in EGP unless the name says otherwise. */
export type RateSnapshot = {
  /** YYYY-MM-DD of the source data */
  date: string;
  /** EGP for 1 USD */
  egpPerUsd: number;
  /** International gold spot price, USD per troy ounce */
  usdPerOunce: number;
  /** International silver spot price, USD per troy ounce */
  usdPerOunceSilver?: number;
  /** EGP for 1 unit of each currency */
  egpPer: Partial<Record<CurrencyCode, number>>;
};

export type LatestRates = RateSnapshot & {
  /** when these numbers were fetched */
  updatedAt: string;
  source: string;
  /** true when the live source failed and older saved numbers are shown */
  stale: boolean;
};

export type History = {
  rows: RateSnapshot[];
  stale: boolean;
};

export type WeatherDay = {
  date: string;
  code: number;
  max: number;
  min: number;
};

export type CityForecast = {
  id: string;
  name: string;
  days: WeatherDay[];
};

export type WeatherReport = {
  updatedAt: string;
  stale: boolean;
  cities: CityForecast[];
};

export type Snapshot = {
  generatedAt: string;
  rates: LatestRates;
  history: RateSnapshot[];
  weather: WeatherReport;
  /** Forecasts for the extra city pages; older snapshots do not have it. */
  extraWeather?: WeatherReport;
};
