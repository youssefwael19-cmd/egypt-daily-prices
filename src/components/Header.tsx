"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-gold-500/30 bg-navy-950 text-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 pt-3">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-gold-300 to-gold-600 text-base font-extrabold text-navy-950">
            ع
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-extrabold leading-tight">{SITE.name}</span>
            <span className="block truncate text-[11px] leading-tight text-navy-300">{SITE.tagline}</span>
          </span>
        </Link>
      </div>

      <nav aria-label="التنقل" className="mx-auto max-w-3xl">
        <ul className="no-scrollbar flex justify-between gap-0.5 overflow-x-auto px-2 py-2">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? "bg-gold-500 text-navy-950"
                      : "text-navy-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
