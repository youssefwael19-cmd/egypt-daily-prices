import snapshotJson from "./snapshot.json";
import { ALL_CITIES, CITIES } from "./cities";
import { addDays, cairoToday } from "./format";
import type {
  CityForecast,
  CurrencyCode,
  History,
  LatestRates,
  RateSnapshot,
  Snapshot,
  WeatherDay,
  WeatherReport,
} from "./types";
import { ALL_CURRENCIES } from "./types";

export const FX_TTL_SECONDS = 15 * 60;
export const WEATHER_TTL_SECONDS = 60 * 60;

const snapshot = snapshotJson as Snapshot;

const CURRENCY_API_LATEST = [
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json",
  "https://latest.currency-api.pages.dev/v1/currencies/usd.min.json",
];
const ER_API_LATEST = "https://open.er-api.com/v6/latest/USD";
const GOLD_API_SPOT = "https://api.gold-api.com/price/XAU";
const SILVER_API_SPOT = "https://api.gold-api.com/price/XAG";
const OPEN_METEO = "https://api.open-meteo.com/v1/forecast";

/** Keeps the last good result for this server instance. */
const memory = new Map<string, unknown>();

async function getJson<T>(url: string, revalidate: number): Promise<T | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate },
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(12_000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

type CurrencyApiResponse = { date: string; usd: Record<string, number> };

function parseCurrencyApi(json: unknown): RateSnapshot | null {
  const j = json as CurrencyApiResponse | null;
  if (!j || typeof j.date !== "string" || !j.usd) return null;

  const egp = Number(j.usd.egp);
  if (!(egp > 0)) return null;

  const xau = Number(j.usd.xau);
  const xag = Number(j.usd.xag);
  const egpPer: Partial<Record<CurrencyCode, number>> = {};
  for (const code of ALL_CURRENCIES) {
    const perUsd = code === "USD" ? 1 : Number(j.usd[code.toLowerCase()]);
    if (perUsd > 0) egpPer[code] = egp / perUsd;
  }

  return {
    date: j.date,
    egpPerUsd: egp,
    usdPerOunce: xau > 0 ? 1 / xau : 0,
    usdPerOunceSilver: xag > 0 ? 1 / xag : 0,
    egpPer,
  };
}

type ErApiResponse = {
  result?: string;
  time_last_update_unix?: number;
  rates?: Record<string, number>;
};

function parseErApi(json: unknown): RateSnapshot | null {
  const j = json as ErApiResponse | null;
  if (!j?.rates) return null;

  const egp = Number(j.rates.EGP);
  if (!(egp > 0)) return null;

  const egpPer: Partial<Record<CurrencyCode, number>> = {};
  for (const code of ALL_CURRENCIES) {
    const perUsd = code === "USD" ? 1 : Number(j.rates[code]);
    if (perUsd > 0) egpPer[code] = egp / perUsd;
  }

  const date = j.time_last_update_unix
    ? new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10)
    : cairoToday();

  return { date, egpPerUsd: egp, usdPerOunce: 0, egpPer };
}

/* ------------------------------------------------------------------ */
/* Currencies + gold spot                                              */
/* ------------------------------------------------------------------ */

export async function getRates(): Promise<LatestRates> {
  let parsed: RateSnapshot | null = null;
  let source = "";

  // 1) Today's FX from open.er-api.com (updates every day, no key)
  //    plus the live gold spot from gold-api.com.
  const [er, gold, silver] = await Promise.all([
    getJson<ErApiResponse>(ER_API_LATEST, FX_TTL_SECONDS),
    getJson<{ price?: number }>(GOLD_API_SPOT, FX_TTL_SECONDS),
    getJson<{ price?: number }>(SILVER_API_SPOT, FX_TTL_SECONDS),
  ]);
  const fx = parseErApi(er);
  if (fx) {
    const spot = Number(gold?.price);
    const spotSilver = Number(silver?.price);
    parsed = {
      ...fx,
      usdPerOunce: spot > 0 ? spot : 0,
      usdPerOunceSilver: spotSilver > 0 ? spotSilver : 0,
    };
    source = "open.er-api.com + gold-api.com";
  }

  // 2) Fallback: currency-api carries both FX and the gold spot.
  if (!parsed) {
    for (const url of CURRENCY_API_LATEST) {
      parsed = parseCurrencyApi(await getJson(url, FX_TTL_SECONDS));
      if (parsed) {
        source = "currency-api";
        break;
      }
    }
  }

  if (parsed) {
    if (!(parsed.usdPerOunce > 0)) {
      parsed.usdPerOunce = memory.has("rate")
        ? (memory.get("rate") as LatestRates).usdPerOunce
        : snapshot.rates.usdPerOunce;
    }
    if (!(Number(parsed.usdPerOunceSilver) > 0)) {
      parsed.usdPerOunceSilver = memory.has("rate")
        ? (memory.get("rate") as LatestRates).usdPerOunceSilver
        : snapshot.rates.usdPerOunceSilver;
    }
    const fresh: LatestRates = {
      ...parsed,
      updatedAt: new Date().toISOString(),
      source,
      stale: false,
    };
    memory.set("rate", fresh);
    return fresh;
  }

  const last = (memory.get("rate") as LatestRates | undefined) ?? snapshot.rates;
  return { ...last, stale: true, source: "آخر بيانات محفوظة" };
}

/* ------------------------------------------------------------------ */
/* Last 7 days history                                                 */
/* ------------------------------------------------------------------ */

