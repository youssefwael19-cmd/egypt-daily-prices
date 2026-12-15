import type { ReactNode } from "react";
import { AdSlot } from "./AdSlot";
import { GOLD_LINKS, RelatedLinks } from "./related";
import { Card, Disclaimer, PageTitle, StaleNote, UpdateStamp } from "./ui";
import { getRates } from "@/lib/data";
import { cairoTime, longDate, money, decimal } from "@/lib/format";
import { goldPrices, kiloPrice } from "@/lib/gold";

/**
 * Numbers in the text are written as tokens and filled from the live data,
 * so a guide never shows a price we made up. Tokens:
 * {{gram24}} {{gram22}} {{gram21}} {{gram18}} {{gram14}} {{kilo21}} {{pound}}
 * {{ounceUsd}} {{usdEgp}}
 */
function makeFiller(rates: Awaited<ReturnType<typeof getRates>>): (text: string) => string {
  const gold = goldPrices(rates.usdPerOunce, rates.egpPerUsd);
  const table: Record<string, string> = gold
    ? {
        gram24: money(gold.gram[24]),
        gram22: money(gold.gram[22]),
        gram21: money(gold.gram[21]),
        gram18: money(gold.gram[18]),
        gram14: money(gold.gram[14]),
        kilo21: money(kiloPrice(gold.gram[21])),
        pound: money(gold.pound),
        ounceUsd: money(rates.usdPerOunce),
        usdEgp: decimal(rates.egpPerUsd),
      }
    : {};

  return (text: string) =>
    text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => table[key] ?? match);
}

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  /** optional bullet list under the paragraphs */
  list?: string[];
};

/** Plain Arabic guide page: live numbers on top, then long text, then links. */
export async function GuidePage({
  title,
  lead,
  sections,
  links,
}: {
  title: string;
  lead: string;
  sections: GuideSection[];
  links?: { href: string; label: string }[];
}) {
  const rates = await getRates();
  const fill = makeFiller(rates);
  const gold = goldPrices(rates.usdPerOunce, rates.egpPerUsd);

  return (
    <div className="space-y-5">
      <PageTitle title={title} subtitle={`${longDate(rates.date)} · أسعار النهاردة الحقيقية جوه الصفحة`} />
      <UpdateStamp time={cairoTime(rates.updatedAt)} date={rates.updatedAt} stale={rates.stale} source={rates.source} />

      <Card>
        <p className="text-sm leading-relaxed text-navy-600">{fill(lead)}</p>
        {gold ? (
          <ul className="mt-3 divide-y divide-navy-100 border-t border-navy-100">
            {[
              { label: "جرام عيار 24", value: gold.gram[24] },
              { label: "جرام عيار 21", value: gold.gram[21] },
              { label: "جرام عيار 18", value: gold.gram[18] },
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
          <p className="mt-3 text-sm text-navy-500">أسعار الذهب مش متاحة دلوقتي.</p>
        )}
        {rates.stale ? <StaleNote /> : null}
        <Disclaimer className="mt-3" />
      </Card>

      <AdSlot placement="middle" />

      {sections.map((section) => (
        <Card key={section.heading}>
          <h2 className="mb-2 text-lg font-extrabold text-navy-900">{fill(section.heading)}</h2>
          <div className="space-y-2 text-[13px] leading-relaxed text-navy-600">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{fill(paragraph)}</p>
            ))}
            {section.list ? (
              <ul className="list-disc space-y-1 pe-5 marker:text-gold-500">
                {section.list.map((item) => (
                  <li key={item.slice(0, 40)}>{fill(item)}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </Card>
      ))}

      <RelatedLinks links={links ?? GOLD_LINKS} />
    </div>
  );
}
