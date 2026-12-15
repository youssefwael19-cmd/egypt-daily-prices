import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في سوهاج",
  description: "الطقس في سوهاج النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function SohagWeatherPage() {
  return (
    <CityWeatherPage
      cityId="sohag"
      cityName="سوهاج"
      slug="sohag"
      lead="سوهاج في وسط الصعيد، وجوها أدفأ من القاهرة في الشتا وأشد حرارة في الصيف، والرطوبة فيها قليلة."
      explain={
        <>
          <p>
            الصعيد بعيد عن البحر، فالجو جاف. الصيف حار جدًا في الضهر، والشمس قوية. الشتا معتدل في
            النهار وبارد في الليل، والفرق بين النهار والليل كبير.
          </p>
          <p>
            الأتربة ممكن تظهر لو الرياح جنوبية. وفي الشتا الصبح ممكن يكون فيه شبورة خفيفة على النيل.
            خد بالك من فرق الحرارة بين النهار والليل لما تسافر.
          </p>
        </>
      }
    />
  );
}
