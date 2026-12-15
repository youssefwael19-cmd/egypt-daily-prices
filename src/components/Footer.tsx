import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-950 text-navy-200">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm font-bold text-white">{SITE.name}</p>
        <p className="mt-1 text-xs leading-relaxed text-navy-300">
          أرقام استرشادية للمتابعة اليومية. أسعار الذهب محسوبة من السعر العالمي وسعر الدولار، وليست سعر
          محل أو مصنعية.
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <li>
            <Link className="hover:text-gold-300" href="/about">
              عن الموقع
            </Link>
          </li>
          <li>
            <Link className="hover:text-gold-300" href="/contact">
              اتصل بنا
            </Link>
          </li>
          <li>
            <Link className="hover:text-gold-300" href="/privacy">
              سياسة الخصوصية
            </Link>
          </li>
        </ul>

        <p className="mt-5 border-t border-white/10 pt-4 text-[11px] text-navy-400">
          © {new Date().getFullYear()} {SITE.name}. كل الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
