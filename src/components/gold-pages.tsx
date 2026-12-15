import type { ReactNode } from "react";
import { AdSlot } from "./AdSlot";
import { RelatedLinks, GOLD_LINKS, type RelatedLink } from "./related";
import { Card, Disclaimer, PageTitle, StaleNote, UpdateStamp } from "./ui";
import { getHistory, getRates } from "@/lib/data";
import { cairoTime, cairoToday, decimal, historyLabel, longDate, money } from "@/lib/format";
import { goldPrices, type Karat } from "@/lib/gold";
import { silverPrices } from "@/lib/silver";

function PriceLine({ label, note, value, unit = "جنيه", strong }: { label: string; note?: string; value: string; unit?: string; strong?: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="text-sm font-bold text-navy-900">{label}</p>
        {note ? <p className="text-[11px] text-navy-400">{note}</p> : null}
      </div>
      <p className={`shrink-0 text-lg font-extrabold tabular-nums ${strong ? "text-gold-600" : ""}`}>
        {value}
        <span className="ms-1 text-xs font-semibold text-navy-400">{unit}</span>
      </p>
    </li>
  );
}

function SourceLine({ ounce, usd, silver }: { ounce: number; usd: number; silver?: number }) {
  return (
    <div className="mt-3 rounded-xl bg-navy-50 px-3 py-2 text-[11.5px] leading-relaxed text-navy-600">
      {silver ? "الفضة عالميًا: " : "الأونصة عالميًا: "}
      <strong className="tabular-nums">{money(silver ?? ounce)}</strong> دولار · الدولار:{" "}
      <strong className="tabular-nums">{decimal(usd)}</strong> جنيه
    </div>
  );
}

/** Gold page for one karat: live price, last 7 days for that karat, explanation. */
export async function KaratPageView({
  karat,
  title,
  lead,
  explain,
}: {
  karat: Karat;
  title: string;
  lead: string;
  explain: ReactNode;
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
        <p className="text-sm text-navy-500">{lead}</p>
        <p className="mt-3 text-3xl font-extrabold tabular-nums text-gold-600">
          {gold ? money(gold.gram[karat]) : "—"}
          <span className="ms-1 text-sm font-bold text-navy-400">جنيه للجرام</span>
        </p>

        <ul className="mt-3 divide-y divide-navy-100 border-t border-navy-100">
          <PriceLine
            label="الجنيه الذهب"
            note="٨ جرام من عيار 21 — للعيار ده الحساب مختلف"
            value={gold ? money(gold.pound) : "—"}
          />
          <PriceLine label="سعر الجرام عيار 24" value={gold ? money(gold.gram[24]) : "—"} />
          <PriceLine label="سعر الجرام عيار 21" value={gold ? money(gold.gram[21]) : "—"} />
          <PriceLine label="سعر الجرام عيار 18" value={gold ? money(gold.gram[18]) : "—"} />
        </ul>

        <SourceLine ounce={rates.usdPerOunce} usd={rates.egpPerUsd} />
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
        <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">{explain}</div>
      </Card>

      <RelatedLinks links={GOLD_LINKS.filter((link: RelatedLink) => link.href !== `/gold/${karat}`)} />
    </div>
  );
}

/** Silver page: international spot, ounce in pounds, gram in pounds. */
export async function SilverPageView({ lead, explain }: { lead: string; explain: ReactNode }) {
  const rates = await getRates();
  const silver = silverPrices(rates.usdPerOunceSilver ?? 0, rates.egpPerUsd);

  return (
    <div className="space-y-5">
      <PageTitle title="سعر الفضة في مصر اليوم" subtitle={`${longDate(rates.date)} · بالجنيه المصري`} />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />
      {rates.stale ? <StaleNote /> : null}

      <Card>
        <p className="text-sm text-navy-500">{lead}</p>
        <p className="mt-3 text-3xl font-extrabold tabular-nums text-navy-900">
          {silver ? money(silver.gram925Egp) : "—"}
          <span className="ms-1 text-sm font-bold text-navy-400">جنيه لجرام الفضة 925</span>
        </p>

        <ul className="mt-3 divide-y divide-navy-100 border-t border-navy-100">
          <PriceLine label="جرام الفضة 925" note="النسبة الشائعة في المشغولات المصرية" value={silver ? money(silver.gram925Egp) : "—"} />
          <PriceLine label="جرام الفضة الخالص (999)" value={silver ? money(silver.gramEgp) : "—"} />
          <PriceLine label="الأونصة بالجنيه المصري" value={silver ? money(silver.ounceEgp) : "—"} />
          <PriceLine
            label="الأونصة بالدولار"
            value={rates.usdPerOunceSilver ? decimal(rates.usdPerOunceSilver) : "—"}
            unit="دولار"
          />
        </ul>

        <SourceLine ounce={rates.usdPerOunce} usd={rates.egpPerUsd} silver={rates.usdPerOunceSilver} />
        <p className="mt-2 text-[11.5px] leading-relaxed text-navy-400">
          أسعار الفضة استرشادية زي الذهب: بضاف عليها مصنعية عند الشراء، والسعر النهائي من التاجر.
        </p>
      </Card>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-2 text-lg font-extrabold">عن سعر الفضة</h2>
        <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">{explain}</div>
      </Card>

      <RelatedLinks links={GOLD_LINKS} />
    </div>
  );
}

