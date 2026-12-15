import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في الغردقة",
  description: "الطقس في الغردقة النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function HurghadaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="hurghada"
      cityName="الغردقة"
      slug="hurghada"
      lead="الغردقة على البحر الأحمر، جوها مشمس معظم أيام السنة ومياهها هادية، فهي من أشهر مدن الغطس."
      explain={
        <>
          <p>
            الصيف حار ورطب على الساحل، والشتا لطيف نهارًا ومعتدل بالليل. المطر نادر جدًا، فالسما صافية
            أغلب السنة.
          </p>
          <p>
            الرياح بتيجي من البحر، فالإحساس على الشاطئ أرحم من الداخل. لو رايح رحلة بحرية، شوف سرعة
            الرياح والموج قبل ما تطلع.
          </p>
        </>
      }
    />
  );
}
