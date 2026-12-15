import type { Metadata } from "next";
import { CurrencyDetailView } from "@/components/currency-detail";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "سعر اليورو بالجنيه المصري اليوم",
  description:
    "سعر اليورو الأوروبي مقابل الجنيه المصري اليوم، وكام جنيه لكل ١٠٠ يورو، مع جدول آخر ٧ أيام.",
};

export default function EurPage() {
  return (
    <CurrencyDetailView
      code="EUR"
      lead="اليورو عملة ٢٠ دولة في أوروبا، وهو تاني أهم عملة في العالم بعد الدولار."
      explain={
        <>
          <p>
            اليورو مش مربوط بالدولار، فسعره العالمي بيتحرك كل يوم. يعني سعره بالجنيه المصري بيتحرك
            بسببين: حركة اليورو في العالم، وحركة الدولار مقابل الجنيه.
          </p>
          <p>
            اليورو بيتقسم لـ ١٠٠ سنت. لو مسافر أوروبا أو بتحوّل فلوس، قارن سعر النهاردة بسعر إمبارح
            من الجدول اللي تحت.
          </p>
          <p>
            الأرقام من سوق العملات العالمي، والبنك بيزود فرق بسيط على السعر ده.
          </p>
        </>
      }
    />
  );
}