/** Global gold ounce, in dollars and in pounds. */
export async function OuncePageView({ lead, explain }: { lead: string; explain: ReactNode }) {
  const [rates, history] = await Promise.all([getRates(), getHistory()]);
  const gold = goldPrices(rates.usdPerOunce, rates.egpPerUsd);
  const today = cairoToday();

  const rows = history.rows
    .map((row) => ({ row, gold: goldPrices(row.usdPerOunce, row.egpPerUsd) }))
    .filter((entry) => entry.gold !== null)
    .reverse();

  return (
    <div className="space-y-5">
      <PageTitle title="سعر أونصة الذهب اليوم" subtitle={`${longDate(rates.date)} · السعر العالمي بالدولار والجنيه`} />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />
      {rates.stale ? <StaleNote /> : null}

      <Card>
        <p className="text-sm text-navy-500">{lead}</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-navy-900 p-3 text-white">
            <p className="text-[11px] font-semibold text-gold-300">الأونصة بالدولار</p>
            <p className="mt-1 text-xl font-extrabold tabular-nums">
              {rates.usdPerOunce > 0 ? money(rates.usdPerOunce) : "—"}
              <span className="ms-1 text-xs font-bold text-navy-200">دولار</span>
            </p>
          </div>
          <div className="rounded-xl bg-gold-100 p-3">
            <p className="text-[11px] font-semibold text-gold-700">الأونصة بالجنيه</p>
            <p className="mt-1 text-xl font-extrabold tabular-nums text-navy-900">
              {gold ? money(gold.ounceEgp) : "—"}
              <span className="ms-1 text-xs font-bold text-navy-500">جنيه</span>
            </p>
          </div>
        </div>

        <ul className="mt-3 divide-y divide-navy-100 border-t border-navy-100">
          <PriceLine label="الجرام عيار 24" value={gold ? money(gold.gram[24]) : "—"} />
          <PriceLine label="الجرام عيار 21" value={gold ? money(gold.gram[21]) : "—"} />
          <PriceLine label="١ دولار أمريكي" value={decimal(rates.egpPerUsd)} />
        </ul>

        <SourceLine ounce={rates.usdPerOunce} usd={rates.egpPerUsd} />
        <Disclaimer className="mt-3" />
      </Card>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-1 text-lg font-extrabold">سعر الأونصة آخر ٧ أيام</h2>
        <p className="mb-3 text-[11.5px] text-navy-400">
          أحدث يوم فيه بيانات: {historyLabel(rows[0]?.row.date ?? rates.date)}
        </p>
        <div className="rounded-xl ring-1 ring-navy-100">
          <table className="w-full text-[12.5px] sm:text-sm">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th scope="col" className="px-2 py-2 text-start text-[11px] font-bold">اليوم</th>
                <th scope="col" className="px-2 py-2 text-end text-[11px] font-bold">بالدولار</th>
                <th scope="col" className="px-2 py-2 text-end text-[11px] font-bold">بالجنيه</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {rows.map(({ row, gold: dayGold }) => (
                <tr key={row.date} className="bg-white">
                  <th scope="row" className="whitespace-nowrap px-2 py-2 text-start text-[11.5px] font-semibold text-navy-700">
                    {row.date === today ? "النهاردة" : historyLabel(row.date)}
                  </th>
                  <th scope="row" className="whitespace-nowrap px-2 py-2 text-start tabular-nums font-semibold text-navy-700">
                    {money(row.usdPerOunce)}
                  </th>
                  <td className="px-2 py-2 text-end font-bold tabular-nums text-navy-900">
                    {money(dayGold!.ounceEgp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {history.stale ? <StaleNote /> : null}
      </Card>

      <Card>
        <h2 className="mb-2 text-lg font-extrabold">إيه هي الأونصة؟</h2>
        <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">{explain}</div>
      </Card>

      <RelatedLinks links={GOLD_LINKS} />
    </div>
  );
}

/** One gram at 24, 21 and 18 karats, with the karat explanation. */
export async function GramPageView({ lead, explain }: { lead: string; explain: ReactNode }) {
  const [rates, history] = await Promise.all([getRates(), getHistory()]);
  const gold = goldPrices(rates.usdPerOunce, rates.egpPerUsd);
  const today = cairoToday();
  const karats = [24, 21, 18] as const;
  const top = gold ? gold.gram[24] : 0;

  return (
    <div className="space-y-5">
      <PageTitle title="سعر جرام الذهب في مصر" subtitle={`${longDate(rates.date)} · مقارنة العيارات بالجنيه المصري`} />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />
      {rates.stale ? <StaleNote /> : null}

      <Card>
        <p className="text-sm text-navy-500">{lead}</p>

        <ul className="mt-2 divide-y divide-navy-100">
          {karats.map((karat) => (
            <li key={karat} className="py-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-navy-900">جرام عيار {karat}</p>
                <p className="shrink-0 text-lg font-extrabold tabular-nums">
                  {gold ? money(gold.gram[karat]) : "—"}
                  <span className="ms-1 text-xs font-semibold text-navy-400">جنيه</span>
                </p>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-100" aria-hidden>
                <div
                  className="h-full rounded-full bg-gold-500"
                  style={{ width: top > 0 ? `${Math.round((gold!.gram[karat] / top) * 100)}%` : "0%" }}
                />
              </div>
            </li>
          ))}
        </ul>

        <SourceLine ounce={rates.usdPerOunce} usd={rates.egpPerUsd} />
        <Disclaimer className="mt-3" />
      </Card>

      <AdSlot placement="middle" />

      <Card>
        <h2 className="mb-1 text-lg font-extrabold">الفرق بين العيارات آخر ٧ أيام</h2>
        <p className="mb-3 text-[11.5px] text-navy-400">
          سعر الجرام بالجنيه المصري · أحدث يوم فيه بيانات: {historyLabel(history.rows.at(-1)?.date ?? rates.date)}
        </p>
        <div className="rounded-xl ring-1 ring-navy-100">
          <table className="w-full text-[12.5px] sm:text-sm">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th scope="col" className="px-1.5 py-2 text-start text-[11px] font-bold">اليوم</th>
                <th scope="col" className="px-1.5 py-2 text-end text-[11px] font-bold">عيار 24</th>
                <th scope="col" className="px-1.5 py-2 text-end text-[11px] font-bold">عيار 21</th>
                <th scope="col" className="px-1.5 py-2 text-end text-[11px] font-bold">عيار 18</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {history.rows
                .map((row) => ({ row, gold: goldPrices(row.usdPerOunce, row.egpPerUsd) }))
                .filter((entry) => entry.gold !== null)
                .reverse()
                .map(({ row, gold: dayGold }) => (
                  <tr key={row.date} className="bg-white">
                    <th scope="row" className="whitespace-nowrap px-1.5 py-2 text-start text-[11.5px] font-semibold text-navy-700">
                      {row.date === today ? "النهاردة" : historyLabel(row.date)}
                    </th>
                    <td className="px-1.5 py-2 text-end tabular-nums text-navy-700">{money(dayGold!.gram[24])}</td>
                    <td className="px-1.5 py-2 text-end font-bold tabular-nums text-navy-900">{money(dayGold!.gram[21])}</td>
                    <td className="px-1.5 py-2 text-end tabular-nums text-navy-700">{money(dayGold!.gram[18])}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {history.stale ? <StaleNote /> : null}
      </Card>

      <Card>
        <h2 className="mb-2 text-lg font-extrabold">إيه الفرق بين عيار ٢٤ و٢١ و١٨؟</h2>
        <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">{explain}</div>
      </Card>

      <RelatedLinks links={GOLD_LINKS.filter((link) => link.href !== "/gold/gram")} />
    </div>
  );
}
