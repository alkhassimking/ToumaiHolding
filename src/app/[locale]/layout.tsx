import { notFound } from "next/navigation";
import "../globals.css";
import SiteShell, { baseMetadata, baseViewport } from "@/components/site/SiteShell";
import { prefixedLocales, isLocale } from "@/i18n";

export const metadata = baseMetadata;
export const viewport = baseViewport;
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

/** Arabic (/ar) and English (/en). */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale) || !prefixedLocales.includes(locale)) notFound();
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
