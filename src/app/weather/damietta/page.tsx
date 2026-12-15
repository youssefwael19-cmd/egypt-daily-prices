import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في دمياط",
  description: "الطقس في دمياط النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function DamiettaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="damietta"
      cityName="دمياط"
      slug="damietta"
      lead="دمياط على مصب النيل في البحر المتوسط، فجوها بحري ورطب، والهوا الشمالي بيخفف حرارة الصيف ويزود البرودة في الشتا."
      explain={
        <>
          <p>
            الرطوبة في دمياط عالية طول السنة بسبب البحر والنيل. الصيف حار ورطب، لكن الهوا البحر يخفف
            الإحساس في الأماكن القريبة من الشاطئ.
          </p>
          <p>
            الشتا بارد ومطير، والرياح ممكن تكون قوية على الشاطئ. لو رايح رحلة بحرية، تابع حالة البحر
            الأول، وخد جاكت في الشتا.
          </p>
        </>
      }
    />
  );
}
