const CAIRO = "Africa/Cairo";
const LOCALE = "ar-EG-u-nu-latn";

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const decimalFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 4,650 */
export function money(value: number): string {
  return numberFormat.format(Math.round(value));
}

/** 54.07 */
export function decimal(value: number): string {
  return decimalFormat.format(value);
}

/** YYYY-MM-DD -> 2026-12-10T12:00:00+02:00 (safe noon in Cairo) */
function toDate(iso: string): Date {
  return new Date(`${iso}T12:00:00+02:00`);
}

/** الأربعاء ١٠ ديسمبر ٢٠٢٦ (with Latin digits) */
export function longDate(iso: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: CAIRO,
  }).format(toDate(iso));
}

/** ١٠ ديسمبر */
export function shortDate(iso: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "long",
    timeZone: CAIRO,
  }).format(toDate(iso));
}

/** الأربعاء */
export function weekday(iso: string): string {
  return new Intl.DateTimeFormat(LOCALE, { weekday: "long", timeZone: CAIRO }).format(toDate(iso));
}

/** 10/12 (day/month) — compact for narrow tables */
export function historyLabel(iso: string): string {
  const [, month, day] = iso.split("-");
  return `${day}/${month}`;
}

/** 10 ديسمبر */
export function longDayLabel(iso: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "short",
    timeZone: CAIRO,
  }).format(toDate(iso));
}

/** 09:15 م */
export function cairoTime(iso: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: CAIRO,
  }).format(new Date(iso));
}

/** today in Cairo as YYYY-MM-DD */
export function cairoToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: CAIRO,
  }).format(new Date());
}

/** add n days to a YYYY-MM-DD string */
export function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
