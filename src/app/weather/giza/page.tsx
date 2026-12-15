import type { Metadata } from "next";
import { CityWeatherPage } from "@/components/city-weather";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "حالة الطقس في الجيزة",
  description: "الطقس في الجيزة النهاردة والأيام الثلاثة القادمة: أعلى وأقل درجة، ووصف الحالة بالعربي.",
};

export default function GizaWeatherPage() {
  return (
    <CityWeatherPage
      cityId="giza"
      cityName="الجيزة"
      slug="giza"
      lead="الجيزة ملزوقة في القاهرة، وجوها قريب منه جدًا. الفرق إن المناطق الغربية منها زي ٦ أكتوبر والشيخ زايد أوسع وأهدى، والجو فيها أبرد شوية بالليل."
      explain={
        <>
          <p>
            الجيزة بتشترك في نفس جو القاهرة: شتا بارد ومطير أحيانًا، وصيف حار ورطب. الشبورة الصباحية
            بتظهر في الأيام الباردة وبتقلل الرؤية على الطرق السريعة.
          </p>
          <p>
            لو ساكن في المناطق الجديدة غرب الجيزة، خد بالك إن الحرارة بالليل أقل من وسط البلد، والهوا
            بيبقى أنشف. في الشتا خد جاكت خفيف، وفي الصيف اشرب مية كتير.
          </p>
        </>
      }
    />
  );
}
