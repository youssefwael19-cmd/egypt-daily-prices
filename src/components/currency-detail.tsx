import type { ReactNode } from "react";
import { AdSlot } from "./AdSlot";
import { CURRENCY_LINKS, RelatedLinks } from "./related";
import { Card, PageTitle, StaleNote, UpdateStamp } from "./ui";
import { egpPerUnit } from "@/lib/currency";
import { getHistory, getRates } from "@/lib/data";
import { cairoTime, cairoToday, decimal, historyLabel, longDate } from "@/lib/format";
import { CURRENCY_FLAGS, CURRENCY_NAMES, type CurrencyCode } from "@/lib/types";

/** Name with the definite article, for headings: "سعر الريال السعودي". */
const HEADING_NAMES: Record<CurrencyCode, string> = {
  USD: "الدولار الأمريكي",
  EUR: "اليورو",
  SAR: "الريال السعودي",
  AED: "الدرهم الإماراتي",
  GBP: "الجنيه الإسترليني",
  KWD: "الدينار الكويتي",
  QAR: "الريال القطري",
  JOD: "الدينار الأردني",
  BHD: "الدينار البحريني",
  OMR: "الريال العماني",
  TRY: "الليرة التركية",
  CNY: "اليوان الصيني",
};

/** One currency with its own page: today's rate, last 7 days, and an explanation. */
export async function CurrencyDetailView({
  code,
  lead,
  explain,
}: {
  code: CurrencyCode;
  lead: string;
  explain: ReactNode;
}) {
  const [rates, history] = await Promise.all([getRates(), getHistory()]);
  const today = cairoToday();
  const value = egpPerUnit(rates.egpPerUsd, rates.egpPer, code);
  const name = CURRENCY_NAMES[code];
  const heading = HEADING_NAMES[code];

  const rows = history.rows
    .map((row) => ({ date: row.date, value: egpPerUnit(row.egpPerUsd, row.egpPer, code) }))
    .filter((row) => row.value !== null)
    .reverse();

  return (
    <div className="space-y-5">
      <PageTitle title={`سعر ${heading} بالجنيه المصري اليوم`} subtitle={`${longDate(rates.date)} · كام جنيه مقابل وحدة واحدة`} />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />
      {rates.stale ? <StaleNote /> : null}

      <Card>
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden>
            {CURRENCY_FLAGS[code]}
          </span>
          <p className="text-sm font-bold text-navy-600">{name}</p>
        </div>
        <p className="mt-2 text-3xl font-extrabold tabular-nums text-navy-900">
          {value ? decimal(value) : "—"}
          <span className="ms-1 text-sm font-bold text-navy-400">جنيه</span>
        </p>
        <p className="mt-1 text-[11.5px] text-navy-400">
          ١ {code} = {value ? decimal(value) : "—"} جنيه مصري
        </p>

        <ul className="mt-3 divide-y divide-navy-100 border-t border-navy-100">
          <li className="flex items-center justify-between gap-3 py-2.5">
            <span className="text-sm text-navy-600">١٠٠ {code}</span>
            <span className="text-base font-extrabold tabular-nums">
              {value ? decimal(value * 100) : "—"} <span className="text-xs font-semibold text-navy-400">جنيه</span>
            </span>
          </li>
          <li className="flex items-center justify-between gap-3 py-2.5">
            <span className="text-sm text-navy-600">١٠٠ جنيه مصري</span>
            <span className="text-base font-extrabold tabular-nums">
              {value ? decimal(100 / value) : "—"} <span className="text-xs font-semibold text-navy-400">{code}</span>
            </span>
          </li>
        </ul>

        <p className="mt-2 text-sm leading-relaxed text-navy-500">{lead}</p>
      </Card>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-1 text-lg font-extrabold">سعر {name} آخر ٧ أيام</h2>
        <p className="mb-3 text-[11.5px] text-navy-400">
          بالجنيه المصري · أحدث يوم فيه بيانات: {historyLabel(rows[0]?.date ?? rates.date)}
        </p>
        <div className="rounded-xl ring-1 ring-navy-100">
          <table className="w-full text-[12.5px] sm:text-sm">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th scope="col" className="px-2 py-2 text-start text-[11px] font-bold">اليوم</th>
                <th scope="col" className="px-2 py-2 text-end text-[11px] font-bold">{code}</th>
                <th scope="col" className="px-2 py-2 text-end text-[11px] font-bold">الفرق</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {rows.map((row, index) => {
                const previous = rows[index + 1]?.value;
                const diff = previous && row.value ? row.value - previous : null;
                return (
                  <tr key={row.date} className="bg-white">
                    <th scope="row" className="whitespace-nowrap px-2 py-2 text-start text-[11.5px] font-semibold text-navy-700">
                      {row.date === today ? "النهاردة" : historyLabel(row.date)}
                    </th>
                    <td className="px-2 py-2 text-end font-bold tabular-nums text-navy-900">
                      {row.value ? decimal(row.value) : "—"}
                    </td>
                    <td className={`px-2 py-2 text-end tabular-nums ${diff === null ? "text-navy-300" : diff > 0 ? "text-red-600" : "text-emerald-600"}`}>
                      {diff === null ? "—" : `${diff > 0 ? "+" : "−"}${decimal(Math.abs(diff))}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {history.stale ? <StaleNote /> : null}
        <p className="mt-3 text-[11px] leading-relaxed text-navy-400">
          الرقم من سوق العملات العالمي، وبيختلف شوية عن سعر البنك أو الصراف بسبب العمولة.
        </p>
      </Card>

      <Card>
        <h2 className="mb-2 text-lg font-extrabold">عن {name}</h2>
        <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">{explain}</div>
      </Card>

      <RelatedLinks links={CURRENCY_LINKS.filter((link) => link.href !== `/currency/${code.toLowerCase()}`)} />
    </div>
  );
}
