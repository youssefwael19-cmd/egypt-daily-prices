export const CITIES = [
  { id: "cairo", name: "القاهرة", lat: 30.0444, lon: 31.2357 },
  { id: "alexandria", name: "الإسكندرية", lat: 31.2001, lon: 29.9187 },
  { id: "giza", name: "الجيزة", lat: 30.0131, lon: 31.2089 },
  { id: "aswan", name: "أسوان", lat: 24.0889, lon: 32.8998 },
] as const;

/** Cities that have their own page, fetched in the same request as the four above. */
export const EXTRA_CITIES = [
  { id: "hurghada", name: "الغردقة", lat: 27.2579, lon: 33.8116 },
  { id: "luxor", name: "الأقصر", lat: 25.6872, lon: 32.6396 },
  { id: "sharm", name: "شرم الشيخ", lat: 27.9158, lon: 34.33 },
  { id: "tanta", name: "طنطا", lat: 30.7865, lon: 31.0004 },
  { id: "october", name: "٦ أكتوبر", lat: 29.9285, lon: 30.9188 },
  { id: "port-said", name: "بورسعيد", lat: 31.2653, lon: 32.3019 },
  { id: "suez", name: "السويس", lat: 29.9668, lon: 32.5498 },
  { id: "ismailia", name: "الإسماعيلية", lat: 30.5965, lon: 32.2715 },
  { id: "damietta", name: "دمياط", lat: 31.4165, lon: 31.8133 },
  { id: "mansoura", name: "المنصورة", lat: 31.0409, lon: 31.3785 },
  { id: "sohag", name: "سوهاج", lat: 26.5591, lon: 31.6957 },
  { id: "qena", name: "قنا", lat: 26.1551, lon: 32.716 },
  { id: "minya", name: "المنيا", lat: 28.1099, lon: 30.7503 },
  { id: "beni-suef", name: "بني سويف", lat: 29.0661, lon: 31.0994 },
  { id: "fayoum", name: "الفيوم", lat: 29.3084, lon: 30.8428 },
  { id: "zagazig", name: "الزقازيق", lat: 30.5877, lon: 31.502 },
  { id: "marsa-matrouh", name: "مرسى مطروح", lat: 31.3543, lon: 27.2373 },
] as const;

export const ALL_CITIES = [...CITIES, ...EXTRA_CITIES] as const;
