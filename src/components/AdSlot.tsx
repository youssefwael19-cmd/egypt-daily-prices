import { AD_CODE } from "./ad-code";

type Placement = "top" | "middle";

const SIZES: Record<Placement, string> = {
  top: "min-h-[100px]",
  middle: "min-h-[250px]",
};

const HINTS: Record<Placement, string> = {
  top: "بانر علوي",
  middle: "بانر وسط المحتوى",
};

export function AdSlot({ placement }: { placement: Placement }) {
  const code = AD_CODE[placement];

  return (
    <aside aria-label="مساحة إعلانية" className="my-5">
      {code ? (
        <>
          <p className="mb-1 text-[11px] font-semibold tracking-wide text-navy-400">إعلان</p>
          <div className="overflow-hidden rounded-xl">{code}</div>
        </>
      ) : (
        <div
          className={`flex ${SIZES[placement]} items-center justify-center rounded-xl border border-dashed border-navy-200 bg-white/60 px-3 text-center`}
        >
          <span className="text-[11px] leading-relaxed text-navy-300">
            مساحة إعلانية
            <br />
            <span className="text-[10px]">{HINTS[placement]} — 100% عرض الشاشة</span>
          </span>
        </div>
      )}
    </aside>
  );
}
