import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في أسوان",
  description: "الطقس في أسوان النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function AswanWeatherPage() {
  return (
    <CityWeatherPage
      cityId="aswan"
      cityName="أسوان"
      slug="aswan"
      lead="أسوان في الجنوب، من أكتر مدن مصر حرارة وجفاف. الفرق بين أعلى وأقل درجة في اليوم كبير."
      explain={
        <>
          <p>
            الصيف في أسوان طويل وحار جدًا، ودرجات الحرارة ممكن تعدي ٤٥. الشتا لطيف نهارًا، لكن الليل
            بيبرد، فخد جاكت خفيف لو مسافر الشتا.
          </p>
          <p>
            الجو جاف، فالشمس قوية حتى لو الإحساس مش حر. اشرب مية أكتر من المعتاد، وغطي راسك وقت الظهر.
          </p>
        </>
      }
    />
  );
}
