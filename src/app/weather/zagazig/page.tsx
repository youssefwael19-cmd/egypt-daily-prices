import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في الزقازيق",
  description: "الطقس في الزقازيق النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function ZagazigWeatherPage() {
  return (
    <CityWeatherPage
      cityId="zagazig"
      cityName="الزقازيق"
      slug="zagazig"
      lead="الزقازيق في شرق الدلتا، وجوها زي باقي مدن الدلتا: رطب شوية، وشتا بارد ومطير، وصيف حار."
      explain={
        <>
          <p>
            الأراضي الزراعية حوالين المدينة بتزوّد الرطوبة الصبح. الصيف حار ورطب في الضهر، والليل
            ألطف. الشتا بارد ومطير أحيانًا، والشبورة بتظهر في الأيام الباردة.
          </p>
          <p>
            الطرق الزراعية حوالين الزقازيق بتتأثر بالشبورة الصبح، فخد بالك لو مسافر بدري. في الصيف
            اشرب مية كتير، خصوصًا في ساعات الضهر.
          </p>
        </>
      }
    />
  );
}
