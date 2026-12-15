import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { Card, PageTitle } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة الخصوصية في موقع أسعار مصر: إيه البيانات اللي بتتجمع وإزاي بنستخدمها.",
};

const UPDATED = "ديسمبر 2026";

export default function PrivacyPage() {
  return (
    <div className="space-y-5">
      <PageTitle title="سياسة الخصوصية" subtitle={`آخر تحديث: ${UPDATED}`} />

      <Card className="space-y-4 text-[14px] leading-relaxed text-navy-700">
        <p>
          السياسة دي بتوضح إيه البيانات اللي بتتجمع لما تفتح {SITE.name}، وإزاي بنستخدمها. إحنا
          بنحاول نجمع أقل قدر ممكن من البيانات.
        </p>

        <div>
          <h2 className="mb-1 text-lg font-extrabold text-navy-900">١. بيانات بنجمعها</h2>
          <ul className="list-inside list-disc space-y-1">
            <li>مفيش حسابات ومفيش تسجيل دخول، فمفيش اسم ولا إيميل بناخده منك.</li>
            <li>
              سيرفر الاستضافة بيسجّل بيانات تقنية عادية (زي نوع المتصفح والوقت) لأغراض الأمان
              والأداء.
            </li>
            <li>لو راسلتنا على الإيميل، بنحتفظ بالرسالة عشان نرد عليك.</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-1 text-lg font-extrabold text-navy-900">٢. الإعلانات</h2>
          <p>
            الموقع ممكن يعرض إعلانات من شبكات إعلانية خارجية. الشبكات دي ممكن تستخدم كوكيز أو
            معرّفات مشابهة عشان تعرض إعلانات مناسبة ليك، وده بيحصل على مسؤوليتها هي ووفق سياستها.
            إحنا مش بناخد منك بيانات شخصية عشان نعرض إعلانات.
          </p>
          <p className="mt-2">
            تقدر توقف الكوكيز المخصصة للإعلانات من إعدادات المتصفح، أو من إعدادات إعلانات جوجل
            (لو الموقع بيستخدمها):{" "}
            <span className="break-all font-semibold">https://myadcenter.google.com</span>
          </p>
        </div>

        <div>
          <h2 className="mb-1 text-lg font-extrabold text-navy-900">٣. مصادر الأرقام</h2>
          <p>
            أسعار العملات والذهب والطقس بنجيبها من خدمات عامة (open.er-api.com و currency-api و
            Open-Meteo) من سيرفر الموقع. يعني انت مش بتتواصل مع الخدمات دي بشكل مباشر.
          </p>
        </div>

        <div>
          <h2 className="mb-1 text-lg font-extrabold text-navy-900">٤. حقوقك</h2>
          <p>
            تقدر تطلب مننا حذف أي رسالة بعتّها لنا في أي وقت. راسلنا على{" "}
            <a href={`mailto:${SITE.email}`} className="break-all font-semibold text-navy-900 underline decoration-gold-400 underline-offset-4">
              {SITE.email}
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="mb-1 text-lg font-extrabold text-navy-900">٥. تغييرات على السياسة</h2>
          <p>
            لو غيّرنا حاجة في السياسة، بنحدّث التاريخ فوق. استمرارك في استخدام الموقع بعد التحديث
            معناه إنك موافق على النسخة الجديدة.
          </p>
        </div>
      </Card>

      <AdSlot placement="middle" />

      <Card className="text-[13px] leading-relaxed text-navy-600">
        <p>
          الأرقام اللي في الموقع استرشادية للمتابعة اليومية، وليست عرض سعر من محل أو بنك، ولا نصيحة
          مالية. قبل أي شراء أو بيع، اتأكد من السعر المعلن عند الصايغ أو البنك.
        </p>
      </Card>
    </div>
  );
}
