import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في الإسكندرية",
  description: "الطقس في الإسكندرية النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function AlexandriaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="alexandria"
      cityName="الإسكندرية"
      slug="alexandria"
      lead="الإسكندرية على البحر المتوسط، فالجو فيها أبرد ورطب أكتر من القاهرة، والرياح أقوى."
      explain={
        <>
          <p>
            الشتا في الإسكندرية مطير: أشهر المطر من نوفمبر لحد فبراير، ومعاه رياح شمالية غربية قوية.
            الصيف معتدل ورطب، والرطوبة بتخلي الإحساس بالحرارة أعلى من الرقم المكتوب.
          </p>
          <p>
            لو خارج الصبح أو بالليل في الشتا، خد جاكيت مقاوم للمطر. الصيف بيحتاج ملابس قطنية خفيفة،
            والأفضل تتجنب الشمس وقت الظهر.
          </p>
        </>
      }
    />
  );
}
