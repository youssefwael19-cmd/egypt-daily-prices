import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { Card, PageTitle, StaleNote, UpdateStamp } from "@/components/ui";
import { CURRENCY_LINKS, RelatedLinks } from "@/components/related";
import { getHistory, getRates } from "@/lib/data";
import { cairoTime, cairoToday, decimal, historyLabel, longDate } from "@/lib/format";
import { CURRENCIES, CURRENCY_FLAGS, CURRENCY_NAMES, type CurrencyCode } from "@/lib/types";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "أسعار الدولار والعملات في مصر اليوم",
  description:
    "سعر الدولار واليورو والريال السعودي والدرهم الإماراتي والجنيه الإسترليني مقابل الجنيه المصري اليوم، وجدول آخر ٧ أيام.",
};

function egpPerUnit(
  egpPerUsd: number,
  egpPer: Partial<Record<CurrencyCode, number>>,
  code: CurrencyCode,
): number | null {
  const value = egpPer[code];
  if (value && value > 0) return value;
  if (code === "USD") return egpPerUsd;
  return null;
}

export default async function CurrencyPage() {
  const [rates, history] = await Promise.all([getRates(), getHistory()]);
  const today = cairoToday();

  const rows = history.rows.map((row) => ({
    date: row.date,
    values: CURRENCIES.map((code) => egpPerUnit(row.egpPerUsd, row.egpPer, code)),
  }));

  return (
    <div className="space-y-5">
      <PageTitle
        title="أسعار العملات في مصر"
        subtitle={`${longDate(rates.date)} · كام جنيه مصري مقابل وحدة واحدة`}
      />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />
      {rates.stale ? <StaleNote /> : null}

      <div className="grid grid-cols-2 gap-3">
        {CURRENCIES.map((code) => {
          const value = egpPerUnit(rates.egpPerUsd, rates.egpPer, code);
          return (
            <Card key={code} className="p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <span className="text-lg" aria-hidden>
                  {CURRENCY_FLAGS[code]}
                </span>
                <p className="min-w-0 truncate text-xs font-bold text-navy-500">
                  {CURRENCY_NAMES[code]}
                </p>
              </div>
              <p className="mt-2 text-xl font-extrabold tabular-nums text-navy-900">
                {value ? decimal(value) : "—"}
                <span className="ms-1 text-[11px] font-semibold text-navy-400">جنيه</span>
              </p>
              <p className="mt-0.5 text-[10.5px] text-navy-400">
                ١ {code} = {value ? decimal(value) : "—"} جنيه
              </p>
            </Card>
          );
        })}
      </div>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-1 text-lg font-extrabold">آخر ٧ أيام</h2>
        <p className="mb-3 text-[11.5px] text-navy-400">
          سعر العملة بالجنيه المصري · أحدث يوم فيه بيانات: {historyLabel(rows[rows.length - 1]?.date ?? rates.date)}
        </p>

        <div className="rounded-xl ring-1 ring-navy-100">
          <table className="w-full text-[12px] sm:text-sm">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th scope="col" className="whitespace-nowrap px-1.5 py-2 text-start text-[10.5px] font-bold">
                  اليوم
                </th>
                {CURRENCIES.map((code) => (
                  <th key={code} scope="col" className="px-1 py-2 text-end text-[10.5px] font-bold">
                    {code}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {rows
                .slice()
                .reverse()
                .map((row) => (
                  <tr key={row.date} className="bg-white">
                    <th
                      scope="row"
                      className="whitespace-nowrap px-1.5 py-2 text-start text-[11px] font-semibold text-navy-700"
                      dir="ltr"
                    >
                      {row.date === today ? "النهاردة" : historyLabel(row.date)}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        key={CURRENCIES[index]}
                        className="px-1 py-2 text-end tabular-nums text-navy-800"
                      >
                        {value ? decimal(value) : "—"}
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {history.stale ? <StaleNote /> : null}
        <p className="mt-3 text-[11px] leading-relaxed text-navy-400">
          الأسعار من سوق العملات العالمي، وبتختلف شوية عن سعر البنك أو الصراف بسبب العمولة. التاريخ
          في الجدول مكتوب يوم/شهر (10/12 يعني ١٠ ديسمبر).
        </p>
      </Card>

      <RelatedLinks links={CURRENCY_LINKS.filter((link) => link.href !== "/currency")} />
    </div>
  );
}
