import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { Card, PageTitle } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "اتصل بنا",
  description: "كلمنا لو عندك سؤال أو ملاحظة على أسعار الموقع.",
};

export default function ContactPage() {
  return (
    <div className="space-y-5">
      <PageTitle title="اتصل بنا" subtitle="سؤال، تصحيح رقم، أو اقتراح؟ إحنا سامعينك" />

      <Card className="space-y-3 text-[14px] leading-relaxed text-navy-700">
        <p>أسرع طريقة إنك تكلمنا هي الإيميل:</p>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-block max-w-full break-all rounded-xl bg-navy-950 px-4 py-3 text-sm font-bold text-gold-300"
        >
          {SITE.email}
        </a>
        <p>بنسيب الإيميل ده لـ {SITE.owner}، وبيرد عادة في خلال يوم أو يومين.</p>
      </Card>

      <AdSlot placement="middle" />

      <Card className="space-y-3 text-[14px] leading-relaxed text-navy-700">
        <h2 className="text-lg font-extrabold text-navy-900">لو بتعمل بلاغ عن سعر غلط</h2>
        <p>
          اكتب لنا اسم الصفحة، والرقم اللي ظهر عندك، والوقت. لو معاك صورة من المحل أو البنك، ابعتها
          معاك — بتساعدنا نتأكد بسرعة.
        </p>
        <p className="text-[12.5px] text-navy-500">
          ملاحظة: إحنا مش بنبيع ذهب ولا عملات، ومش بنقدم نصيحة استثمارية. الأرقام للاسترشاد فقط.
        </p>
      </Card>
    </div>
  );
}
