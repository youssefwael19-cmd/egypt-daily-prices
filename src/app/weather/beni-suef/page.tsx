import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في بني سويف",
  description: "الطقس في بني سويف النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function BeniSuefWeatherPage() {
  return (
    <CityWeatherPage
      cityId="beni-suef"
      cityName="بني سويف"
      slug="beni-suef"
      lead="بني سويف على بداية الصعيد، فجوها مزيج بين الدلتا والصعيد: صيف حار وشمس قوية، وشتا معتدل مع ليل بارد."
      explain={
        <>
          <p>
            المدينة على النيل، ففيها مساحات زراعية بترفع الرطوبة شوية الصبح. باقي اليوم الجو جاف
            والشمس قوية في الصيف.
          </p>
          <p>
            في الشتا الشبورة بتظهر الصبح على النيل والطرق الزراعية، وبتقلل الرؤية. لو عندك مشوار بدري،
            اطلع بعد ما الشبورة تتفتح، وخد جاكت.
          </p>
        </>
      }
    />
  );
}
