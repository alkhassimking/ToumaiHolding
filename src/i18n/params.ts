import { isLocale, type Locale } from "@/i18n";

/** Resolves the [locale] route param. */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  return isLocale(locale) ? locale : "fr";
}
