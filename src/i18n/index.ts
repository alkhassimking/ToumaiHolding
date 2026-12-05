import type { Locale, Translations } from "./types";
import en from "./locales/en";
import fr from "./locales/fr";
import ar from "./locales/ar";
import { SITE_URL } from "@/config/site";

export type { Locale, Translations };

/** French is the default language and is served at the root ("/"). */
export const defaultLocale: Locale = "fr";

/** Display order in the language selector. */
export const locales: Locale[] = ["fr", "ar", "en"];

/** Locales served under a prefix (/ar, /en). */
export const prefixedLocales: Locale[] = locales.filter((l) => l !== defaultLocale);

export const localeNames: Record<Locale, string> = {
  fr: "FR",
  ar: "عربي",
  en: "EN",
};

export const localeLabels: Record<Locale, string> = {
  fr: "Français",
  ar: "العربية",
  en: "English",
};

export const ogLocales: Record<Locale, string> = {
  fr: "fr_TD",
  ar: "ar_TD",
  en: "en_US",
};

export const translations: Record<Locale, Translations> = { en, fr, ar };

export function getDir(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

/**
 * Builds the path of a page in a given language.
 * `path` is locale-free and starts with "/" ("/", "/ventures/", "/legal/").
 */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}/` : `/${locale}${clean}`;
}

export function localeUrl(locale: Locale, path = "/"): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

/** Removes the language prefix from a pathname. */
export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (parts[1] && isLocale(parts[1]) && parts[1] !== defaultLocale) {
    const rest = "/" + parts.slice(2).join("/");
    return rest === "/" ? "/" : rest;
  }
  return pathname || "/";
}

/** Simple "{name}" placeholder replacement. */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? `{${k}}`));
}
