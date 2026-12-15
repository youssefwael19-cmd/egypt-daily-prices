import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في مرسى مطروح",
  description: "الطقس في مرسى مطروح النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function MarsaMatrouhWeatherPage() {
  return (
    <CityWeatherPage
      cityId="marsa-matrouh"
      cityName="مرسى مطروح"
      slug="marsa-matrouh"
      lead="مرسى مطروح على البحر المتوسط في أقصى الغرب، ومن أنعم مدن مصر في الصيف. الشتا فيها بارد ومطير والرياح قوية."
      explain={
        <>
          <p>
            البحر بيخلي الصيف معتدل، والحرارة نادرًا ما تكون شديدة زي الداخل. الشتا بارد ومطير، والهوا
            الشمالي بيزيد الإحساس بالبرودة على الشاطئ.
          </p>
          <p>
            الرياح والبحر ممكن يكونوا قويين في بعض الأيام، فتابع حالة البحر قبل أي نزول. في الشتا خد
            ملابس ثقيلة، وفي الصيف خد حاجة خفيفة للّيل لأن الجو بيبرد بعد الغروب.
          </p>
        </>
      }
    />
  );
}
