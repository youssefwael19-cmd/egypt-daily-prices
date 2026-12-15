import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في الأقصر",
  description: "الطقس في الأقصر النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function LuxorWeatherPage() {
  return (
    <CityWeatherPage
      cityId="luxor"
      cityName="الأقصر"
      slug="luxor"
      lead="الأقصر في الصعيد، جوها جاف ومشمس معظم أيام السنة، والفرق بين النهار والليل واضح."
      explain={
        <>
          <p>
            أحسن وقت للزيارة من أكتوبر لحد مارس: النهار معتدل والليل بارد شوية. الصيف حار جدًا وقت
            الظهر، فالأفضل تزور المعابد الصبح بدري أو بعد العصر.
          </p>
          <p>
            المطر نادر، والشمس قوية طول السنة. خد مية، وغطي راسك، وهات جاكت خفيف لو خارج بالليل في
            الشتا.
          </p>
        </>
      }
    />
  );
}
