/** WMO weather code -> short Egyptian Arabic description */
const DESCRIPTIONS: Record<number, { text: string; night?: string }> = {
  0: { text: "صافي" },
  1: { text: "صافي غالبًا" },
  2: { text: "غيوم متفرقة" },
  3: { text: "غائم" },
  45: { text: "شبورة" },
  48: { text: "شبورة كثيفة" },
  51: { text: "رش خفيف" },
  53: { text: "رش" },
  55: { text: "رش غزير" },
  56: { text: "رش متجمد" },
  57: { text: "رش متجمد غزير" },
  61: { text: "مطر خفيف" },
  63: { text: "مطر" },
  65: { text: "مطر غزير" },
  66: { text: "مطر متجمد" },
  67: { text: "مطر متجمد غزير" },
  71: { text: "ثلج خفيف" },
  73: { text: "ثلج" },
  75: { text: "ثلج غزير" },
  77: { text: "حبيبات ثلج" },
  80: { text: "شاور خفيف" },
  81: { text: "شاور مطر" },
  82: { text: "شاور غزير" },
  85: { text: "شاور ثلج" },
  86: { text: "شاور ثلج غزير" },
  95: { text: "رعد ومطر" },
  96: { text: "رعد ومطر مع برق" },
  99: { text: "رعد شديد" },
};

export function weatherText(code: number): string {
  return DESCRIPTIONS[code]?.text ?? "طقس متغير";
}

export function weatherIcon(code: number): string {
  if (code === 0 || code === 1) return "☀️";
  if (code === 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 67) return "🌦️";
  if (code >= 71 && code <= 77) return "🌨️";
  if (code >= 80 && code <= 82) return "🌧️";
  if (code >= 85 && code <= 86) return "🌨️";
  if (code >= 95) return "⛈️";
  return "🌡️";
}
