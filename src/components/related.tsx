import Link from "next/link";
import { Card } from "./ui";

export type RelatedLink = { href: string; label: string };

export function RelatedLinks({
  links,
  title = "صفحات تانية تهمك",
}: {
  links: RelatedLink[];
  title?: string;
}) {
  return (
    <Card>
      <h2 className="mb-3 text-lg font-extrabold">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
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
    </Card>
  );
}

export const GOLD_LINKS: RelatedLink[] = [
  { href: "/gold", label: "كل العيارات" },
  { href: "/gold/24", label: "ذهب عيار 24" },
  { href: "/gold/22", label: "ذهب عيار 22" },
  { href: "/gold/21", label: "ذهب عيار 21" },
  { href: "/gold/18", label: "ذهب عيار 18" },
  { href: "/gold/14", label: "ذهب عيار 14" },
  { href: "/gold/12", label: "ذهب عيار 12" },
  { href: "/gold/gram", label: "سعر الجرام" },
  { href: "/gold/ounce", label: "الأونصة" },
  { href: "/gold/used", label: "شراء المستعمل" },
  { href: "/gold/sell", label: "إزاي تبيع ذهبك" },
  { href: "/gold/making-charges", label: "المصنعية" },
  { href: "/gold/21-vs-18", label: "٢١ ولا ١٨؟" },
  { href: "/gold/calculate", label: "احسب سعر الذهب" },
  { href: "/gold/exchange", label: "استبدال الذهب" },
  { href: "/silver", label: "الفضة" },
];

export const CURRENCY_LINKS: RelatedLink[] = [
  { href: "/currency", label: "كل العملات" },
  { href: "/currency/usd", label: "الدولار الأمريكي" },
  { href: "/currency/eur", label: "اليورو" },
  { href: "/currency/gbp", label: "الجنيه الإسترليني" },
  { href: "/currency/sar", label: "الريال السعودي" },
  { href: "/currency/aed", label: "الدرهم الإماراتي" },
  { href: "/currency/kwd", label: "الدينار الكويتي" },
  { href: "/currency/qar", label: "الريال القطري" },
  { href: "/currency/bhd", label: "الدينار البحريني" },
  { href: "/currency/omr", label: "الريال العماني" },
  { href: "/currency/jod", label: "الدينار الأردني" },
  { href: "/currency/try", label: "الليرة التركية" },
  { href: "/currency/cny", label: "اليوان الصيني" },
];

export const WEATHER_LINKS: RelatedLink[] = [
  { href: "/weather", label: "كل المدن" },
  { href: "/weather/alexandria", label: "الإسكندرية" },
  { href: "/weather/giza", label: "الجيزة" },
  { href: "/weather/6-october", label: "٦ أكتوبر" },
  { href: "/weather/aswan", label: "أسوان" },
  { href: "/weather/luxor", label: "الأقصر" },
  { href: "/weather/hurghada", label: "الغردقة" },
  { href: "/weather/sharm-el-sheikh", label: "شرم الشيخ" },
  { href: "/weather/tanta", label: "طنطا" },
  { href: "/weather/mansoura", label: "المنصورة" },
  { href: "/weather/damietta", label: "دمياط" },
  { href: "/weather/zagazig", label: "الزقازيق" },
  { href: "/weather/port-said", label: "بورسعيد" },
  { href: "/weather/ismailia", label: "الإسماعيلية" },
  { href: "/weather/suez", label: "السويس" },
  { href: "/weather/fayoum", label: "الفيوم" },
  { href: "/weather/beni-suef", label: "بني سويف" },
  { href: "/weather/minya", label: "المنيا" },
  { href: "/weather/sohag", label: "سوهاج" },
  { href: "/weather/qena", label: "قنا" },
  { href: "/weather/marsa-matrouh", label: "مرسى مطروح" },
];
