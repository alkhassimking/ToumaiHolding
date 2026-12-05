import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "@/contexts/LanguageProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SkipLink from "@/components/ui/SkipLink";
import ServiceWorkerRegister from "@/components/ui/ServiceWorkerRegister";
import { type Locale, getDir } from "@/i18n";
import { SITE_URL, BRAND, THEME_COLOR, ASSETS } from "@/config/site";
import { siteJsonLd, jsonLd } from "@/lib/schema";

// Self-hosted fonts (SIL Open Font License) — no request to Google servers.
const display = localFont({
  src: [
    { path: "../../fonts/cormorant-garamond-latin-300-normal.woff2", weight: "300" },
    { path: "../../fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400" },
    { path: "../../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-display",
  display: "swap",
});
const sans = localFont({
  src: "../../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});
const arabic = localFont({
  src: "../../fonts/noto-sans-arabic-arabic-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

const v = ASSETS.version;

/** Metadata shared by every page (each page adds its own title/alternates). */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND.name,
  creator: BRAND.name,
  publisher: BRAND.name,
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [
      { url: `/favicon.ico?v=${v}`, sizes: "any" },
      { url: `/favicon.svg?v=${v}`, type: "image/svg+xml" },
      { url: `/favicon-32x32.png?v=${v}`, sizes: "32x32", type: "image/png" },
      { url: `/android-chrome-192x192.png?v=${v}`, sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: `/apple-touch-icon.png?v=${v}`, sizes: "180x180" }],
  },
  manifest: `/manifest.json?v=${v}`,
  appleWebApp: { capable: true, title: BRAND.name, statusBarStyle: "black-translucent" },
  other: { "geo.region": "TD", "geo.placename": "N'Djamena" },
};

export const baseViewport: Viewport = {
  themeColor: THEME_COLOR,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      dir={getDir(locale)}
      className={`dark ${display.variable} ${sans.variable} ${arabic.variable}`}
    >
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteJsonLd(locale))} />
        <LanguageProvider locale={locale}>
          <SkipLink />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <ServiceWorkerRegister />
        </LanguageProvider>
      </body>
    </html>
  );
}
