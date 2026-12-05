import { isLocale, type Locale } from "@/i18n";

/** Resolves the [locale] route param (only "ar" and "en" are generated). */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  return isLocale(locale) ? locale : "en";
}
