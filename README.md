# أسعار مصر (As3ar Masr)

Small, fast Arabic (Egyptian) daily-numbers site: gold prices, currency rates and weather.
It updates itself from free public sources. No manual editing is needed.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # run the production build
```

Node 20 or newer.

## Pages

| Path        | Content                                                            |
| ----------- | ------------------------------------------------------------------ |
| `/`         | Today's gold price, USD/EGP and Cairo weather, with date and time.  |
| `/gold`     | Gold per gram: 24k, 21k, 18k, 14k and the gold pound, + 7-day table |
| `/currency` | USD, EUR, SAR, AED, GBP against EGP, + 7-day table                  |
| `/weather`  | Today + next 3 days for Cairo, Alexandria, Giza and Aswan           |
| `/about`    | About the site and how the numbers are calculated                   |
| `/contact`  | Contact email                                                      |
| `/privacy`  | Privacy policy (needed for ad networks)                            |

## Where to put ad code

There are two ad slots: a **top banner** (right under the menu) and a **middle banner** on every
content page. They are empty and labelled "مساحة إعلانية" until you add code.

Open one file only: **`src/components/ad-code.tsx`**. Paste the snippet from your ad network in
place of `null` for `top` and/or `middle`. The file has commented examples (Google AdSense and a
simple image banner). Do not put your own content there: the slot is labelled "إعلان".

## Data sources (all free, no API key)

| Data            | Source                                                  | Cache   |
| --------------- | ------------------------------------------------------- | ------- |
| USD + FX rates  | `open.er-api.com` (fallback: `currency-api` on jsDelivr) | 15 min  |
| Gold spot (USD/oz) | `gold-api.com` (fallback: `currency-api`)            | 15 min  |
| 7-day history   | `currency-api` daily snapshots on jsDelivr              | 6 h     |
| Weather         | `Open-Meteo`                                            | 60 min  |

Gold is calculated, not quoted from a shop: `spot USD/oz ÷ 31.1034768 × USD/EGP`. The 21k, 18k and
14k prices are scaled by karat. The gold pound is 8 grams of 21k. Every gold page shows a clear
"approximate guide price" notice.

If a source fails, the site keeps the last good numbers (in memory, then the saved copy in
`src/lib/snapshot.json`) and shows their timestamp instead of an error.

To refresh the saved fallback copy:

```bash
npm run snapshot
```

## Deploy

The project is a normal Next.js app. On Vercel: import the repo, keep the default build settings,
deploy. No environment variables are needed.

## Structure

```
src/app/            pages (App Router, RTL)
src/components/     header, footer, ad slots, shared UI
src/lib/data.ts     fetching + caching + fallback
src/lib/gold.ts     gold price calculation
src/lib/snapshot.json  last good data (fallback)
scripts/refresh-snapshot.mjs
```
