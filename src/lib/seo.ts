import type { Metadata } from "next";
import { SITE_URL, BRAND, ASSETS } from "@/config/site";
import { type Locale, locales, defaultLocale, localeUrl, ogLocales, translations } from "@/i18n";

interface PageMetaInput {
  locale: Locale;
  /** Locale-free path, e.g. "/", "/ventures/", "/legal/" */
  path: string;
  /** Page title without the brand suffix; omit on the home page. */
  title?: string;
  description?: string;
}

/** Canonical + hreflang alternates for one page in all languages. */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = localeUrl(l, path);
  languages["x-default"] = localeUrl(defaultLocale, path);
  return { canonical: localeUrl(locale, path), languages };
}

export function pageMetadata({ locale, path, title, description }: PageMetaInput): Metadata {
  const t = translations[locale];
  const fullTitle = title ? `${title} | ${BRAND.name}` : t.meta.title;
  const desc = description ?? t.meta.description;
  const url = localeUrl(locale, path);
  const ogImage = `${SITE_URL}${ASSETS.ogImage}?v=${ASSETS.version}`;

  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      url,
      siteName: BRAND.name,
      title: fullTitle,
      description: desc,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: ogImage, width: 1200, height: 630, alt: BRAND.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
  };
}
