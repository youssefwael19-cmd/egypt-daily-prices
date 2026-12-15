import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في المنيا",
  description: "الطقس في المنيا النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function MinyaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="minya"
      cityName="المنيا"
      slug="minya"
      lead="المنيا في شمال الصعيد على النيل، وجوها بين الصعيد والدلتا: حار جاف في الصيف، ومعتدل في الشتا مع ليل بارد."
      explain={
        <>
          <p>
            المنيا بتاخد حرارة الصعيد في الصيف، لكن الشتا فيها ألطف شوية من الجنوب. الرطوبة قليلة،
            والهوا بيبقى جاف أغلب السنة.
          </p>
          <p>
            الشبورة الصباحية بتظهر على النيل والطرق الزراعية في الشتا. لو مسافر على الطريق الصحراوي،
            خد بالك من الرؤية الصبح بدري.
          </p>
        </>
      }
    />
  );
}
