import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, GOOGLE_VERIFICATION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "أسعار الموبايلات والأجهزة المنزلية في مصر — محدثة",
    template: "%s | أسعار الموبايلات والأجهزة في مصر",
  },
  description:
    "أسعار الموبايلات والغسالات والثلاجات والتكييفات في مصر من متاجر حقيقية، مع تاريخ فحص كل سعر ونصيحة شراء قصيرة.",
  applicationName: SITE_NAME,
  verification: { google: GOOGLE_VERIFICATION },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "أسعار الموبايلات والأجهزة المنزلية في مصر",
    description:
      "أسعار حقيقية من متاجر مصرية، مع تاريخ الفحص ونصيحة شراء لكل جهاز.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="brand">
              <span className="dot" aria-hidden="true" />
              أسعار الموبايلات والأجهزة في مصر
            </Link>
            <nav className="site-nav" aria-label="التنقل">
              <Link href="/mobiles/">موبايلات</Link>
              <Link href="/appliances/">أجهزة منزلية</Link>
              <Link href="/guides/">أدلة الشراء</Link>
              <Link href="/about/">عن الموقع</Link>
            </nav>
          </div>
        </header>
        <main>
          <div className="wrap">{children}</div>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <span>
              الأسعار من متاجر مصرية معلنة، وتُفحص باستمرار. السعر النهائي هو سعر
              المتجر وقت الشراء.
            </span>
            <span>
              الموقع مستقل وغير تابع لأي متجر. للتواصل:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </span>
            <span>
              © {new Date().getFullYear()} — إعداد {SITE_NAME}
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
