import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { preload } from "react-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LanguageSuggestion from "@/components/ui/LanguageSuggestion";
import ServiceWorkerRegister from "@/components/ui/ServiceWorkerRegister";
import { type Locale, locales, localeShort, getDictionary, getDir, pageHref, localePath, fill } from "@/i18n";
import { SITE_URL, BRAND, THEME_COLOR, ASSETS } from "@/config/site";
import { listedVentures } from "@/data/ventures";
import { siteJsonLd, jsonLd } from "@/lib/schema";

// Self-hosted fonts (SIL Open Font License) — no third-party requests.
const display = localFont({
  src: [
    { path: "../../fonts/cormorant-garamond-latin-300-normal.woff2", weight: "300" },
    { path: "../../fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400" },
    { path: "../../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
const sans = localFont({
  src: "../../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});
/** Arabic font: served from /public and preloaded on Arabic pages only (see globals.css). */
const ARABIC_FONT = "/fonts/noto-sans-arabic-400.woff2";

const v = ASSETS.version;

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND.name,
  creator: BRAND.name,
  publisher: BRAND.name,
  formatDetection: { email: false, address: false, telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: [
      { url: `/favicon.ico?v=${v}`, sizes: "48x48" },
      { url: `/favicon.svg?v=${v}`, type: "image/svg+xml" },
      { url: `/favicon-32x32.png?v=${v}`, sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: `/apple-touch-icon.png?v=${v}`, sizes: "180x180" }],
  },
  manifest: `/manifest.json?v=${v}`,
  appleWebApp: { capable: true, title: BRAND.name, statusBarStyle: "black-translucent" },
};

export const baseViewport: Viewport = {
  themeColor: THEME_COLOR,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const fontClasses = `${display.variable} ${sans.variable}`;

export default function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const d = getDictionary(locale);
  const P = d.nav.pages;
  if (locale === "ar") preload(ARABIC_FONT, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  const suggestion = Object.fromEntries(
    locales.map((l) => {
      const t = getDictionary(l);
      return [l, { text: fill(t.ui.suggest, { lang: t.langName }), action: fill(t.ui.suggestAction, { lang: t.langName }), dismiss: t.ui.dismiss, langName: t.langName }];
    })
  ) as Record<Locale, { text: string; action: string; dismiss: string; langName: string }>;

  return (
    <html lang={locale} dir={getDir(locale)} className={fontClasses}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteJsonLd(locale))} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] btn btn-primary">
          {d.ui.skip}
        </a>
        <Header
          locale={locale}
          homeHref={pageHref(locale, "home")}
          homeLabel={d.nav.home}
          menuLabel={d.ui.menu}
          closeLabel={d.ui.close}
          languageLabel={d.ui.language}
          group={{
            label: d.nav.groupMenu,
            intro: d.nav.groupMenuIntro,
            links: (["about", "group", "industries", "ecosystem"] as const).map((k) => ({ label: P[k], href: pageHref(locale, k) })),
            companiesLabel: d.nav.companiesMenu,
            companies: listedVentures.map((x) => ({ name: x.name, href: localePath(locale, `/group/${x.slug}/`), logo: x.logo, sector: x.sector[locale] })),
            viewAll: { label: d.ui.viewAll, href: pageHref(locale, "group") },
          }}
          activity={{
            label: d.nav.activityMenu,
            intro: d.nav.activityMenuIntro,
            links: (["investment", "innovation", "partnerships", "academy"] as const).map((k) => ({ label: P[k], href: pageHref(locale, k) })),
          }}
          links={(["news", "careers"] as const).map((k) => ({ label: P[k], href: pageHref(locale, k) }))}
          contact={{ label: P.contact, href: pageHref(locale, "contact") }}
          languages={locales.map((l) => ({ locale: l, short: localeShort[l], name: getDictionary(l).langName }))}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer locale={locale} />
        <LanguageSuggestion locale={locale} messages={suggestion} />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
