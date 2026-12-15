import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في بورسعيد",
  description: "الطقس في بورسعيد النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function PortSaidWeatherPage() {
  return (
    <CityWeatherPage
      cityId="port-said"
      cityName="بورسعيد"
      slug="port-said"
      lead="بورسعيد على البحر المتوسط عند مدخل القناة، فجوها بحري ورطب طول السنة، والهوا بيخفف حرارة الصيف."
      explain={
        <>
          <p>
            المدن الساحلية على المتوسط بتبقى ألطف من الداخل في الصيف، لكن الرطوبة فيها عالية. الشتا
            بارد ومطير أكتر من القاهرة، والهوا الشمالي بيزيد الإحساس بالبرودة.
          </p>
          <p>
            الشبورة والرياح القوية ممكن تأثر على الحركة في الميناء والطرق الساحلية. لو عندك مشوار على
            الكورنيش، خد جاكت في الشتا واتأكد من حالة البحر قبل النزول.
          </p>
        </>
      }
    />
  );
}
