import type { Metadata } from "next";
import { SITE_URL, BRAND } from "@/config/site";
import { type Locale, type PageKey, locales, defaultLocale, localeUrl, ogLocales, getDictionary, PAGE_PATHS } from "@/i18n";

/** Canonical + hreflang alternates. x-default points to the language-detecting root for the home page. */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = localeUrl(l, path);
  languages["x-default"] = path === "/" ? `${SITE_URL}/` : localeUrl(defaultLocale, path);
  return { canonical: localeUrl(locale, path), languages };
}

export function buildMetadata(locale: Locale, path: string, title: string | null, description: string): Metadata {
  const d = getDictionary(locale);
  const fullTitle = title ? `${title} | ${BRAND.name}` : d.meta.siteTitle;
  const image = `${SITE_URL}/brand/og-${locale}.jpg`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      url: localeUrl(locale, path),
      siteName: BRAND.name,
      title: fullTitle,
      description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: image, width: 1200, height: 630, alt: d.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

/** Metadata for a standard page key. */
export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const m = getDictionary(locale).pages[page];
  return buildMetadata(locale, PAGE_PATHS[page], page === "home" ? null : m.title, m.description);
}
