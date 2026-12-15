import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في الفيوم",
  description: "الطقس في الفيوم النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function FayoumWeatherPage() {
  return (
    <CityWeatherPage
      cityId="fayoum"
      cityName="الفيوم"
      slug="fayoum"
      lead="الفيوم في منخفض غرب النيل، وفيها بحيرة قارون وأراضي زراعية. الجو معتدل شوية، والرطوبة أعلى من المناطق الصحراوية حوالين."
      explain={
        <>
          <p>
            وجود البحيرة والأراضي الزراعية بيلطف الجو، فالصيف أقل حرارة من الصعيد، والشتا بارد مع
            شبورة صباحية على البحيرة.
          </p>
          <p>
            الفيوم مشهورة بالرحلات، ولو رايح في الصيف، ابدأ بدري وابعد عن الضهر. في الشتا خد جاكت
            خفيف، خصوصًا لو هتبيت في مكان قريب من البحيرة.
          </p>
        </>
      }
    />
  );
}
