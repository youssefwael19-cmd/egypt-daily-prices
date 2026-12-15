import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في ٦ أكتوبر",
  description: "الطقس في مدينة ٦ أكتوبر النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function OctoberWeatherPage() {
  return (
    <CityWeatherPage
      cityId="october"
      cityName="٦ أكتوبر"
      slug="6-october"
      lead="مدينة ٦ أكتوبر على حدود الصحراء غرب الجيزة، فجوها أنشف من القاهرة وأبرد بالليل، والهوا فيها مفتوح أكتر."
      explain={
        <>
          <p>
            لأن المدينة بعيدة عن النيل ومناطق الزراعة، الرطوبة فيها أقل. الصيف حار في الضهر بس الليل
            بيبقى ألطف من وسط القاهرة. الشتا بارد، والشبورة بتظهر الصبح على الطرق الصحراوية.
          </p>
          <p>
            الطرق السريعة حوالين المدينة بتتأثر بالشبورة في الشتا، فخد بالك لو بتسافر الصبح بدري.
            وفي الصيف الشمس قوية في الضهر، فالأحسن تخرج بعد العصر.
          </p>
        </>
      }
    />
  );
}
