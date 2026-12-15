import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { Card, PageTitle, StaleNote, UpdateStamp } from "@/components/ui";
import { RelatedLinks, WEATHER_LINKS } from "@/components/related";
import { getWeather } from "@/lib/data";
import { cairoTime, longDate, weekday } from "@/lib/format";
import { weatherIcon, weatherText } from "@/lib/weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في مصر",
  description: "الطقس اليوم والأيام الثلاثة القادمة في القاهرة والإسكندرية والجيزة وأسوان: درجات الحرارة والوصف.",
};

export default async function WeatherPage() {
  const weather = await getWeather();
  const today = weather.cities[0]?.days[0]?.date ?? "";

  return (
    <div className="space-y-5">
      <PageTitle
        title="الطقس في مصر"
        subtitle={today ? `${longDate(today)} · درجات الحرارة والوصف` : "درجات الحرارة والوصف"}
      />
      <UpdateStamp
        time={cairoTime(weather.updatedAt)}
        date={weather.updatedAt}
        stale={weather.stale}
        source="Open-Meteo"
      />
      {weather.stale ? <StaleNote /> : null}

      <div className="space-y-3">
        {weather.cities.map((city, cityIndex) => (
          <div key={city.id} className="space-y-3">
          <Card>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold">{city.name}</h2>
              <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[10.5px] font-semibold text-navy-500">
                {city.days.length} أيام
              </span>
            </div>

            <ul className="divide-y divide-navy-100">
              {city.days.map((day, index) => (
                <li key={day.date} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="text-xl" aria-hidden>
                      {weatherIcon(day.code)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-navy-900">
                        {index === 0 ? "النهاردة" : weekday(day.date)}
                      </p>
                      <p className="truncate text-[11px] text-navy-400">{weatherText(day.code)}</p>
                    </div>
                  </div>
                  <p className="shrink-0 text-sm font-extrabold tabular-nums">
                    <span className="text-red-600">{Math.round(day.max)}°</span>
                    <span className="mx-1 text-navy-300">/</span>
                    <span className="text-navy-500">{Math.round(day.min)}°</span>
                  </p>
                </li>
              ))}
            </ul>

          </Card>
          {cityIndex === 1 ? <AdSlot placement="middle" /> : null}
          </div>
        ))}
      </div>

      <p className="text-[11px] leading-relaxed text-navy-400">
        بيانات الطقس من Open-Meteo، وبتتحدّث كل ساعة. الدرجات بالسلزيوس.
      </p>

      <RelatedLinks links={WEATHER_LINKS.filter((link) => link.href !== "/weather")} />
    </div>
  );
}
