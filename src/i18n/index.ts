import type { Dictionary, Locale, PageKey } from "./types";
import fr from "./dictionaries/fr";
import ar from "./dictionaries/ar";
import en from "./dictionaries/en";
import { SITE_URL } from "@/config/site";

export type { Dictionary, Locale, PageKey };

/** Default language for visitors without a detectable preference. */
export const defaultLocale: Locale = "fr";
export const locales: Locale[] = ["fr", "ar", "en"];

export const localeShort: Record<Locale, string> = { fr: "FR", ar: "ع", en: "EN" };
export const ogLocales: Record<Locale, string> = { fr: "fr_TD", ar: "ar_TD", en: "en_US" };

const dictionaries: Record<Locale, Dictionary> = { fr, ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getDir(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

/** Locale-free page paths (trailing slash). */
export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  about: "/about/",
  governance: "/governance/",
  group: "/group/",
  industries: "/industries/",
  ecosystem: "/ecosystem/",
  innovation: "/innovation/",
  investment: "/investment/",
  partnerships: "/partnerships/",
  academy: "/academy/",
  news: "/news/",
  careers: "/careers/",
  contact: "/contact/",
  legal: "/legal/",
  privacy: "/privacy/",
  terms: "/terms/",
  cookies: "/cookies/",
};

/** "/fr/about/" for (fr, "/about/"). */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export function pageHref(locale: Locale, page: PageKey, hash?: string): string {
  return localePath(locale, PAGE_PATHS[page]) + (hash ? `#${hash}` : "");
}

export function localeUrl(locale: Locale, path = "/"): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

/** Removes the language prefix from a pathname. */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(fr|ar|en)(\/.*)?$/);
  if (!m) return pathname || "/";
  return m[2] || "/";
}

/** Simple "{name}" placeholder replacement. */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? `{${k}}`));
}
