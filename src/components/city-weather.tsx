import type { ReactNode } from "react";
import { AdSlot } from "./AdSlot";
import { RelatedLinks, WEATHER_LINKS } from "./related";
import { Card, PageTitle, StaleNote, UpdateStamp } from "./ui";
import { getCityWeather } from "@/lib/data";
import { cairoTime, longDate, weekday } from "@/lib/format";
import { weatherIcon, weatherText } from "@/lib/weather";

/** Weather page for one city: today plus the next three days. */
export async function CityWeatherPage({
  cityId,
  cityName,
  slug,
  lead,
  explain,
}: {
  cityId: string;
  cityName: string;
  slug: string;
  lead: string;
  explain: ReactNode;
}) {
  const { city, updatedAt, stale } = await getCityWeather(cityId);
  const today = city?.days[0]?.date ?? "";

  return (
    <div className="space-y-5">
      <PageTitle
        title={`حالة الطقس في ${cityName}`}
        subtitle={today ? `${longDate(today)} · النهاردة و٣ أيام قادمة` : "النهاردة و٣ أيام قادمة"}
      />
      <UpdateStamp time={cairoTime(updatedAt)} date={updatedAt} stale={stale} source="Open-Meteo" />
      {stale ? <StaleNote /> : null}

      <Card>
        <p className="text-sm leading-relaxed text-navy-500">{lead}</p>

        {city ? (
          <ul className="mt-3 divide-y divide-navy-100 border-t border-navy-100">
            {city.days.map((day, index) => (
              <li key={day.date} className="flex items-center justify-between gap-3 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="text-xl" aria-hidden>
                    {weatherIcon(day.code)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-navy-900">{index === 0 ? "النهاردة" : weekday(day.date)}</p>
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
        ) : (
          <p className="mt-3 text-sm text-navy-500">بيانات الطقس مش متاحة دلوقتي.</p>
        )}
      </Card>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-2 text-lg font-extrabold">الطقس في {cityName}</h2>
        <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">{explain}</div>
      </Card>

      <p className="text-[11px] leading-relaxed text-navy-400">
        بيانات الطقس من Open-Meteo، وبتتحدّث كل ساعة. الدرجات بالسلزيوس، وأول رقم هو أعلى درجة والتاني أقل درجة.
      </p>

      <RelatedLinks links={WEATHER_LINKS.filter((link) => link.href !== `/weather/${slug}`)} />
    </div>
  );
}
