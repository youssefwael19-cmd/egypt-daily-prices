import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { Card, Disclaimer, PageTitle, StaleNote, UpdateStamp } from "@/components/ui";
import { GOLD_LINKS, RelatedLinks } from "@/components/related";
import { getHistory, getRates } from "@/lib/data";
import { cairoTime, cairoToday, historyLabel, longDate, money } from "@/lib/format";
import { goldPrices } from "@/lib/gold";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "أسعار الذهب في مصر اليوم",
  description:
    "سعر جرام الذهب في مصر اليوم لعيار 24 و21 و18 و14 والجنيه الذهب بالجنيه المصري، وجدول آخر ٧ أيام.",
};

const KARAT_ROWS = [
  { karat: 24 as const, label: "عيار 24", note: "ذهب خالص — أقل مصنعية" },
  { karat: 21 as const, label: "عيار 21", note: "الأكثر تداولًا في مصر" },
  { karat: 18 as const, label: "عيار 18", note: "مشغولات وسبايك صغيرة" },
  { karat: 14 as const, label: "عيار 14", note: "أقل نقاءً وأقل سعرًا" },
];

export default async function GoldPage() {
  const [rates, history] = await Promise.all([getRates(), getHistory()]);
  const gold = goldPrices(rates.usdPerOunce, rates.egpPerUsd);
  const today = cairoToday();

  const rows = history.rows
    .map((row) => ({ row, gold: goldPrices(row.usdPerOunce, row.egpPerUsd) }))
    .filter((entry) => entry.gold !== null)
    .reverse();

  return (
    <div className="space-y-5">
      <PageTitle
        title="أسعار الذهب في مصر"
        subtitle={`${longDate(rates.date)} · بالجنيه المصري للجرام`}
      />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />
      {rates.stale ? <StaleNote /> : null}

      <Card>
        {gold ? (
          <ul className="divide-y divide-navy-100">
            {KARAT_ROWS.map((item) => (
              <li key={item.karat} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-navy-900">{item.label}</p>
                  <p className="text-[11px] text-navy-400">{item.note}</p>
                </div>
                <p className="shrink-0 text-lg font-extrabold tabular-nums">
                  {money(gold.gram[item.karat])}
                  <span className="ms-1 text-xs font-semibold text-navy-400">جنيه</span>
                </p>
              </li>
            ))}
            <li className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="text-sm font-bold text-navy-900">الجنيه الذهب</p>
                <p className="text-[11px] text-navy-400">وزن ٨ جرام من عيار 21</p>
              </div>
              <p className="shrink-0 text-lg font-extrabold tabular-nums text-gold-600">
                {money(gold.pound)}
                <span className="ms-1 text-xs font-semibold text-navy-400">جنيه</span>
              </p>
            </li>
          </ul>
        ) : (
          <p className="text-sm text-navy-500">أسعار الذهب مش متاحة دلوقتي.</p>
        )}

        <div className="mt-3 rounded-xl bg-navy-50 px-3 py-2 text-[11.5px] leading-relaxed text-navy-600">
          الأونصة عالميًا: <strong className="tabular-nums">{money(rates.usdPerOunce)}</strong> دولار ·
          الدولار: <strong className="tabular-nums">
            {new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(rates.egpPerUsd)}
          </strong>{" "}
          جنيه
        </div>

        <Disclaimer className="mt-3" />
      </Card>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-1 text-lg font-extrabold">آخر ٧ أيام</h2>
        <p className="mb-3 text-[11.5px] text-navy-400">
          سعر الجرام بالجنيه المصري · أحدث يوم فيه بيانات: {historyLabel(rows[0]?.row.date ?? rates.date)}
        </p>

        <div className="rounded-xl ring-1 ring-navy-100">
          <table className="w-full text-[12.5px] sm:text-sm">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th scope="col" className="px-1.5 py-2 text-start text-[11px] font-bold">اليوم</th>
                <th scope="col" className="px-1.5 py-2 text-end text-[11px] font-bold">عيار 24</th>
                <th scope="col" className="px-1.5 py-2 text-end text-[11px] font-bold">عيار 21</th>
                <th scope="col" className="px-1.5 py-2 text-end text-[11px] font-bold">عيار 18</th>
                <th scope="col" className="px-1.5 py-2 text-end text-[11px] font-bold">الجنيه</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {rows.map(({ row, gold: dayGold }) => (
                <tr key={row.date} className="bg-white">
                  <th scope="row" className="whitespace-nowrap px-1.5 py-2 text-start text-[11.5px] font-semibold text-navy-700">
                    {row.date === today ? "النهاردة" : historyLabel(row.date)}
                  </th>
                  <td className="px-1.5 py-2 text-end tabular-nums text-navy-700">
                    {money(dayGold!.gram[24])}
                  </td>
                  <td className="px-1.5 py-2 text-end font-bold tabular-nums text-navy-900">
                    {money(dayGold!.gram[21])}
                  </td>
                  <td className="px-1.5 py-2 text-end tabular-nums text-navy-700">
                    {money(dayGold!.gram[18])}
                  </td>
                  <td className="px-1.5 py-2 text-end tabular-nums text-navy-700">
                    {money(dayGold!.pound)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {history.stale ? <StaleNote /> : null}
        <p className="mt-3 text-[11px] leading-relaxed text-navy-400">
          الأيام القديمة بتتحدث مرة واحدة في اليوم من بيانات سوق العملات، فممكن تختلف بفرق بسيط عن
          سعر الصاغة.
        </p>
      </Card>

      <RelatedLinks links={GOLD_LINKS.filter((link) => link.href !== "/gold")} />
    </div>
  );
}
