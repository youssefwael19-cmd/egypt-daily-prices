import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في طنطا",
  description: "الطقس في طنطا النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function TantaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="tanta"
      cityName="طنطا"
      slug="tanta"
      lead="طنطا في وسط الدلتا، جوها قريب من القاهرة، بس الرطوبة أعلى شوية بسبب الأرض الزراعية."
      explain={
        <>
          <p>
            الشتا في طنطا بارد ومطير أحيانًا، مع شبورة الصبح في الأيام الباردة. الصيف حار ورطب،
            والإحساس بيزيد في الضهر.
          </p>
          <p>
            الشبورة بتقلل الرؤية على الطرق الزراعية الصبح بدري، فخد بالك لو مسافر بالعربية. في الشتا
            خد جاكت، والصيف ملابس قطنية خفيفة.
          </p>
        </>
      }
    />
  );
}