const HISTORY_LENGTH = 7;
/** Look back 10 calendar days: the source skips some days, so this keeps 7 rows with data. */
const HISTORY_WINDOW = 10;

function datedUrl(host: "jsdelivr" | "pages", date: string): string {
  return host === "jsdelivr"
    ? `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/usd.min.json`
    : `https://${date}.currency-api.pages.dev/v1/currencies/usd.min.json`;
}

async function fetchDay(date: string): Promise<RateSnapshot | null> {
  for (const host of ["jsdelivr", "pages"] as const) {
    const json = await getJson(datedUrl(host, date), 6 * 60 * 60);
    const parsed = parseCurrencyApi(json);
    if (parsed) return { ...parsed, date };
  }
  return null;
}

export async function getHistory(): Promise<History> {
  const today = cairoToday();
  const dates: string[] = [];
  for (let i = 0; i < HISTORY_WINDOW; i += 1) dates.push(addDays(today, -i));

  const fetched = await Promise.all(dates.map((date) => fetchDay(date)));

  const byDate = new Map<string, RateSnapshot>();
  for (const row of snapshot.history) byDate.set(row.date, row);
  for (const row of fetched) if (row) byDate.set(row.date, row);

  const live = await getRates();
  byDate.set(live.date, {
    date: live.date,
    egpPerUsd: live.egpPerUsd,
    usdPerOunce: live.usdPerOunce,
    usdPerOunceSilver: live.usdPerOunceSilver,
    egpPer: live.egpPer,
  });

  const rows = [...byDate.values()].sort((a, b) => (a.date < b.date ? -1 : 1));
  const lastSeven = rows.slice(-HISTORY_LENGTH);

  return { rows: lastSeven, stale: fetched.every((row) => row === null) };
}

/* ------------------------------------------------------------------ */
/* Weather                                                             */
/* ------------------------------------------------------------------ */

type OpenMeteoResponse = {
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
  };
};

type OpenMeteoCity = OpenMeteoResponse & {
  daily?: OpenMeteoResponse["daily"];
};

function parseWeather(
  json: unknown,
  defs: readonly { id: string; name: string }[],
): CityForecast[] | null {
  const list = Array.isArray(json) ? json : [json];
  if (list.length < defs.length) return null;

  const cities: CityForecast[] = [];
  for (let i = 0; i < defs.length; i += 1) {
    const daily = (list[i] as OpenMeteoCity)?.daily;
    const time = daily?.time;
    if (!daily || !time || !daily.weather_code || !daily.temperature_2m_max || !daily.temperature_2m_min) {
      return null;
    }
    const days: WeatherDay[] = time.map((date, index) => ({
      date,
      code: Number(daily.weather_code?.[index] ?? 0),
      max: Number(daily.temperature_2m_max?.[index] ?? 0),
      min: Number(daily.temperature_2m_min?.[index] ?? 0),
    }));
    cities.push({ id: defs[i].id, name: defs[i].name, days });
  }
  return cities;
}

/** Open-Meteo takes a limited list of coordinates per call, so we send small groups. */
const WEATHER_GROUP = 7;

type CityDef = { id: string; name: string; lat: number; lon: number };

async function fetchCityGroup(defs: readonly CityDef[]): Promise<CityForecast[] | null> {
  const params = new URLSearchParams({
    latitude: defs.map((c) => c.lat).join(","),
    longitude: defs.map((c) => c.lon).join(","),
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "Africa/Cairo",
    forecast_days: "4",
  });

  const json = await getJson<unknown>(`${OPEN_METEO}?${params.toString()}`, WEATHER_TTL_SECONDS);
  return parseWeather(json, defs);
}

/** Covers the four cities on /weather and every city page. */
async function fetchAllCities(): Promise<CityForecast[] | null> {
  const groups: CityDef[][] = [];
  for (let i = 0; i < ALL_CITIES.length; i += WEATHER_GROUP) {
    groups.push(ALL_CITIES.slice(i, i + WEATHER_GROUP).map((city) => ({ ...city })));
  }

  const results = await Promise.all(groups.map((group) => fetchCityGroup(group)));
  if (results.some((group) => group === null)) return null;
  return results.flatMap((group) => group ?? []);
}

export async function getWeather(): Promise<WeatherReport> {
  const all = await fetchAllCities();
  const cities = all ? all.filter((city) => CITIES.some((def) => def.id === city.id)) : null;

  if (cities) {
    const report: WeatherReport = {
      updatedAt: new Date().toISOString(),
      stale: false,
      cities,
    };
    memory.set("weather", report);
    memory.set("weather-all", all);
    return report;
  }

  const last = (memory.get("weather") as WeatherReport | undefined) ?? snapshot.weather;
  return { ...last, stale: true };
}

/** Weather for one city page. Same request as /weather, falls back to the saved snapshot. */
export async function getCityWeather(id: string): Promise<{
  city: CityForecast | null;
  updatedAt: string;
  stale: boolean;
}> {
  const all: CityForecast[] | null =
    (await fetchAllCities()) ?? (memory.get("weather-all") as CityForecast[] | undefined) ?? null;

  if (all) {
    const city = all.find((item) => item.id === id) ?? null;
    if (city) {
      memory.set("weather-all", all);
      return { city, updatedAt: new Date().toISOString(), stale: false };
    }
  }

  const saved = snapshot.extraWeather ?? snapshot.weather;
  return {
    city: saved.cities.find((item) => item.id === id) ?? null,
    updatedAt: saved.updatedAt,
    stale: true,
  };
}
