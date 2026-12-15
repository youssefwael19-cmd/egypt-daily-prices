/**
 * Builds src/lib/snapshot.json: the saved numbers the site falls back to
 * when a data source is down. Run it again any time with:
 *
 *   npm run snapshot
 */
import { writeFileSync } from "node:fs";

const CURRENCIES = ["USD", "EUR", "SAR", "AED", "GBP", "KWD", "QAR", "JOD", "BHD", "OMR", "TRY", "CNY"];
const CITIES = [
  { id: "cairo", name: "القاهرة", lat: 30.0444, lon: 31.2357 },
  { id: "alexandria", name: "الإسكندرية", lat: 31.2001, lon: 29.9187 },
  { id: "giza", name: "الجيزة", lat: 30.0131, lon: 31.2089 },
  { id: "aswan", name: "أسوان", lat: 24.0889, lon: 32.8998 },
];
const EXTRA_CITIES = [
  { id: "hurghada", name: "الغردقة", lat: 27.2579, lon: 33.8116 },
  { id: "luxor", name: "الأقصر", lat: 25.6872, lon: 32.6396 },
  { id: "sharm", name: "شرم الشيخ", lat: 27.9158, lon: 34.33 },
  { id: "tanta", name: "طنطا", lat: 30.7865, lon: 31.0004 },
  { id: "october", name: "٦ أكتوبر", lat: 29.9285, lon: 30.9188 },
  { id: "port-said", name: "بورسعيد", lat: 31.2653, lon: 32.3019 },
  { id: "suez", name: "السويس", lat: 29.9668, lon: 32.5498 },
  { id: "ismailia", name: "الإسماعيلية", lat: 30.5965, lon: 32.2715 },
  { id: "damietta", name: "دمياط", lat: 31.4165, lon: 31.8133 },
  { id: "mansoura", name: "المنصورة", lat: 31.0409, lon: 31.3785 },
  { id: "sohag", name: "سوهاج", lat: 26.5591, lon: 31.6957 },
  { id: "qena", name: "قنا", lat: 26.1551, lon: 32.716 },
  { id: "minya", name: "المنيا", lat: 28.1099, lon: 30.7503 },
  { id: "beni-suef", name: "بني سويف", lat: 29.0661, lon: 31.0994 },
  { id: "fayoum", name: "الفيوم", lat: 29.3084, lon: 30.8428 },
  { id: "zagazig", name: "الزقازيق", lat: 30.5877, lon: 31.502 },
  { id: "marsa-matrouh", name: "مرسى مطروح", lat: 31.3543, lon: 27.2373 },
];
const ALL_CITIES = [...CITIES, ...EXTRA_CITIES];

const todayCairo = () =>
  new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Africa/Cairo",
  }).format(new Date());

const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

async function getJson(url) {
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

function parse(j) {
  const egp = Number(j?.usd?.egp);
  const xau = Number(j?.usd?.xau);
  const xag = Number(j?.usd?.xag);
  if (!(egp > 0)) return null;
  const egpPer = {};
  for (const code of CURRENCIES) {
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

async function weatherFor(defs) {
  const params = new URLSearchParams({
    latitude: defs.map((c) => c.lat).join(","),
    longitude: defs.map((c) => c.lon).join(","),
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "Africa/Cairo",
    forecast_days: "4",
  });
  const wx = await getJson(`https://api.open-meteo.com/v1/forecast?${params}`);
  const list = Array.isArray(wx) ? wx : [wx];
  return defs.map((city, i) => {
    const daily = list[i].daily;

    return {
      ...city,
      days: daily.time.map((date, index) => ({
        date,
        code: daily.weather_code[index],
        max: daily.temperature_2m_max[index],
        min: daily.temperature_2m_min[index],
      })),
    };
  });
}

async function main() {
  const latestUrl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json";
  const latest = parse(await getJson(latestUrl));
  if (!latest) throw new Error("no latest rates");

  const today = todayCairo();
  const history = [];
  for (let i = 0; i < 7; i += 1) {
    const date = addDays(today, -i);
    try {
      const row = parse(
        await getJson(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/usd.min.json`,
        ),
      );
      if (row) history.push({ ...row, date });
    } catch {
      // a missing day is fine
    }
  }
  history.push(latest);
  history.sort((a, b) => (a.date < b.date ? -1 : 1));

  const cityDays = [];
  for (let i = 0; i < ALL_CITIES.length; i += 7) {
    cityDays.push(...(await weatherFor(ALL_CITIES.slice(i, i + 7))));
  }
  const now = new Date().toISOString();
  const snapshot = {
    generatedAt: now,
    rates: { ...latest, updatedAt: now, source: "currency-api", stale: false },
    history,
    weather: {
      updatedAt: now,
      stale: false,
      cities: cityDays.filter((city) => CITIES.some((def) => def.id === city.id)),
    },
    extraWeather: {
      updatedAt: now,
      stale: false,
      cities: cityDays.filter((city) => EXTRA_CITIES.some((def) => def.id === city.id)),
    },
  };

  writeFileSync(new URL("../src/lib/snapshot.json", import.meta.url), `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log("snapshot written:", latest.date, latest.egpPerUsd.toFixed(2), "EGP/USD");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
