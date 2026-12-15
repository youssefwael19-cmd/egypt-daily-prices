/**
 * Every page the site serves. The sitemap is built from this list, so a page
 * shows up in the sitemap as soon as you add its row here.
 */
export type SiteRoute = {
  path: string;
  priority: number;
};

const WEATHER_SLUGS = [
  "alexandria",
  "aswan",
  "giza",
  "hurghada",
  "luxor",
  "sharm-el-sheikh",
  "tanta",
  "6-october",
  "port-said",
  "suez",
  "ismailia",
  "damietta",
  "mansoura",
  "sohag",
  "qena",
  "minya",
  "beni-suef",
  "fayoum",
  "zagazig",
  "marsa-matrouh",
];

const CURRENCY_SLUGS = ["usd", "sar", "aed", "eur", "gbp", "kwd", "qar", "jod", "bhd", "omr", "try", "cny"];

export const ROUTES: SiteRoute[] = [
  { path: "", priority: 1 },
  { path: "/gold", priority: 0.9 },
  { path: "/gold/24", priority: 0.8 },
  { path: "/gold/22", priority: 0.8 },
  { path: "/gold/21", priority: 0.9 },
  { path: "/gold/18", priority: 0.8 },
  { path: "/gold/14", priority: 0.7 },
  { path: "/gold/12", priority: 0.6 },
  { path: "/gold/gram", priority: 0.8 },
  { path: "/gold/ounce", priority: 0.7 },
  { path: "/gold/used", priority: 0.7 },
  { path: "/gold/sell", priority: 0.7 },
  { path: "/gold/making-charges", priority: 0.7 },
  { path: "/gold/21-vs-18", priority: 0.7 },
  { path: "/gold/calculate", priority: 0.7 },
  { path: "/gold/exchange", priority: 0.6 },
  { path: "/silver", priority: 0.7 },
  { path: "/currency", priority: 0.9 },
  ...CURRENCY_SLUGS.map((slug) => ({ path: `/currency/${slug}`, priority: 0.7 })),
  { path: "/weather", priority: 0.8 },
  ...WEATHER_SLUGS.map((slug) => ({ path: `/weather/${slug}`, priority: 0.7 })),
  { path: "/about", priority: 0.4 },
  { path: "/contact", priority: 0.3 },
  { path: "/privacy", priority: 0.2 },
];
