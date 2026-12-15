import type { ReactNode } from "react";
import { AdSlot } from "./AdSlot";
import { RelatedLinks, GOLD_LINKS } from "./related";
import { Card, Disclaimer, PageTitle, StaleNote, UpdateStamp } from "./ui";
import { getHistory, getRates } from "@/lib/data";
import { cairoTime, cairoToday, decimal, historyLabel, longDate, money } from "@/lib/format";
import { goldPrices, kiloPrice, type Karat } from "@/lib/gold";

/** Gold page for a karat that needs the kilo price: gram, kilo, last 7 days, meaning. */
export async function KaratKiloPage({
  karat,
  title,
  lead,
  purity,
  explain,
  buyers,
}: {
  karat: Karat;
  title: string;
  lead: string;
  /** share of pure gold in the karat, e.g. "٩١٦ من الألف" */
  purity: string;
  explain: ReactNode;
  /** who buys this karat */
  buyers: string;
}) {
  const [rates, history] = await Promise.all([getRates(), getHistory()]);
  const gold = goldPrices(rates.usdPerOunce, rates.egpPerUsd);
  const today = cairoToday();

  const rows = history.rows
    .map((row) => ({ row, gold: goldPrices(row.usdPerOunce, row.egpPerUsd) }))
    .filter((entry) => entry.gold !== null)
    .reverse();

  return (
    <div className="space-y-5">
      <PageTitle title={title} subtitle={`${longDate(rates.date)} · بالجنيه المصري للجرام`} />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />
      {rates.stale ? <StaleNote /> : null}

      <Card>
        <p className="text-sm leading-relaxed text-navy-500">{lead}</p>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-navy-900 p-3 text-white">
            <p className="text-[11px] font-semibold text-gold-300">سعر الجرام</p>
            <p className="mt-1 text-xl font-extrabold tabular-nums">
              {gold ? money(gold.gram[karat]) : "—"}
              <span className="ms-1 text-xs font-bold text-navy-200">جنيه</span>
            </p>
          </div>
          <div className="rounded-xl bg-gold-100 p-3">
            <p className="text-[11px] font-semibold text-gold-700">سعر الكيلو (١٠٠٠ جرام)</p>
            <p className="mt-1 text-xl font-extrabold tabular-nums text-navy-900">
              {gold ? money(kiloPrice(gold.gram[karat])) : "—"}
              <span className="ms-1 text-xs font-bold text-navy-500">جنيه</span>
            </p>
          </div>
        </div>

        <ul className="mt-3 divide-y divide-navy-100 border-t border-navy-100">
          <li className="flex items-center justify-between gap-3 py-2.5">
            <span className="text-sm font-bold text-navy-900">نسبة الذهب في العيار</span>
            <span className="shrink-0 text-sm font-extrabold tabular-nums text-gold-600">{purity}</span>
          </li>
          <li className="flex items-center justify-between gap-3 py-2.5">
            <span className="text-sm text-navy-600">جرام عيار 24 (للمقارنة)</span>
            <span className="shrink-0 text-base font-extrabold tabular-nums">
              {gold ? money(gold.gram[24]) : "—"} <span className="text-xs font-semibold text-navy-400">جنيه</span>
            </span>
          </li>
          <li className="flex items-center justify-between gap-3 py-2.5">
            <span className="text-sm text-navy-600">جرام عيار 21</span>
            <span className="shrink-0 text-base font-extrabold tabular-nums">
              {gold ? money(gold.gram[21]) : "—"} <span className="text-xs font-semibold text-navy-400">جنيه</span>
            </span>
          </li>
        </ul>

        <div className="mt-3 rounded-xl bg-navy-50 px-3 py-2 text-[11.5px] leading-relaxed text-navy-600">
          الأونصة عالميًا: <strong className="tabular-nums">{money(rates.usdPerOunce)}</strong> دولار · الدولار:{" "}
          <strong className="tabular-nums">{decimal(rates.egpPerUsd)}</strong> جنيه
        </div>
        <Disclaimer className="mt-3" />
      </Card>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-1 text-lg font-extrabold">سعر عيار {karat} آخر ٧ أيام</h2>
        <p className="mb-3 text-[11.5px] text-navy-400">
          سعر الجرام بالجنيه المصري · أحدث يوم فيه بيانات: {historyLabel(rows[0]?.row.date ?? rates.date)}
        </p>
        <div className="rounded-xl ring-1 ring-navy-100">
          <table className="w-full text-[12.5px] sm:text-sm">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th scope="col" className="px-2 py-2 text-start text-[11px] font-bold">اليوم</th>
                <th scope="col" className="px-2 py-2 text-end text-[11px] font-bold">عيار {karat}</th>
                <th scope="col" className="px-2 py-2 text-end text-[11px] font-bold">الفرق</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {rows.map(({ row, gold: dayGold }, index) => {
                const previous = rows[index + 1]?.gold?.gram[karat];
                const diff = previous ? dayGold!.gram[karat] - previous : null;
                return (
                  <tr key={row.date} className="bg-white">
                    <th scope="row" className="whitespace-nowrap px-2 py-2 text-start text-[11.5px] font-semibold text-navy-700">
                      {row.date === today ? "النهاردة" : historyLabel(row.date)}
                    </th>
                    <td className="px-2 py-2 text-end font-bold tabular-nums text-navy-900">
                      {money(dayGold!.gram[karat])}
                    </td>
                    <td className={`px-2 py-2 text-end tabular-nums ${diff === null ? "text-navy-300" : diff > 0 ? "text-red-600" : "text-emerald-600"}`}>
                      {diff === null ? "—" : `${diff > 0 ? "+" : "−"}${money(Math.abs(diff))}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {history.stale ? <StaleNote /> : null}
      </Card>

      <Card>
        <h2 className="mb-2 text-lg font-extrabold">إيه معنى عيار {karat}؟</h2>
        <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">
          {explain}
          <p>
            <strong className="font-bold text-navy-800">مين بيشتريه؟</strong> {buyers}
          </p>
        </div>
      </Card>

      <RelatedLinks links={GOLD_LINKS.filter((link) => link.href !== `/gold/${karat}`)} />
    </div>
  );
}
