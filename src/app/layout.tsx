import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AdSlot } from "@/components/AdSlot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE } from "@/lib/site";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — أسعار الذهب والدولار والطقس اليوم`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "أسعار الذهب في مصر والدولار واليورو مقابل الجنيه، وحالة الطقس في القاهرة والإسكندرية والجيزة وأسوان. أرقام اليوم محدّثة تلقائيًا.",
  applicationName: SITE.name,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: SITE.name,
    url: "./",
    title: `${SITE.name} — أسعار اليوم`,
    description: "الذهب والدولار والطقس في مصر، محدّث تلقائيًا كل ربع ساعة.",
  },
  robots: { index: true, follow: true },
  verification: { google: "-aSzakqlARxJVyJJApJHE4ZryjUBednxMHM5ZlWzUS8" },
};

export const viewport: Viewport = {
  themeColor: "#071628",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="flex min-h-dvh flex-col antialiased">
        <Header />
        <main className="mx-auto w-full max-w-3xl grow px-4 pb-10 pt-4">
          <AdSlot placement="top" />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
