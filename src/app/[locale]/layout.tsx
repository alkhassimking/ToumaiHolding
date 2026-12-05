import { notFound } from "next/navigation";
import "../globals.css";
import SiteShell, { baseMetadata, baseViewport } from "@/components/site/SiteShell";
import { locales, isLocale } from "@/i18n";

export const metadata = baseMetadata;
export const viewport = baseViewport;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
