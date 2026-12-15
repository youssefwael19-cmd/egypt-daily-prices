import type { ReactNode } from "react";

export function UpdateStamp({
  time,
  date,
  stale,
  source,
}: {
  time: string;
  date: string;
  stale?: boolean;
  source?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-relaxed text-navy-400">
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${stale ? "bg-amber-500" : "bg-emerald-500"}`}
        aria-hidden
      />
      <span>{stale ? "بيانات محفوظة" : "آخر تحديث"}</span>
      <time dateTime={date} className="font-semibold text-navy-500">
        {time}
      </time>
      <span>· بتوقيت القاهرة</span>
      {source ? <span className="hidden sm:inline">· المصدر: {source}</span> : null}
    </div>
  );
}

export function StaleNote({ children }: { children?: ReactNode }) {
  return (
    <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-[12px] leading-relaxed text-amber-800 ring-1 ring-amber-200">
      {children ??
        "المصدر مش رادّ دلوقتي، فبنعرض لك آخر أرقام اتسجلت. هتتحدّث لوحدها أول ما المصدر يرجّع."}
    </p>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">{title}</h1>
      {subtitle ? <p className="mt-1 text-sm leading-relaxed text-navy-500">{subtitle}</p> : null}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-100 sm:p-5 ${className}`}
    >
      {children}
    </section>
  );
}

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p
      className={`rounded-xl bg-gold-100 px-3 py-2.5 text-[11.5px] leading-relaxed text-gold-700 ring-1 ring-gold-200 ${className}`}
    >
      <strong className="font-bold">أسعار استرشادية:</strong> أسعار الذهب محسوبة من سعر الأونصة
      العالمي بالدولار وسعر الدولار مقابل الجنيه. سعر المحل بيزيد عليها مصنعية وضريبة، والسعر
      النهائي عند البيع أو الشراء هو اللي يقوله الصايغ.
    </p>
  );
}
