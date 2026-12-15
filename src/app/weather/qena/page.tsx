import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في قنا",
  description: "الطقس في قنا النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function QenaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="qena"
      cityName="قنا"
      slug="qena"
      lead="قنا في جنوب الصعيد على النيل، وجوها من أحر مناطق مصر في الصيف، مع شتا معتدل في النهار وبارد في الليل."
      explain={
        <>
          <p>
            الجو جاف والشمس قوية، والرطوبة قليلة جدًا. الصيف طويل وحار، والحرارة في الضهر بتوصل لمستويات
            عالية. الشتا قصير ومعتدل.
          </p>
          <p>
            الأتربة والرياح ممكن تظهر في فترات التغيير. لو هتزور الآثار في المنطقة، الأحسن تخرج الصبح
            بدري أو بعد العصر، واشرب مية كتير.
          </p>
        </>
      }
    />
  );
}
