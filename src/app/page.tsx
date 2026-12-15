import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { CURRENCY_LINKS, GOLD_LINKS, WEATHER_LINKS } from "@/components/related";
import { Card, Disclaimer, StaleNote, UpdateStamp } from "@/components/ui";
import { getRates, getWeather } from "@/lib/data";
import { cairoTime, longDate, money, decimal } from "@/lib/format";
import { goldPrices } from "@/lib/gold";
import { weatherIcon, weatherText } from "@/lib/weather";

export const revalidate = 900;

export default async function HomePage() {
  const [rates, weather] = await Promise.all([getRates(), getWeather()]);
  const gold = goldPrices(rates.usdPerOunce, rates.egpPerUsd);
  const cairo = weather.cities.find((city) => city.id === "cairo") ?? weather.cities[0];
  const today = cairo?.days[0];

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-2xl bg-linear-to-br from-navy-900 via-navy-950 to-navy-800 p-5 text-white shadow-md sm:p-6">
        <p className="text-xs font-semibold text-gold-300">بيانات يوم {longDate(rates.date)}</p>
        <h1 className="mt-1 text-2xl font-extrabold leading-snug sm:text-3xl">
          أسعار الذهب والدولار في مصر
        </h1>
        <div className="mt-2 text-navy-200">
          <UpdateStamp
            time={cairoTime(rates.updatedAt)}
            date={rates.updatedAt}
            stale={rates.stale}
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <p className="text-[11px] font-semibold text-gold-300">ذهب عيار 21 (الجرام)</p>
            <p className="mt-1 text-xl font-extrabold tabular-nums sm:text-2xl">
              {gold ? money(gold.gram[21]) : "—"}
              <span className="ms-1 text-sm font-bold text-navy-200">جنيه</span>
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <p className="text-[11px] font-semibold text-gold-300">الدولار الأمريكي</p>
            <p className="mt-1 text-xl font-extrabold tabular-nums sm:text-2xl">
              {decimal(rates.egpPerUsd)}
              <span className="ms-1 text-sm font-bold text-navy-200">جنيه</span>
            </p>
          </div>
        </div>

        {rates.stale ? (
          <p className="mt-3 rounded-lg bg-white/10 px-3 py-2 text-[11.5px] text-gold-200">
            المصدر مش متاح دلوقتي، والأرقام دي آخر تحديث محفوظ.
          </p>
        ) : null}
      </section>

      <div className="grid grid-cols-3 gap-2">
        <Link
          href="/gold"
          className="rounded-xl bg-white px-3 py-2.5 text-center text-sm font-bold text-navy-800 ring-1 ring-navy-100 hover:ring-gold-400"
        >
          الذهب
        </Link>
        <Link
          href="/currency"
          className="rounded-xl bg-white px-3 py-2.5 text-center text-sm font-bold text-navy-800 ring-1 ring-navy-100 hover:ring-gold-400"
        >
          العملات
        </Link>
        <Link
          href="/weather"
          className="rounded-xl bg-white px-3 py-2.5 text-center text-sm font-bold text-navy-800 ring-1 ring-navy-100 hover:ring-gold-400"
        >
          الطقس
        </Link>
      </div>

      <AdSlot placement="middle" />

      <Card>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">أسعار الذهب اليوم</h2>
          <Link href="/gold" className="shrink-0 text-xs font-bold text-navy-500 hover:text-gold-600">
            كل التفاصيل ←
          </Link>
        </div>

        {gold ? (
          <ul className="divide-y divide-navy-100">
            {[
              { label: "عيار 24", value: gold.gram[24] },
              { label: "عيار 21", value: gold.gram[21] },
              { label: "عيار 18", value: gold.gram[18] },
              { label: "عيار 14", value: gold.gram[14] },
              { label: "الجنيه الذهب", value: gold.pound },
            ].map((row) => (
              <li key={row.label} className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-sm text-navy-600">{row.label}</span>
                <span className="text-base font-extrabold tabular-nums">
                  {money(row.value)} <span className="text-xs font-semibold text-navy-400">جنيه</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-navy-500">أسعار الذهب مش متاحة دلوقتي.</p>
        )}

        <Disclaimer className="mt-3" />
      </Card>

      <Card>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">الدولار والعملات</h2>
          <Link
            href="/currency"
            className="shrink-0 text-xs font-bold text-navy-500 hover:text-gold-600"
          >
            كل العملات ←
          </Link>
        </div>

        <ul className="divide-y divide-navy-100">
          {(["USD", "EUR", "SAR", "AED", "GBP"] as const).map((code) => {
            const value = rates.egpPer[code];
            return (
              <li key={code} className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-sm text-navy-600">
                  {code === "USD" ? "الدولار الأمريكي" : code === "EUR" ? "اليورو" : code === "SAR" ? "الريال السعودي" : code === "AED" ? "الدرهم الإماراتي" : "الجنيه الإسترليني"}
                </span>
                <span className="text-base font-extrabold tabular-nums">
                  {value ? decimal(value) : "—"}{" "}
                  <span className="text-xs font-semibold text-navy-400">جنيه</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-[11px] text-navy-400">
          الرقم معناه: كام جنيه مصري بتدفعه مقابل وحدة واحدة من العملة.
        </p>
      </Card>

      <Card>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">الطقس في القاهرة</h2>
          <Link href="/weather" className="shrink-0 text-xs font-bold text-navy-500 hover:text-gold-600">
            ٤ مدن ←
          </Link>
        </div>

        {today ? (
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden>
                {weatherIcon(today.code)}
              </span>
              <div>
                <p className="text-sm font-bold text-navy-800">{weatherText(today.code)}</p>
                <p className="text-[11px] text-navy-400">آخر تحديث {cairoTime(weather.updatedAt)}</p>
              </div>
            </div>
            <p className="text-sm font-extrabold tabular-nums">
              <span className="text-red-600">{Math.round(today.max)}°</span>
              <span className="mx-1 text-navy-300">/</span>
              <span className="text-navy-500">{Math.round(today.min)}°</span>
            </p>
          </div>
        ) : (
          <p className="text-sm text-navy-500">بيانات الطقس مش متاحة دلوقتي.</p>
        )}

        {weather.stale ? <StaleNote /> : null}
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-extrabold">صفحات بالتفصيل</h2>
        <div className="space-y-3">
          {[
            { title: "الذهب والفضة", links: GOLD_LINKS },
            { title: "العملات", links: CURRENCY_LINKS },
            { title: "الطقس", links: WEATHER_LINKS },
          ].map((group) => (
            <div key={group.title}>
              <p className="mb-1.5 text-[11px] font-semibold text-navy-400">{group.title}</p>
              <ul className="flex flex-wrap gap-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block rounded-lg bg-navy-50 px-2.5 py-1.5 text-[12px] font-semibold text-navy-700 ring-1 ring-navy-100 hover:bg-gold-100 hover:text-gold-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
