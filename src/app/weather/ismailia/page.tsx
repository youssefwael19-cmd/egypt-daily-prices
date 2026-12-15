import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في الإسماعيلية",
  description: "الطقس في الإسماعيلية النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function IsmailiaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="ismailia"
      cityName="الإسماعيلية"
      slug="ismailia"
      lead="الإسماعيلية على بحيرة التمساح وقناة السويس، وجوها معتدل نسبيًا: رطوبة من البحيرة وحرارة أقل من القاهرة في الصيف."
      explain={
        <>
          <p>
            وجود المياه حوالين المدينة بيلطف الجو شوية، لكنه بيزوّد الرطوبة. الشتا بارد ومطير أحيانًا،
            والصباح فيه شبورة على الطرق الزراعية.
          </p>
          <p>
            المنطقة فيها أراضي زراعية كتير، فالشبورة الصباحية بتقلل الرؤية على الطرق الفرعية. خد بالك
            لو بتسوق الصبح بدري، وسيب مسافة أكبر بينك وبين العربيات.
          </p>
        </>
      }
    />
  );
}
