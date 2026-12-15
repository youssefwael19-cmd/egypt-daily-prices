import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في السويس",
  description: "الطقس في السويس النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function SuezWeatherPage() {
  return (
    <CityWeatherPage
      cityId="suez"
      cityName="السويس"
      slug="suez"
      lead="السويس على خليج السويس، فجوها بين البحر والصحراء: حار في الصيف، ورطب شوية بسبب البحر، وبارد بالليل في الشتا."
      explain={
        <>
          <p>
            الرياح في السويس بتكون نشطة أحيانًا، وبتزيد الإحساس بالبرودة في الشتا. الأتربة ممكن تظهر
            في الأيام اللي فيها رياح جنوبية، وبتقلل الرؤية على طرق الصحراء.
          </p>
          <p>
            في الصيف الحرارة عالية في الضهر، والأفضل تتجنب المشي في الشمس. في الشتا خد جاكت، خصوصًا
            بالليل على الكورنيش.
          </p>
        </>
      }
    />
  );
}
