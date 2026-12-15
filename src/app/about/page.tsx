import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Card, PageTitle } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "عن الموقع",
  description: "أسعار مصر: موقع بسيط يعرض أسعار الذهب والدولار والطقس في مصر كل يوم، ويحدّث نفسه تلقائيًا.",
};

export default function AboutPage() {
  return (
    <div className="space-y-5">
      <PageTitle title="عن الموقع" subtitle="مين إحنا، وبنحسب الأرقام إزاي" />

      <Card className="space-y-3 text-[14px] leading-relaxed text-navy-700">
        <p>
          {SITE.name} موقع صغير بيعرض لك الأرقام اللي الناس في مصر بتتابعها كل يوم: سعر جرام الذهب،
          سعر الدولار وباقي العملات، والطقس في أهم ٤ مدن. الفكرة كلها إنك تلاقي الرقم بسرعة من
          الموبايل، من غير إعلانات منبثقة ولا أخبار مزعجة.
        </p>
        <p>
          الموقع بيسحبه من مصادر عامة مجانية، وبيحدّث الأرقام لوحده: الذهب والعملات كل ربع ساعة
          تقريبًا، والطقس كل ساعة. مش محتاج تسجّل ولا تحمّل أي تطبيق.
        </p>
      </Card>

      <AdSlot placement="middle" />

      <Card className="space-y-3 text-[14px] leading-relaxed text-navy-700">
        <h2 className="text-lg font-extrabold text-navy-900">الذهب بيتحسب إزاي؟</h2>
        <p>
          بنجيب سعر الأونصة العالمي بالدولار، ونضربه في سعر الدولار مقابل الجنيه، وبعدين نقسم على
          ٣١.١٠٣ جرام (وزن الأونصة)، ونطلع منه عيار ٢١ و١٨ و١٤. الجنيه الذهب = ٨ جرام من عيار ٢١.
        </p>
        <p>
          يعني الأرقام دي <strong>استرشادية</strong>. سعر المحل بيزيد عليها مصنعية وضريبة، وبيختلف من
          صايغ للتاني.
        </p>

        <h2 className="pt-2 text-lg font-extrabold text-navy-900">مصادر البيانات</h2>
        <ul className="list-inside list-disc space-y-1 text-[13.5px]">
          <li>أسعار العملات: open.er-api.com و currency-api</li>
          <li>سعر الذهب العالمي: gold-api.com و currency-api</li>
          <li>الطقس: Open-Meteo</li>
        </ul>
      </Card>

      <Card className="text-[14px] leading-relaxed text-navy-700">
        <p>
          عندك سؤال أو لقيت رقم غلط؟{" "}
          <Link href="/contact" className="font-bold text-navy-900 underline decoration-gold-400 decoration-2 underline-offset-4">
            كلّمنا من هنا
          </Link>
          .
        </p>
      </Card>
    </div>
  );
}
