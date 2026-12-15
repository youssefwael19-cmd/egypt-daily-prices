import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في المنصورة",
  description: "الطقس في المنصورة النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function MansouraWeatherPage() {
  return (
    <CityWeatherPage
      cityId="mansoura"
      cityName="المنصورة"
      slug="mansoura"
      lead="المنصورة في قلب الدلتا على فرع دمياط من النيل، وجوها رطب شوية بسبب الأراضي الزراعية، وبارد في الشتا."
      explain={
        <>
          <p>
            الدلتا بتشترك في نفس النمط: شتا بارد ومطير، وصيف حار ورطب. الشبورة الصباحية شائعة في
            الأيام الباردة، وبتقلل الرؤية على الطرق الزراعية.
          </p>
          <p>
            لأن الأرض زراعية والمياه قريبة، الرطوبة بتبقى أعلى من القاهرة. في الصيف ده بيزوّد الإحساس
            بالحرارة، وفي الشتا بيزوّد الإحساس بالبرودة.
          </p>
        </>
      }
    />
  );
}
