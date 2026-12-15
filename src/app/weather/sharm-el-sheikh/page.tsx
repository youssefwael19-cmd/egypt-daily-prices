import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في شرم الشيخ",
  description: "الطقس في شرم الشيخ النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function SharmWeatherPage() {
  return (
    <CityWeatherPage
      cityId="sharm"
      cityName="شرم الشيخ"
      slug="sharm-el-sheikh"
      lead="شرم الشيخ على خليج العقبة، جوها جاف ومشمس، والمية دافية أكتر من البحر المتوسط في الشتا."
      explain={
        <>
          <p>
            الصيف حار، والشتا لطيف نهارًا ومعتدل بالليل، وده اللي بيخليها مقصد سياحي طول السنة. المطر
            يكاد يكون معدوم.
          </p>
          <p>
            الجبال حوالين المدينة بترد الهوا، فالإحساس في الصحراء أعلى من الساحل. لو طالع رحلة سفاري،
            خد جاكت للليل، الفرق في الحرارة كبير بعد الغروب.
          </p>
        </>
      }
    />
  );
}
